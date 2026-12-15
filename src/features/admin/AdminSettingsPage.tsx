import { routes } from '@/lib/routes';
import { Button, Chip } from '@/components/ui';
import { AdminAccountRow } from '@/features/admin/components/AdminAccountRow';
import { adminAccounts } from '@/data/admin-settings';

export function AdminSettingsPage() {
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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Paramètres</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Règles de la plateforme et équipe d’administration.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Button href={routes.admin.settings}>Inviter un administrateur</Button>
        </div>
      </div>
      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: 20, fontWeight: 700 }}>Inscription des entreprises</h3>
        <div style={{ marginTop: 8 }}>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 44,
              fontWeight: 500,
            }}
          >
            <input
              style={{ width: 20, height: 20, accentColor: 'var(--color-primary)' }}
              type="checkbox"
              defaultChecked
            />
            NINEA obligatoire
          </label>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 44,
              fontWeight: 500,
            }}
          >
            <input
              style={{ width: 20, height: 20, accentColor: 'var(--color-primary)' }}
              type="checkbox"
              defaultChecked
            />
            RCCM obligatoire
          </label>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 44,
              fontWeight: 500,
            }}
          >
            <input
              style={{ width: 20, height: 20, accentColor: 'var(--color-primary)' }}
              type="checkbox"
              defaultChecked
            />
            Validation par un administrateur avant activation
          </label>
        </div>
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32 }}>Administrateurs</h2>
      <div style={{ overflowX: 'auto', marginTop: 16 }}>
        <table className="data-table" style={{ minWidth: 640 }}>
          <thead>
            <tr>
              <th style={{ width: '34%' }} scope="col">
                Administrateur
              </th>
              <th style={{ width: '22%' }} scope="col">
                Rôle
              </th>
              <th style={{ width: '24%' }} scope="col">
                Dernière connexion
              </th>
              <th style={{ width: '20%', textAlign: 'right' }} scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {adminAccounts.map((item) => (
              <AdminAccountRow key={item.name} {...item} />
            ))}
          </tbody>
        </table>
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 32 }}>Catégories de la communauté</h2>
      <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Chip>Forum</Chip>
        <Chip>Projet</Chip>
        <Chip>Question</Chip>
        <Chip>Hackathon</Chip>
        <Chip href={routes.admin.settings} style={{ color: 'var(--color-primary-dark)' }}>
          Ajouter une catégorie
        </Chip>
      </div>
    </>
  );
}
