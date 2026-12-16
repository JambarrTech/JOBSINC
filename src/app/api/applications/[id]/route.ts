import { db } from '@/lib/db';
import { requireVerifiedCompany } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';
import { applicationUpdateSchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    const { id } = await params;
    const { companyId } = await requireVerifiedCompany();
    const data = await parseBody(request, applicationUpdateSchema);

    const application = await db().application.findFirst({
      where: { id, offer: { companyId } },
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
