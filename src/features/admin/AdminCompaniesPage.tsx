import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { Badge, Chip } from '@/components/ui';
import { companyStatusLabels, companyStatusTones, formatDate } from '@/lib/format';

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

export async function AdminCompaniesPage({
  searchParams,
}: {
  searchParams?: Promise<{ status?: string | string[] }>;
}) {
  const params = (await searchParams) ?? {};
  const statusParam = first(params.status).toUpperCase();
  const status = ['PENDING', 'VERIFIED', 'REJECTED'].includes(statusParam) ? statusParam : '';

  const companies = await db().company.findMany({
    where: status ? { status: status as 'PENDING' | 'VERIFIED' | 'REJECTED' } : undefined,
    include: { owner: { select: { name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Entreprises</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Vérifiez le NINEA et le RCCM avant d&apos;activer un compte entreprise.
          </p>
        </div>
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Chip href={routes.admin.companies} style={chipStyle(!status)}>
          Toutes
        </Chip>
        <Chip
          href={{ pathname: routes.admin.companies, query: { status: 'PENDING' } }}
          style={chipStyle(status === 'PENDING')}
        >
          En attente
        </Chip>
        <Chip
          href={{ pathname: routes.admin.companies, query: { status: 'VERIFIED' } }}
          style={chipStyle(status === 'VERIFIED')}
        >
          Validées
        </Chip>
        <Chip
          href={{ pathname: routes.admin.companies, query: { status: 'REJECTED' } }}
          style={chipStyle(status === 'REJECTED')}
        >
          Refusées
        </Chip>
      </div>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th scope="col">Entreprise</th>
              <th scope="col">NINEA</th>
              <th scope="col">RCCM</th>
              <th scope="col">Demande reçue</th>
              <th scope="col">Statut</th>
              <th scope="col" style={{ textAlign: 'right' }}>
                Contact
              </th>
            </tr>
          </thead>
          <tbody>
            {companies.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-muted">
                  Aucune entreprise.
                </td>
              </tr>
            ) : (
              companies.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600 }}>
                    <Link
                      href={{ pathname: routes.admin.companyReview, query: { id: c.id } }}
                      style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td>{c.ninea}</td>
                  <td>{c.rccm ?? '—'}</td>
                  <td>{formatDate(c.createdAt)}</td>
                  <td>
                    <Badge tone={companyStatusTones[c.status] ?? 'neutral'}>
                      {companyStatusLabels[c.status] ?? c.status}
                    </Badge>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Link
                      href={`mailto:${c.owner.email}`}
                      style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}
                    >
                      {c.owner.email}
                    </Link>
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
