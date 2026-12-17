import { db } from '@/lib/db';
import { requireVerifiedCompany } from '@/lib/auth/guards';
import { clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { activitySchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  return runApi(request, async () => {
    const { user, companyId } = await requireVerifiedCompany();
    await rateLimit(`activity:${user.id}:${clientIp(request)}`, 20, 24 * 60 * 60 * 1000);

    const data = await parseBody(request, activitySchema);

    const activity = await db().activity.create({
      data: {
        companyId,
        title: data.title,
        type: data.type,
        date: new Date(`${data.date}T09:00:00.000Z`),
        location: data.location,
        capacity: data.capacity ?? null,
        description: data.description,
        status: 'PUBLISHED',
      },
    });

    return json({ activity }, { status: 201 });
  });
}
