import { ZodError, type ZodType } from 'zod';

export class ApiError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

/** Réponse JSON sans cache (données de session, mutations, etc.). */
export function json(data: unknown, init: ResponseInit = {}): Response {
  return Response.json(data, {
    ...init,
    headers: {
      'Cache-Control': 'no-store',
      ...(init.headers ?? {}),
    },
  });
}

/** Vérifie que la mutation vient bien du même site (protection CSRF simple). */
export function assertSameOrigin(request: Request): void {
  const origin = request.headers.get('origin');
  if (!origin) return;

  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!host) throw new ApiError(403, 'Origine de la requête invalide.');

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new ApiError(403, 'Origine de la requête invalide.');
  }

  if (originHost !== host) {
    throw new ApiError(403, "Origine de la requête non autorisée.");
  }
}

export async function parseBody<T>(request: Request, schema: ZodType<T>): Promise<T> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    throw new ApiError(400, 'Corps de requête JSON invalide.');
  }

  return schema.parse(payload);
}

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]!.trim();
  return request.headers.get('x-real-ip') ?? 'inconnue';
}

async function rateLimitUpstash(key: string, limit: number, windowMs: number): Promise<boolean | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
  const redisKey = 'rl:' + key;
  const res = await fetch(url + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify([
      ['INCR', redisKey],
      ['EXPIRE', redisKey, windowSeconds, 'NX'],
    ]),
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const data = (await res.json()) as Array<{ result?: unknown }>;
  const count = Number(data?.[0]?.result);
  if (!Number.isFinite(count)) return null;
  return count <= limit;
}

function rateLimitMemory(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    pruneBuckets(now);
    return true;
  }

  bucket.count += 1;
  pruneBuckets(now);
  return bucket.count <= limit;
}

/**
 * Limiteur de débit.
 * - Utilise Upstash Redis REST si UPSTASH_REDIS_REST_URL/TOKEN sont définis (multi-instance).
 * - Sinon fallback mémoire (instance Node unique).
 */
export async function rateLimit(key: string, limit: number, windowMs: number): Promise<void> {
  let allowed: boolean;
  try {
    const shared = await rateLimitUpstash(key, limit, windowMs);
    allowed = shared ?? rateLimitMemory(key, limit, windowMs);
  } catch {
    // Ne pas bloquer l'API si le store partagé est indisponible : fallback mémoire.
    allowed = rateLimitMemory(key, limit, windowMs);
  }

  if (!allowed) {
    throw new ApiError(429, 'Trop de tentatives. Réessayez dans quelques minutes.', {
      retryAfterMs: windowMs,
    });
  }
}

function pruneBuckets(now: number): void {
  if (buckets.size <= 10_000) return;
  for (const [bucketKey, value] of buckets) {
    if (value.resetAt <= now) buckets.delete(bucketKey);
  }
}

/** Visible pour les tests : remet le limiteur mémoire à zéro. */
export function resetRateLimit(): void {
  buckets.clear();
}

function prismaCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('code' in error)) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
}

/** Enveloppe commune des Route Handlers : CSRF, erreurs Zod/Prisma, logs. */
export async function runApi(
  request: Request,
  handler: () => Promise<Response>,
): Promise<Response> {
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      assertSameOrigin(request);
    }
    return await handler();
  } catch (error) {
    if (error instanceof ApiError) {
      const headers: Record<string, string> = {};
      const retry = (error.details as { retryAfterMs?: unknown } | undefined)?.retryAfterMs;
      if (error.status === 429 && typeof retry === 'number' && Number.isFinite(retry)) {
        headers['Retry-After'] = String(Math.max(1, Math.ceil(retry / 1000)));
      }
      return json({ error: error.message, details: error.details }, { status: error.status, headers });
    }

    if (error instanceof ZodError) {
      return json(
        {
          error: 'Les données envoyées sont invalides.',
          issues: error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        },
        { status: 422 },
      );
    }

    const code = prismaCode(error);
    if (code === 'P2002') {
      return json(
        { error: 'Cette valeur est déjà utilisée par un autre compte.' },
        { status: 409 },
      );
    }
    if (code === 'P2025') {
      return json({ error: 'Élément introuvable.' }, { status: 404 });
    }

    console.error('[api]', error);
    return json({ error: 'Erreur interne du serveur.' }, { status: 500 });
  }
}
