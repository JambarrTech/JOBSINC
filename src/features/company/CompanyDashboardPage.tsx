import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Button } from '@/components/ui';
import { CompanyOfferItem } from '@/features/company/components/CompanyOfferItem';
import { formatDate, initialsFor, offerTypeLabels } from '@/lib/format';

export async function CompanyDashboardPage() {
  const user = await getSession();
  if (!user) return null;

  const company = await db().company.findUnique({
    where: { ownerId: user.id },
    include: {
      offers: {
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { _count: { select: { applications: true } } },
      },
      activities: { orderBy: { date: 'asc' }, take: 5 },
    },
  });

  if (!company) return null;

  const recentApplications = await db().application.findMany({
    where: { offer: { companyId: company.id } },
    include: {
      candidate: { select: { name: true, headline: true } },
      offer: { select: { title: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const statusTone = (s: string) =>
    (s === 'PUBLISHED' ? 'solid' : s === 'DRAFT' ? 'neutral' : 'dark') as
      | 'solid'
      | 'neutral'
      | 'dark';
  const statusLabel = (s: string) =>
    s === 'PUBLISHED' ? 'Publiée' : s === 'DRAFT' ? 'Brouillon' : 'Fermée';

  return (
    <>
      <section style={{ background: 'var(--color-primary-soft)' }}>
        <div
          className="container"
          style={{
            paddingTop: 'clamp(32px, 6vw, 48px)',
            paddingBottom: 'clamp(32px, 6vw, 48px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h1 style={{ fontSize: 'clamp(26px, 5vw, 40px)', fontWeight: 800 }}>{company.name}</h1>
            {company.status === 'VERIFIED' ? (
              <span
                className="verified-badge"
                style={{ marginLeft: 0, background: 'var(--color-white)' }}
              >
                Entreprise vérifiée
              </span>
            ) : (
              <span
                className="verified-badge"
                style={{ marginLeft: 0, background: 'var(--color-white)' }}
              >
                En attente de vérification
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button href={routes.company.publishOffer}>Publier une offre</Button>
            <Button href={routes.company.publishActivity} variant="outline">
              Publier une activité
            </Button>
            <Button href={routes.company.newPost} variant="outline">
              Nouvelle publication
            </Button>
          </div>
        </div>
      </section>
      <section
        className="container"
        style={{
          marginTop: 'clamp(32px, 5vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'clamp(24px, 5vw, 48px)',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: '2 1 560px', minWidth: 0 }}>
          <h2 style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, marginTop: 0 }}>
            Mes offres
          </h2>
          {company.offers.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 16 }}>
              Aucune offre pour le moment.
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '16px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {company.offers.map((offer) => (
                <CompanyOfferItem
                  key={offer.id}
                  id={offer.id}
                  title={offer.title}
                  initial={initialsFor(company.name).slice(0, 1)}
                  meta={`${offerTypeLabels[offer.type] ?? offer.type} · ${offer.city}`}
                  applicantsLabel={`${offer._count.applications} candidature${offer._count.applications > 1 ? 's' : ''}`}
                  statusLabel={statusLabel(offer.status)}
                  tone={statusTone(offer.status)}
                />
              ))}
            </ul>
          )}

          <h2 style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, marginTop: 40 }}>
            Candidatures récentes
          </h2>
          {recentApplications.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 16 }}>
              Aucune candidature reçue pour le moment.
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '16px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {recentApplications.map((app) => (
                <li
                  key={app.id}
                  className="card"
                  style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      background: 'var(--color-hover)',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 700,
                    }}
                    aria-hidden="true"
                  >
                    {initialsFor(app.candidate.name)}
                  </div>
                  <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
                      {app.candidate.name}
                    </h3>
                    <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
                      {app.offer.title}
                      {app.candidate.headline ? ` · ${app.candidate.headline}` : ''}
                    </p>
                  </div>
                  <Button
                    href={routes.company.applications}
                    variant="outline"
                    style={{ padding: '8px 16px' }}
                  >
                    Voir
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside
          style={{
            flex: '1 1 300px',
            maxWidth: 380,
            border: '1px solid var(--color-border)',
            borderRadius: 12,
            padding: 24,
            boxSizing: 'border-box',
          }}
        >
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Mes activités</h3>
          {company.activities.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 12, fontSize: 14 }}>
              Aucune activité.
            </p>
          ) : (
            company.activities.map((a) => (
              <div key={a.id} style={{ marginTop: 12 }}>
                <Link href={routes.employability} style={{ display: 'block', fontWeight: 600 }}>
                  {a.title}
                </Link>
                <p className="text-muted" style={{ fontSize: 14 }}>
                  {formatDate(a.date)} · {a.location}
                </p>
              </div>
            ))
          )}
          <Button
            href={routes.company.publishActivity}
            variant="outline"
            style={{ marginTop: 24, width: '100%' }}
          >
            Publier une activité
          </Button>
        </aside>
      </section>
    </>
  );
}
