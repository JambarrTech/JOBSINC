import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { Badge, CountUp } from '@/components/ui';
import { companyStatusLabels, companyStatusTones, formatDate, roleLabels } from '@/lib/format';

export async function AdminDashboardPage() {
  const [
    candidates,
    companies,
    offers,
    applications,
    pendingCompanies,
    draftOffers,
    reportedPosts,
    recentUsers,
  ] = await Promise.all([
    db().user.count({ where: { role: 'CANDIDATE' } }),
    db().company.count(),
    db().offer.count({ where: { status: 'PUBLISHED' } }),
    db().application.count(),
    db().company.count({ where: { status: 'PENDING' } }),
    db().offer.count({ where: { status: 'DRAFT' } }),
    db().post.count({ where: { status: 'PUBLISHED', reports: { gt: 0 } } }),
    db().user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 8,
      select: {
        id: true,
        name: true,
        role: true,
        createdAt: true,
        status: true,
        company: { select: { status: true } },
      },
    }),
  ]);

  const stats = [
    { label: 'Candidats', value: String(candidates), note: 'Comptes candidats' },
    { label: 'Entreprises', value: String(companies), note: 'Comptes entreprises' },
    { label: 'Offres publiées', value: String(offers), note: 'Visibles sur la plateforme' },
    { label: 'Candidatures', value: String(applications), note: 'Total des candidatures' },
  ];

  const pendingTasks = [
    { label: 'Entreprises à vérifier', count: pendingCompanies, href: routes.admin.companies },
    { label: 'Offres en brouillon', count: draftOffers, href: routes.admin.listings },
    { label: 'Publications signalées', count: reportedPosts, href: routes.admin.community },
  ];

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Tableau de bord</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Vue d&apos;ensemble de la plateforme.
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: 24,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
          gap: 20,
        }}
      >
        {stats.map((item) => (
          <div key={item.label} className="card">
            <p className="text-muted" style={{ fontSize: 14 }}>
              {item.label}
            </p>
            <p style={{ marginTop: 8, fontSize: 36, fontWeight: 800, lineHeight: 1 }}>
              <CountUp value={Number(item.value)} />
            </p>
            <p className="text-muted" style={{ marginTop: 8, fontSize: 14 }}>
              {item.note}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'stretch' }}
      >
        <div className="card" style={{ flex: '1 1 320px' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Activité récente</h3>
          <div
            style={{ marginTop: 16, display: 'flex', alignItems: 'flex-end', gap: 12, height: 100 }}
          >
            {[candidates, companies, offers, applications].map((v, i) => {
              const max = Math.max(candidates, companies, offers, applications, 1);
              return (
                <div key={i} style={{ flex: 1, display: 'grid', gap: 6, justifyItems: 'center' }}>
                  <span className="text-muted" style={{ fontSize: 12 }}>
                    {v}
                  </span>
                  <div
                    className="bar-grow"
                    style={{
                      width: '100%',
                      height: `${Math.max(8, (v / max) * 64)}px`,
                      background: 'var(--color-primary-soft)',
                      borderTop: '3px solid var(--color-primary)',
                      borderRadius: '6px 6px 0 0',
                      animationDelay: `${i * 50}ms`,
                    }}
                  />
                </div>
              );
            })}
          </div>
          <p className="text-muted" style={{ marginTop: 8, fontSize: 13 }}>
            Candidats · Entreprises · Offres · Candidatures
          </p>
        </div>
        <div className="card" style={{ flex: '1 1 320px' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>À traiter</h3>
          <div style={{ marginTop: 8 }}>
            {pendingTasks.map((task) => (
              <Link
                key={task.label}
                href={task.href}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 0',
                  borderBottom: '1px solid var(--color-border)',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontWeight: 500 }}>{task.label}</span>
                <span style={{ fontWeight: 700 }}>{task.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 32,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Dernières inscriptions</h2>
        <Link
          href={routes.admin.users}
          style={{
            fontWeight: 600,
            color: 'var(--color-primary-dark)',
            textDecoration: 'underline',
          }}
        >
          Voir tous les utilisateurs
        </Link>
      </div>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 760 }}>
          <thead>
            <tr>
              <th style={{ width: '40%' }} scope="col">
                Nom
              </th>
              <th style={{ width: '20%' }} scope="col">
                Profil
              </th>
              <th style={{ width: '20%' }} scope="col">
                Inscrit le
              </th>
              <th style={{ width: '20%' }} scope="col">
                Statut
              </th>
            </tr>
          </thead>
          <tbody>
            {recentUsers.map((u) => {
              const status = u.role === 'COMPANY' ? (u.company?.status ?? 'PENDING') : u.status;
              const tone =
                u.role === 'COMPANY'
                  ? (companyStatusTones[status] ?? 'neutral')
                  : status === 'ACTIVE'
                    ? 'solid'
                    : 'dark';
              const label =
                u.role === 'COMPANY'
                  ? (companyStatusLabels[status] ?? status)
                  : status === 'ACTIVE'
                    ? 'Actif'
                    : 'Suspendu';
              return (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td>{roleLabels[u.role] ?? u.role}</td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td>
                    <Badge tone={tone}>{label}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
