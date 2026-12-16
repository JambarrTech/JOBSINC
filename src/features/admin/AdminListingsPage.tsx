import { db } from '@/lib/db';
import { Badge } from '@/components/ui';
import { activityTypeLabels, formatDate, offerTypeLabels } from '@/lib/format';

export async function AdminListingsPage() {
  const [offers, activities] = await Promise.all([
    db().offer.findMany({
      include: { company: { select: { name: true } }, _count: { select: { applications: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
    db().activity.findMany({
      include: { company: { select: { name: true } }, _count: { select: { registrations: true } } },
      orderBy: { date: 'desc' },
      take: 100,
    }),
  ]);

  const offerTone = (s: string) =>
    (s === 'PUBLISHED' ? 'solid' : s === 'DRAFT' ? 'neutral' : 'dark') as
      | 'solid'
      | 'neutral'
      | 'dark';
  const offerLabel = (s: string) =>
    s === 'PUBLISHED' ? 'Publiée' : s === 'DRAFT' ? 'Brouillon' : 'Fermée';

  return (
    <>
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>Offres et activités</h1>
        <p className="text-muted" style={{ marginTop: 4 }}>
          Modérez ce que les entreprises publient.
        </p>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 24 }}>Offres</h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th scope="col">Offre</th>
              <th scope="col">Type</th>
              <th scope="col">Date</th>
              <th scope="col">Candidatures</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {offers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-muted">
                  Aucune offre.
                </td>
              </tr>
            ) : (
              offers.map((offer) => (
                <tr key={offer.id}>
                  <td style={{ fontWeight: 600 }}>
                    {offer.title}
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      {offer.company.name} · {offer.city}
                    </div>
                  </td>
                  <td>{offerTypeLabels[offer.type] ?? offer.type}</td>
                  <td>{formatDate(offer.createdAt)}</td>
                  <td>{offer._count.applications}</td>
                  <td>
                    <Badge tone={offerTone(offer.status)}>{offerLabel(offer.status)}</Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 40 }}>
        Activités d&apos;employabilité et hackathons
      </h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th scope="col">Activité</th>
              <th scope="col">Type</th>
              <th scope="col">Date</th>
              <th scope="col">Inscrits</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {activities.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-muted">
                  Aucune activité.
                </td>
              </tr>
            ) : (
              activities.map((activity) => (
                <tr key={activity.id}>
                  <td style={{ fontWeight: 600 }}>
                    {activity.title}
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      {activity.company.name} · {activity.location}
                    </div>
                  </td>
                  <td>{activityTypeLabels[activity.type] ?? activity.type}</td>
                  <td>{formatDate(activity.date)}</td>
                  <td>{activity._count.registrations}</td>
                  <td>
                    <Badge tone={activity.status === 'PUBLISHED' ? 'solid' : 'dark'}>
                      {activity.status === 'PUBLISHED' ? 'Publiée' : 'Annulée'}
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
