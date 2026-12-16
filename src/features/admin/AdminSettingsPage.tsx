import { db } from '@/lib/db';
import { Badge, Chip } from '@/components/ui';
import { formatDate, roleLabels } from '@/lib/format';

export async function AdminSettingsPage() {
  const admins = await db().user.findMany({
    where: { role: 'ADMIN' },
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true, status: true, createdAt: true, role: true },
  });

  return (
    <>
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>Paramètres</h1>
        <p className="text-muted" style={{ marginTop: 4 }}>
          Règles de la plateforme et équipe d&apos;administration.
        </p>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 20, fontWeight: 700 }}>Inscription des entreprises</h3>
        <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
          <p>• NINEA obligatoire</p>
          <p>• RCCM facultatif (recommandé)</p>
          <p>• Validation par un administrateur avant activation</p>
        </div>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32 }}>Administrateurs</h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 700 }}>
          <thead>
            <tr>
              <th scope="col">Administrateur</th>
              <th scope="col">Rôle</th>
              <th scope="col">Créé le</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {admins.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-muted">
                  Aucun administrateur.
                </td>
              </tr>
            ) : (
              admins.map((admin) => (
                <tr key={admin.id}>
                  <td style={{ fontWeight: 600 }}>
                    {admin.name}
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      {admin.email}
                    </div>
                  </td>
                  <td>{roleLabels[admin.role] ?? admin.role}</td>
                  <td>{formatDate(admin.createdAt)}</td>
                  <td>
                    <Badge tone={admin.status === 'ACTIVE' ? 'solid' : 'dark'}>
                      {admin.status === 'ACTIVE' ? 'Actif' : 'Suspendu'}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32 }}>Catégories de la communauté</h2>
      <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Chip>Forum</Chip>
        <Chip>Projet</Chip>
        <Chip>Question</Chip>
        <Chip>Hackathon</Chip>
      </div>
    </>
  );
}
