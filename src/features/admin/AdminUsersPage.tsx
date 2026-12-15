import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { Badge, Chip } from '@/components/ui';
import { formatDate, roleLabels } from '@/lib/format';

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

export async function AdminUsersPage({
  searchParams,
}: {
  searchParams?: Promise<{ role?: string | string[]; status?: string | string[] }>;
}) {
  const params = (await searchParams) ?? {};
  const roleParam = first(params.role).toUpperCase();
  const statusParam = first(params.status).toUpperCase();
  const role = ['CANDIDATE', 'COMPANY', 'ADMIN'].includes(roleParam) ? roleParam : '';
  const status = ['ACTIVE', 'SUSPENDED'].includes(statusParam) ? statusParam : '';

  const users = await db().user.findMany({
    where: {
      ...(role ? { role: role as 'CANDIDATE' | 'COMPANY' | 'ADMIN' } : {}),
      ...(status ? { status: status as 'ACTIVE' | 'SUSPENDED' } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      company: { select: { name: true } },
      _count: { select: { applications: true, posts: true } },
    },
  });

  const chipStyle = (active: boolean) =>
    active
      ? { background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }
      : undefined;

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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Utilisateurs</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Candidats et entreprises inscrits.
          </p>
        </div>
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Chip href={routes.admin.users} style={chipStyle(!role && !status)}>
          Tous
        </Chip>
        <Chip
          href={{ pathname: routes.admin.users, query: { role: 'CANDIDATE' } }}
          style={chipStyle(role === 'CANDIDATE')}
        >
          Candidats
        </Chip>
        <Chip
          href={{ pathname: routes.admin.users, query: { role: 'COMPANY' } }}
          style={chipStyle(role === 'COMPANY')}
        >
          Entreprises
        </Chip>
        <Chip
          href={{ pathname: routes.admin.users, query: { status: 'SUSPENDED' } }}
          style={chipStyle(status === 'SUSPENDED')}
        >
          Suspendus
        </Chip>
      </div>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th scope="col">Utilisateur</th>
              <th scope="col">Profil</th>
              <th scope="col">Inscrit le</th>
              <th scope="col">Activité</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-muted">
                  Aucun utilisateur.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>
                    {u.name}
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      {u.email}
                    </div>
                  </td>
                  <td>
                    {roleLabels[u.role] ?? u.role}
                    {u.company ? ` · ${u.company.name}` : ''}
                  </td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td>
                    {u._count.applications} candidature(s) · {u._count.posts} post(s)
                  </td>
                  <td>
                    <Badge tone={u.status === 'ACTIVE' ? 'solid' : 'dark'}>
                      {u.status === 'ACTIVE' ? 'Actif' : 'Suspendu'}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
