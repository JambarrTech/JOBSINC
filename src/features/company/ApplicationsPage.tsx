import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth/session';
import { Badge, Button, Monogram, PageContainer } from '@/components/ui';
import { ApplicationStatusSelect } from '@/features/company/components/ApplicationStatusSelect';
import {
  applicationStatusLabels,
  applicationStatusTones,
  initialsFor,
  relativeTime,
} from '@/lib/format';

const STATUSES = ['SENT', 'REVIEWING', 'INTERVIEW', 'HIRED', 'REJECTED'] as const;
type Status = (typeof STATUSES)[number];

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function asString(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : '';
}

export async function ApplicationsPage({ searchParams }: { searchParams?: SearchParams }) {
  const user = await requireUser(['COMPANY']);
  const params = (await searchParams) ?? {};
  const q = asString(params.q).trim();
  const statusParam = asString(params.status).trim();
  const status = STATUSES.includes(statusParam as Status) ? (statusParam as Status) : '';
  const page = Math.max(1, Number.parseInt(asString(params.page) || '1', 10) || 1);
  const pageSize = 20;

  const company = await db().company.findUnique({
    where: { ownerId: user.id },
    select: { id: true, name: true },
  });
  if (!company) return null;

  const where = {
    offer: { companyId: company.id },
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { candidate: { name: { contains: q, mode: 'insensitive' as const } } },
            { offer: { title: { contains: q, mode: 'insensitive' as const } } },
          ],
        }
      : {}),
  };

  const [total, applications] = await Promise.all([
    db().application.count({ where }),
    db().application.findMany({
      where,
      include: {
        candidate: { select: { name: true, headline: true, city: true } },
        offer: { select: { title: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const makeHref = (nextPage: number) => ({
    pathname: routes.company.applications,
    query: {
      ...(q ? { q } : {}),
      ...(status ? { status } : {}),
      ...(nextPage > 1 ? { page: String(nextPage) } : {}),
    },
  });

  return (
    <PageContainer as="section" style={{ paddingTop: 32 }}>
      <Link
        href={routes.company.dashboard}
        className="text-muted"
        style={{ fontWeight: 500, textDecoration: 'underline' }}
      >
        Retour au tableau de bord
      </Link>
      <div style={{ marginTop: 20 }}>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>Candidatures</h1>
        <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
          {company.name} · {total} candidature{total > 1 ? 's' : ''}
        </p>
      </div>

      <form
        method="get"
        action={routes.company.applications}
        style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'end' }}
      >
        <label style={{ display: 'grid', gap: 6, flex: '1 1 260px' }}>
          <span className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
            Rechercher
          </span>
          <input
            className="input"
            name="q"
            defaultValue={q}
            placeholder="Nom du candidat ou titre de l'offre"
          />
        </label>
        <label style={{ display: 'grid', gap: 6, minWidth: 220 }}>
          <span className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
            Statut
          </span>
          <select className="input" name="status" defaultValue={status}>
            <option value="">Tous les statuts</option>
            {STATUSES.map((value) => (
              <option key={value} value={value}>
                {applicationStatusLabels[value] ?? value}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" variant="outline">
          Filtrer
        </Button>
      </form>

      {applications.length === 0 ? (
        <p className="text-muted" style={{ marginTop: 24 }}>
          Aucune candidature trouvée.
        </p>
      ) : (
        <ul
          style={{
            listStyle: 'none',
            margin: '20px 0 0',
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {applications.map((app) => (
            <li
              key={app.id}
              className="card"
              style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 16 }}
            >
              <Monogram aria-hidden="true" style={{ borderRadius: 999 }}>
                {initialsFor(app.candidate.name)}
              </Monogram>
              <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>
                  <Link
                    href={{ pathname: routes.company.applicantProfile, query: { id: app.id } }}
                    style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}
                  >
                    {app.candidate.name}
                  </Link>
                </h3>
                <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
                  {app.offer.title}
                  {app.candidate.headline ? ` · ${app.candidate.headline}` : ''}
                  {app.candidate.city ? ` · ${app.candidate.city}` : ''}
                </p>
                <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Reçue {relativeTime(app.createdAt)}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                <Badge tone={applicationStatusTones[app.status] ?? 'neutral'}>
                  {applicationStatusLabels[app.status] ?? app.status}
                </Badge>
                <ApplicationStatusSelect applicationId={app.id} initialStatus={app.status} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 ? (
        <nav
          aria-label="Pagination des candidatures"
          style={{
            marginTop: 24,
            display: 'flex',
            gap: 12,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {page > 1 ? (
            <Link className="button button--outline" href={makeHref(page - 1)}>
              Précédent
            </Link>
          ) : null}
          <span className="text-muted" style={{ fontSize: 14 }}>
            Page {page} sur {totalPages}
          </span>
          {page < totalPages ? (
            <Link className="button button--outline" href={makeHref(page + 1)}>
              Suivant
            </Link>
          ) : null}
        </nav>
      ) : null}
    </PageContainer>
  );
}
