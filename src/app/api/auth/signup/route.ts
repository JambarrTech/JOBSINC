import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth/password';
import { createSession, toSessionUser } from '@/lib/auth/session';
import { homeForUser } from '@/lib/auth/types';
import { ApiError, clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { signupSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  return runApi(request, async () => {
    const ip = clientIp(request);
    rateLimit(`signup:${ip}`, 5, 15 * 60 * 1000);

    const data = await parseBody(request, signupSchema);

    const existing = await db().user.findUnique({ where: { email: data.email } });
    if (existing) {
      throw new ApiError(409, 'Un compte existe déjà avec cette adresse e-mail.');
    }

    const passwordHash = await hashPassword(data.password);

    if (data.role === 'CANDIDATE') {
      const user = await db().user.create({
        data: {
          name: data.name,
          email: data.email,
          passwordHash,
          phone: data.phone,
          city: data.city,
          role: 'CANDIDATE',
        },
        include: { company: true },
      });

      await createSession(user.id, new URL(request.url).protocol === 'https:');
      const sessionUser = toSessionUser(user);

      return json({ user: sessionUser, redirectTo: homeForUser(sessionUser) }, { status: 201 });
    }

    const user = await db().user.create({
      data: {
        name: data.contactName ?? data.companyName,
        email: data.email,
        passwordHash,
        phone: data.phone,
        city: data.city,
        role: 'COMPANY',
        company: {
          create: {
            name: data.companyName,
            ninea: data.ninea,
            rccm: data.rccm,
            sector: data.sector,
            city: data.city,
            phone: data.companyPhone,
            status: 'PENDING',
          },
        },
      },
      include: { company: true },
    });

    await createSession(user.id, new URL(request.url).protocol === 'https:');
    const sessionUser = toSessionUser(user);

    return json(
      {
        user: sessionUser,
        redirectTo: homeForUser(sessionUser),
        message: 'Votre compte entreprise est en attente de validation.',
      },
      { status: 201 },
    );
  });
}
