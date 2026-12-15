import { routes } from '@/lib/routes';
import { Badge, Button, Field } from '@/components/ui';
import { DossierField } from '@/features/admin/components/DossierField';
import { companyDossier } from '@/data/admin-company-review';

export function AdminCompanyReviewPage() {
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
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Sahel Énergie</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>
            Dossier d’inscription
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Badge tone="soft">En attente</Badge>
          <Button href={routes.admin.companies} variant="outline">
            Retour à la liste
          </Button>
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          alignItems: 'flex-start',
        }}
      >
        <div className="card" style={{ flex: '2 1 420px' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Informations transmises</h3>
          <div
            style={{
              marginTop: 12,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
              columnGap: 24,
            }}
          >
            {companyDossier.map((item) => (
              <DossierField key={item.label} {...item} />
            ))}
          </div>
        </div>
        <div className="card" style={{ flex: '1 1 320px' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Vérification</h3>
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
              />
              NINEA vérifié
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
              />
              RCCM vérifié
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
              />
              Coordonnées vérifiées
            </label>
          </div>
          <Field label="Motif en cas de refus">
            <textarea
              className="input"
              style={{ height: 100, padding: '12px 16px', resize: 'vertical' }}
            />
          </Field>
          <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button href={routes.admin.companies}>Valider l’entreprise</Button>
            <Button href={routes.admin.companies} variant="outline">
              Refuser
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
