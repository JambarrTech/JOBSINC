import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, json, runApi } from '@/lib/api/http';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    const { id } = await params;
    const user = await requireApiSession(['CANDIDATE']);

    const activity = await db().activity.findUnique({
      where: { id },
      include: { _count: { select: { registrations: true } } },
    });

    if (!activity || activity.status !== 'PUBLISHED') {
      throw new ApiError(404, 'Activité introuvable.');
    }

    if (activity.date.getTime() < Date.now()) {
      throw new ApiError(400, 'Cette activité est déjà passée.');
    }

    if (activity.capacity && activity._count.registrations >= activity.capacity) {
      throw new ApiError(409, 'Cet événement est complet.');
    }

    const existing = await db().activityRegistration.findUnique({
      where: { activityId_userId: { activityId: id, userId: user.id } },
    });

    if (existing) {
      throw new ApiError(409, 'Vous êtes déjà inscrit à cette activité.');
    }

    await db().activityRegistration.create({
      data: { activityId: id, userId: user.id },
    });

    return json({
      ok: true,
      registrations: activity._count.registrations + 1,
      message: 'Inscription confirmée.',
    });
  });
}
