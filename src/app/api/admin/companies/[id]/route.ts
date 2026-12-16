import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';
import { adminCompanySchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    await requireApiSession(['ADMIN']);
    const { id } = await params;
    const data = await parseBody(request, adminCompanySchema);

    const company = await db().company.findUnique({ where: { id } });
    if (!company) throw new ApiError(404, 'Entreprise introuvable.');

    const updated = await db().company.update({
      where: { id },
      data: {
        status: data.status,
        rejectionReason: data.status === 'REJECTED' ? (data.reason ?? null) : null,
        verifiedAt: data.status === 'VERIFIED' ? new Date() : null,
      },
      select: { id: true, status: true, rejectionReason: true, verifiedAt: true },
    });

    return json({ company: updated });
  });
}
