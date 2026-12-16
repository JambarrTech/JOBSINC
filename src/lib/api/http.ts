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
    throw new ApiError(403, 'Origine de la requête non autorisée.');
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

/** Limiteur en mémoire (suffisant pour un déploiement Node unique). */
export function rateLimit(key: string, limit: number, windowMs: number): void {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    pruneBuckets(now);
    return;
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    throw new ApiError(429, 'Trop de tentatives. Réessayez dans quelques minutes.');
  }

  pruneBuckets(now);
}

function pruneBuckets(now: number): void {
  if (buckets.size <= 10_000) return;
  for (const [bucketKey, value] of buckets) {
    if (value.resetAt <= now) buckets.delete(bucketKey);
  }
}

/** Visible pour les tests : remet le limiteur à zéro. */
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
      return json({ error: error.message, details: error.details }, { status: error.status });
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
