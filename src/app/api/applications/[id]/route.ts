import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';
import { applicationUpdateSchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    const { id } = await params;
    const user = await requireApiSession(['COMPANY']);
    const data = await parseBody(request, applicationUpdateSchema);

    if (!user.company) throw new ApiError(403, 'Profil entreprise incomplet.');

    const application = await db().application.findFirst({
      where: { id, offer: { companyId: user.company.id } },
      include: { offer: { select: { title: true } } },
    });

    if (!application) throw new ApiError(404, 'Candidature introuvable.');

    const updated = await db().application.update({
      where: { id },
      data: { status: data.status },
    });

    return json({ application: { ...updated, offer: application.offer } });
  });
}
