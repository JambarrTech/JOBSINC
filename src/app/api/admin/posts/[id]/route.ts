import { db } from '@/lib/db';
import { requireApiSession } from '@/lib/auth/guards';
import { ApiError, json, parseBody, runApi } from '@/lib/api/http';
import { adminPostSchema } from '@/lib/validation/schemas';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return runApi(request, async () => {
    await requireApiSession(['ADMIN']);
    const { id } = await params;
    const data = await parseBody(request, adminPostSchema);

    const post = await db().post.findUnique({ where: { id } });
    if (!post) throw new ApiError(404, 'Publication introuvable.');

    const updated = await db().post.update({
      where: { id },
      data: { status: data.status, ...(data.status === 'PUBLISHED' ? { reports: 0 } : {}) },
    });

    return json({ post: updated });
  });
}
