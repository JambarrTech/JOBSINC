import { db } from '@/lib/db';
import { verifyPassword } from '@/lib/auth/password';
import { createSession, toSessionUser } from '@/lib/auth/session';
import { homeForUser } from '@/lib/auth/types';
import { ApiError, clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { loginSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  return runApi(request, async () => {
    const ip = clientIp(request);
    rateLimit(`login:${ip}`, 10, 15 * 60 * 1000);

    const data = await parseBody(request, loginSchema);

    const user = await db().user.findUnique({
      where: { email: data.email },
      include: { company: true },
    });

    if (!user || !(await verifyPassword(data.password, user.passwordHash))) {
      throw new ApiError(401, 'Adresse e-mail ou mot de passe incorrect.');
    }

    if (user.status !== 'ACTIVE') {
      throw new ApiError(403, 'Ce compte est suspendu. Contactez l’administration.');
    }

    if (data.adminOnly && user.role !== 'ADMIN') {
      throw new ApiError(403, 'Cet espace est réservé aux administrateurs.');
    }

    await createSession(user.id, new URL(request.url).protocol === 'https:');
    const sessionUser = toSessionUser(user);

    const redirectTo = data.adminOnly
      ? '/admin'
      : sessionUser.role === 'ADMIN'
        ? '/'
        : homeForUser(sessionUser);

    return json({
      user: sessionUser,
      redirectTo,
    });
  });
}
