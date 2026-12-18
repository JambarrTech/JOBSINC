import { routes } from '@/lib/routes';
import { Badge, Button, PageContainer } from '@/components/ui';

export function CompanyPendingPage() {
  return (
    <>
    <PageContainer
      as="section"
      style={{ paddingTop: 'clamp(32px, 6vw, 56px)', display: 'flex', justifyContent: 'center' }}
    >
        <div style={{ width: '100%', maxWidth: 560 }}>
          <Badge tone="soft">En attente de vérification</Badge>
          <h1
            style={{
              fontSize: 'clamp(26px, 5vw, 36px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginTop: 16,
            }}
          >
            Votre dossier est en cours de vérification
          </h1>
          <p className="text-muted" style={{ marginTop: 12, fontSize: 18 }}>
            Un administrateur contrôle votre NINEA et votre RCCM. Vous recevrez un e-mail dès
            l’activation de votre compte.
          </p>
          <ol
            style={{
              listStyle: 'none',
              margin: '32px 0 0',
              padding: 'clamp(16px, 4vw, 24px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              border: '1px solid var(--color-border)',
              borderRadius: 12,
              boxSizing: 'border-box',
            }}
          >
            <li style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <svg
                style={{ flex: 'none' }}
                width="18"
                height="18"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="8" fill="#FF6A00" />
                <path
                  d="M4.5 8.3l2.3 2.3L11.5 6"
                  fill="none"
                  stroke="#2A2522"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <p style={{ fontWeight: 600 }}>Dossier reçu</p>
                <p className="text-muted" style={{ fontSize: 14 }}>
                  Vos informations ont bien été envoyées.
                </p>
              </div>
            </li>
            <li style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <svg
                style={{ flex: 'none' }}
                width="18"
                height="18"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="7" fill="#FFF1E6" stroke="#FF6A00" strokeWidth="2" />
              </svg>
              <div>
                <p style={{ fontWeight: 600 }}>Vérification du NINEA et du RCCM</p>
                <p className="text-muted" style={{ fontSize: 14 }}>
                  En cours.
                </p>
              </div>
            </li>
            <li style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <svg
                style={{ flex: 'none' }}
                width="18"
                height="18"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="7" fill="none" stroke="#A8A29E" strokeWidth="1.5" />
              </svg>
              <div>
                <p style={{ fontWeight: 600 }}>Compte entreprise activé</p>
                <p className="text-muted" style={{ fontSize: 14 }}>
                  Vous pourrez publier offres, activités et publications.
                </p>
              </div>
            </li>
          </ol>
          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button href={routes.home}>Retour à l’accueil</Button>
            <Button href={routes.company.dashboard} variant="outline">
              Aperçu de l’espace entreprise
            </Button>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
