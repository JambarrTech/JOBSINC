import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { homeForUser, type SessionUser, type UserRole } from './types';
import { createToken, hashToken, SESSION_COOKIE, SESSION_TTL_MS } from './tokens';
import { initialsFor } from '@/lib/format';

type UserWithCompany = {
  id: string;
  email: string;
  name: string;
  role: string;
  city: string | null;
  headline: string | null;
  company: { id: string; name: string; status: string } | null;
};

export function toSessionUser(user: UserWithCompany): SessionUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
    initials: initialsFor(user.name),
    city: user.city,
    headline: user.headline,
    company: user.company
      ? {
          id: user.company.id,
          name: user.company.name,
          status: user.company.status as NonNullable<SessionUser['company']>['status'],
        }
      : null,
  };
}

/**
 * Session courante, mémoïsée pour la durée de la requête.
 * Retourne null si le cookie est absent, expiré, si le compte est suspendu,
 * ou si la base est temporairement indisponible (évite de casser les pages publiques).
 */
export const getSession = cache(async (): Promise<SessionUser | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  let session;
  try {
    session = await db().session.findUnique({
      where: { tokenHash: hashToken(token) },
      include: { user: { include: { company: true } } },
    });
  } catch (error) {
    console.error('[auth] session lookup failed', error);
    return null;
  }

  if (!session) return null;

  if (session.expiresAt.getTime() <= Date.now() || session.user.status !== 'ACTIVE') {
    await db()
      .session.delete({ where: { id: session.id } })
      .catch(() => undefined);
    return null;
  }

  return toSessionUser(session.user);
});

/** Exige une session (et éventuellement un rôle) dans un composant serveur. */
export async function requireUser(roles?: readonly UserRole[]): Promise<SessionUser> {
  const user = await getSession();

  if (!user) {
    redirect('/connexion');
  }

  if (roles && !roles.includes(user.role)) {
    redirect(homeForUser(user));
  }

  return user;
}

/** Crée une session et pose le cookie httpOnly. */
export async function createSession(userId: string, secure: boolean): Promise<void> {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);
  const token = createToken();

  await db().session.deleteMany({
    where: { userId, expiresAt: { lt: now } },
  });

  await db().session.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    secure,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

/** Supprime la session courante et le cookie. */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await db()
      .session.deleteMany({ where: { tokenHash: hashToken(token) } })
      .catch(() => undefined);
  }

  cookieStore.delete(SESSION_COOKIE);
}

/** Révoque toutes les sessions d'un compte (changement de mot de passe). */
export async function revokeAllSessions(userId: string): Promise<void> {
  await db().session.deleteMany({ where: { userId } });
}
