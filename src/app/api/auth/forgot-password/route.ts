import { db } from '@/lib/db';
import { createToken, hashToken } from '@/lib/auth/tokens';
import { clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { forgotPasswordSchema } from '@/lib/validation/schemas';

const RESET_TTL_MS = 60 * 60 * 1000;

export async function POST(request: Request) {
  return runApi(request, async () => {
    rateLimit(`forgot:${clientIp(request)}`, 5, 15 * 60 * 1000);

    const data = await parseBody(request, forgotPasswordSchema);
    const user = await db().user.findUnique({ where: { email: data.email } });

    let resetUrl: string | undefined;

    if (user && user.status === 'ACTIVE') {
      const token = createToken();
      const expiresAt = new Date(Date.now() + RESET_TTL_MS);

      await db().$transaction([
        db().passwordResetToken.deleteMany({ where: { userId: user.id, usedAt: null } }),
        db().passwordResetToken.create({
          data: { tokenHash: hashToken(token), userId: user.id, expiresAt },
        }),
      ]);

      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '') ?? new URL(request.url).origin;
      resetUrl = `${baseUrl}/reinitialiser-mot-de-passe?token=${encodeURIComponent(token)}`;

      // Aucun fournisseur d'e-mail n'est branché en phase 2 : le lien est
      // affiché dans la console (et dans la réponse uniquement hors production).
      console.info(`[auth] Lien de réinitialisation pour ${user.email} : ${resetUrl}`);
    }

    return json({
      ok: true,
      message:
        'Si un compte existe avec cette adresse, un lien de réinitialisation vient d’être généré.',
      ...(process.env.NODE_ENV !== 'production' && resetUrl ? { resetUrl } : {}),
    });
  });
}
