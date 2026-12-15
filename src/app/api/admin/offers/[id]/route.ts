import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';
import { adminOfferSchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    await requireApiSession(['ADMIN']);
    const { id } = await params;
    const data = await parseBody(request, adminOfferSchema);

    const offer = await db().offer.findUnique({ where: { id } });
    if (!offer) throw new ApiError(404, 'Offre introuvable.');

    const updated = await db().offer.update({
      where: { id },
      data: { status: data.status },
    });

    return json({ offer: updated });
  });
}
