import 'server-only';
import { ApiError } from '@/lib/api/http';
import { getSession } from './session';
import type { SessionUser, UserRole } from './types';

/** Session obligatoire pour une route API, avec contrôle de rôle optionnel. */
export async function requireApiSession(roles?: readonly UserRole[]): Promise<SessionUser> {
  const user = await getSession();

  if (!user) {
    throw new ApiError(401, 'Vous devez être connecté pour effectuer cette action.');
  }

  if (roles && !roles.includes(user.role)) {
    throw new ApiError(403, "Votre profil ne permet pas d'effectuer cette action.");
  }

  return user;
}

/** Compte entreprise dont le dossier a été validé par l'administration. */
export async function requireVerifiedCompany(): Promise<{
  user: SessionUser;
  companyId: string;
}> {
  const user = await requireApiSession(['COMPANY']);

  if (!user.company || user.company.status !== 'VERIFIED') {
    throw new ApiError(403, "Le compte entreprise doit être validé par l'administration.");
  }

  return { user, companyId: user.company.id };
}
