import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { applicationSchema } from '@/lib/validation/schemas';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    const { id } = await params;
    const user = await requireApiSession(['CANDIDATE']);
    rateLimit(`apply:${user.id}:${clientIp(request)}`, 20, 60 * 60 * 1000);

    const data = await parseBody(request, applicationSchema);

    const offer = await db().offer.findUnique({
      where: { id },
      select: { id: true, status: true, deadline: true, title: true },
    });

    if (!offer || offer.status !== 'PUBLISHED') {
      throw new ApiError(404, 'Cette offre n’est plus disponible.');
    }

    if (offer.deadline && offer.deadline.getTime() < Date.now()) {
      throw new ApiError(400, 'La date limite de candidature est dépassée.');
    }

    const existing = await db().application.findUnique({
      where: { offerId_candidateId: { offerId: id, candidateId: user.id } },
    });

    if (existing) {
      throw new ApiError(409, 'Vous avez déjà postulé à cette offre.');
    }

    const application = await db().application.create({
      data: {
        offerId: id,
        candidateId: user.id,
        coverLetter: data.coverLetter,
        status: 'SENT',
      },
    });

    return json({ application }, { status: 201 });
  });
}
