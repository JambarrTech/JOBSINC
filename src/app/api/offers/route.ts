import { db } from '@/lib/db';
import { requireVerifiedCompany } from '@/lib/auth/guards';
import { clientIp, json, parseBody, rateLimit, runApi } from '@/lib/api/http';
import { offerSchema } from '@/lib/validation/schemas';

const OFFER_TYPES = new Set(['EMPLOI', 'STAGE', 'ALTERNANCE', 'FREELANCE']);

export async function GET(request: Request) {
  return runApi(request, async () => {
    const url = new URL(request.url);
    const q = url.searchParams.get('q')?.trim() ?? '';
    const city = url.searchParams.get('city')?.trim() ?? '';
    const typeParam = url.searchParams.get('type')?.trim() ?? '';
    const type = OFFER_TYPES.has(typeParam) ? typeParam : '';
    const page = Math.max(1, Number.parseInt(url.searchParams.get('page') ?? '1', 10) || 1);
    const pageSize = Math.min(
      50,
      Math.max(1, Number.parseInt(url.searchParams.get('pageSize') ?? '20', 10) || 20),
    );

    const where = {
      status: 'PUBLISHED' as const,
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: 'insensitive' as const } },
              { company: { name: { contains: q, mode: 'insensitive' as const } } },
            ],
          }
        : {}),
      ...(city ? { city: { contains: city, mode: 'insensitive' as const } } : {}),
      ...(type ? { type: type as 'EMPLOI' | 'STAGE' | 'ALTERNANCE' | 'FREELANCE' } : {}),
    };

    const [total, offers] = await Promise.all([
      db().offer.count({ where }),
      db().offer.findMany({
        where,
        include: { company: { select: { name: true, status: true, city: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    return json({ offers, total, page, pageSize });
  });
}

export async function POST(request: Request) {
  return runApi(request, async () => {
    const { user, companyId } = await requireVerifiedCompany();
    await rateLimit(`offer:create:${user.id}:${clientIp(request)}`, 20, 24 * 60 * 60 * 1000);

    const data = await parseBody(request, offerSchema);
    const offer = await db().offer.create({
      data: {
        companyId,
        title: data.title,
        type: data.type,
        city: data.city,
        description: data.description,
        profile: data.profile,
        conditions: data.conditions,
        salary: data.salary,
        deadline: data.deadline ? new Date(`${data.deadline}T23:59:59.000Z`) : null,
        status: 'PUBLISHED',
      },
    });

    return json({ offer }, { status: 201 });
  });
}
