import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { json, parseBody, runApi } from '@/lib/api/http';
import { toSessionUser } from '@/lib/auth/session';
import { profileSchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request) {
  return runApi(request, async () => {
    const user = await requireApiSession(['CANDIDATE']);
    const data = await parseBody(request, profileSchema);

    const updated = await db().user.update({
      where: { id: user.id },
      data: {
        name: data.name,
        phone: data.phone,
        city: data.city,
        headline: data.headline,
        bio: data.bio,
        skills: data.skills,
        cvUrl: data.cvUrl,
      },
      include: { company: true },
    });

    return json({ user: toSessionUser(updated), message: 'Profil enregistré.' });
  });
}
