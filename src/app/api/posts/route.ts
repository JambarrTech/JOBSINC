import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { postSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  return runApi(request, async () => {
    const user = await requireApiSession(['CANDIDATE', 'COMPANY']);
    await rateLimit(`post:${user.id}:${clientIp(request)}`, 15, 24 * 60 * 60 * 1000);

    if (user.role === 'COMPANY' && user.company?.status !== 'VERIFIED') {
      throw new ApiError(403, 'Le compte entreprise doit être validé pour publier.');
    }

    const data = await parseBody(request, postSchema);

    const post = await db().post.create({
      data: {
        authorId: user.id,
        category: data.category,
        title: data.title,
        content: data.content,
        status: 'PUBLISHED',
      },
    });

    return json({ post }, { status: 201 });
  });
}
