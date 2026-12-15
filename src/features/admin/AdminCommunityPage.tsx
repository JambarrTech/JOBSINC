import { routes } from '@/lib/routes';
import { Chip } from '@/components/ui';
import { ReportedPostRow } from '@/features/admin/components/ReportedPostRow';
import { reportedPosts } from '@/data/admin-community';

export function AdminCommunityPage() {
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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Communauté</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Publications des candidats et des entreprises, dans un cadre pédagogique et
            professionnel.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }} />
      </div>
      <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Chip
          href={routes.admin.community}
          style={{ background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }}
        >
          Signalées
        </Chip>
        <Chip href={routes.admin.community}>Toutes</Chip>
        <Chip href={routes.admin.community}>Forum</Chip>
        <Chip href={routes.admin.community}>Projets</Chip>
        <Chip href={routes.admin.community}>Hackathons</Chip>
      </div>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th style={{ width: '32%' }} scope="col">
                Publication
              </th>
              <th style={{ width: '16%' }} scope="col">
                Auteur
              </th>
              <th style={{ width: '12%' }} scope="col">
                Catégorie
              </th>
              <th style={{ width: '14%' }} scope="col">
                Signalements
              </th>
              <th style={{ width: '10%' }} scope="col">
                Reçu le
              </th>
              <th style={{ width: '16%', textAlign: 'right' }} scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {reportedPosts.map((item) => (
              <ReportedPostRow key={item.title} {...item} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
