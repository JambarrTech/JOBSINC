import { ActivityListingRow } from '@/features/admin/components/ActivityListingRow';
import { OfferListingRow } from '@/features/admin/components/OfferListingRow';
import { activityListings } from '@/data/admin-listings';
import { offerListings } from '@/data/admin-listings';

export function AdminListingsPage() {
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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Offres et activités</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Modérez ce que les entreprises publient.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 24 }}>Offres</h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th style={{ width: '28%' }} scope="col">
                Offre
              </th>
              <th style={{ width: '12%' }} scope="col">
                Type
              </th>
              <th style={{ width: '12%' }} scope="col">
                Date
              </th>
              <th style={{ width: '14%' }} scope="col">
                Candidatures
              </th>
              <th style={{ width: '14%' }} scope="col">
                Statut
              </th>
              <th style={{ width: '20%', textAlign: 'right' }} scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {offerListings.map((item) => (
              <OfferListingRow key={item.title} {...item} />
            ))}
          </tbody>
        </table>
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 40 }}>
        Activités d’employabilité et hackathons
      </h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th style={{ width: '28%' }} scope="col">
                Activité
              </th>
              <th style={{ width: '12%' }} scope="col">
                Type
              </th>
              <th style={{ width: '12%' }} scope="col">
                Date
              </th>
              <th style={{ width: '14%' }} scope="col">
                Inscrits
              </th>
              <th style={{ width: '14%' }} scope="col">
                Statut
              </th>
              <th style={{ width: '20%', textAlign: 'right' }} scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {activityListings.map((item) => (
              <ActivityListingRow key={item.title} {...item} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
