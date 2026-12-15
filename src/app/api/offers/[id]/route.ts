import { z } from 'zod';
import { db } from '@/lib/db';
import { requireVerifiedCompany } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';

const updateSchema = z.object({ status: z.enum(['PUBLISHED', 'CLOSED']) });

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    const { id } = await params;
    const { companyId } = await requireVerifiedCompany();
    const data = await parseBody(request, updateSchema);

    const offer = await db().offer.findFirst({ where: { id, companyId } });
    if (!offer) throw new ApiError(404, 'Offre introuvable.');

    const updated = await db().offer.update({
      where: { id },
      data: { status: data.status },
    });

    return json({ offer: updated });
  });
}
