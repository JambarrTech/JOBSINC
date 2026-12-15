import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth/password';
import { revokeAllSessions } from '@/lib/auth/session';
import { hashToken } from '@/lib/auth/tokens';
import { ApiError, clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { resetPasswordSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  return runApi(request, async () => {
    rateLimit(`reset:${clientIp(request)}`, 5, 15 * 60 * 1000);

    const data = await parseBody(request, resetPasswordSchema);

    const record = await db().passwordResetToken.findUnique({
      where: { tokenHash: hashToken(data.token) },
      include: { user: true },
    });

    if (!record || record.usedAt || record.expiresAt.getTime() <= Date.now()) {
      throw new ApiError(400, 'Ce lien de réinitialisation est invalide ou expiré.');
    }

    if (record.user.status !== 'ACTIVE') {
      throw new ApiError(403, 'Ce compte est suspendu.');
    }

    const passwordHash = await hashPassword(data.password);

    await db().$transaction([
      db().user.update({ where: { id: record.userId }, data: { passwordHash } }),
      db().passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      db().passwordResetToken.deleteMany({
        where: { userId: record.userId, usedAt: null, id: { not: record.id } },
      }),
    ]);

    await revokeAllSessions(record.userId);

    return json({ ok: true, message: 'Votre mot de passe a été mis à jour.' });
  });
}
