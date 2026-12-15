import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Badge, Monogram } from '@/components/ui';
import {
  applicationStatusLabels,
  applicationStatusTones,
  initialsFor,
  relativeTime,
} from '@/lib/format';

export async function ApplicationsPage() {
  const user = await getSession();
  if (!user) return null;

  const company = await db().company.findUnique({
    where: { ownerId: user.id },
    select: { id: true, name: true },
  });
  if (!company) return null;

  const applications = await db().application.findMany({
    where: { offer: { companyId: company.id } },
    include: {
      candidate: { select: { name: true, headline: true, city: true } },
      offer: { select: { title: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return (
    <section className="container" style={{ paddingTop: 32 }}>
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
          {company.name} · {applications.length} candidature{applications.length > 1 ? 's' : ''}
        </p>
      </div>

      {applications.length === 0 ? (
        <p className="text-muted" style={{ marginTop: 24 }}>
          Aucune candidature reçue pour le moment.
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
              style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
            >
              <Monogram aria-hidden="true" style={{ borderRadius: 999 }}>
                {initialsFor(app.candidate.name)}
              </Monogram>
              <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{app.candidate.name}</h3>
                <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
                  {app.offer.title}
                  {app.candidate.headline ? ` · ${app.candidate.headline}` : ''}
                  {app.candidate.city ? ` · ${app.candidate.city}` : ''}
                </p>
                <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
                  Reçue {relativeTime(app.createdAt)}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Badge tone={applicationStatusTones[app.status] ?? 'neutral'}>
                  {applicationStatusLabels[app.status] ?? app.status}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
