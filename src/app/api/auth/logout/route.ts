import { destroySession } from '@/lib/auth/session';
import { json, runApi } from '@/lib/api/http';

export async function POST(request: Request) {
  return runApi(request, async () => {
    await destroySession();
    return json({ ok: true });
  });
}
