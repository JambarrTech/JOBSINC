import { getSession } from '@/lib/auth/session';
import { json, runApi } from '@/lib/api/http';

export async function GET(request: Request) {
  return runApi(request, async () => {
    const user = await getSession();
    return json({ user });
  });
}
