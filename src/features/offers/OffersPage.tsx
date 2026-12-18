import { db } from '@/lib/db';
import { Button, PageContainer } from '@/components/ui';
import { OfferCard } from '@/features/offers/components/OfferCard';
import { initialsFor, offerTypeLabels, relativeTime } from '@/lib/format';

const OFFER_TYPES = new Set(['EMPLOI', 'STAGE', 'ALTERNANCE', 'FREELANCE']);

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

export async function OffersPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: string | string[];
    city?: string | string[];
    type?: string | string[];
  }>;
}) {
  const params = (await searchParams) ?? {};
  const q = first(params.q);
  const city = first(params.city);
  const typeParam = first(params.type);
  const type = OFFER_TYPES.has(typeParam) ? typeParam : '';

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

  const offers = await db().offer.findMany({
    where,
    include: { company: { select: { name: true, status: true } } },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return (
    <>
      <PageContainer as="section" style={{ paddingTop: 'clamp(32px, 6vw, 48px)' }}>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>Offres</h1>
        <form
          method="get"
          action="/offres"
          style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 8 }}
        >
          <input
            className="input input-search-animated"
            style={{ flex: '2 1 260px' }}
            placeholder="Métier ou entreprise"
            aria-label="Métier ou entreprise"
            name="q"
            defaultValue={q}
          />
          <input
            className="input input-search-animated"
            placeholder="Ville"
            aria-label="Ville"
            name="city"
            defaultValue={city}
          />
          <select className="input" aria-label="Type de contrat" name="type" defaultValue={type}>
            <option value="">Tous les types</option>
            <option value="EMPLOI">Emploi</option>
            <option value="STAGE">Stage</option>
            <option value="ALTERNANCE">Alternance</option>
            <option value="FREELANCE">Freelance</option>
          </select>
          <Button type="submit" style={{ padding: '0 28px' }}>
            Filtrer
          </Button>
        </form>
        <p className="text-muted" style={{ marginTop: 32 }}>
          {offers.length} offre{offers.length > 1 ? 's' : ''}
          {q || city || type ? ' correspondant à votre recherche' : ''}
        </p>
        {offers.length === 0 ? (
          <div
            className="card"
            style={{
              marginTop: 8,
              textAlign: 'center',
              padding: 'clamp(24px, 5vw, 40px)',
              color: 'var(--color-muted)',
            }}
          >
            Aucune offre ne correspond pour le moment. Élargissez vos critères ou revenez plus tard.
          </div>
        ) : (
          <ul className="card-grid" style={{ marginTop: 8 }}>
            {offers.map((item, index) => (
              <OfferCard
                key={item.id}
                delay={Math.min(index, 8) * 50}
                id={item.id}
                title={item.title}
                type={item.type}
                typeLabel={offerTypeLabels[item.type] ?? item.type}
                city={item.city}
                company={item.company.name}
                initials={initialsFor(item.company.name)}
                postedAgo={relativeTime(item.createdAt)}
                verified={item.company.status === 'VERIFIED'}
                createdAt={item.createdAt}
                isClosed={item.status === 'CLOSED'}
              />
            ))}
          </ul>
        )}
      </PageContainer>
    </>
  );
}
