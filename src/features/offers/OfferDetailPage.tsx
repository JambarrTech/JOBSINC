import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Badge, Button, Monogram, PageContainer, Pill, VerifiedBadge } from '@/components/ui';
import type { SessionUser } from '@/lib/auth/types';
import {
  applicationStatusLabels,
  applicationStatusTones,
  formatDateLong,
  initialsFor,
  offerTypeLabels,
  relativeTime,
} from '@/lib/format';
import { ApplyForm } from './components/ApplyForm';

type OfferForDetail = {
  id: string;
  title: string;
  type: string;
  city: string;
  description: string;
  profile: string;
  conditions: string | null;
  salary: string | null;
  deadline: Date | null;
  createdAt: Date;
  company: {
    name: string;
    city: string;
    description: string | null;
    sector: string;
    status: string;
  };
};

export function OfferDetailPage({
  offer,
  user,
  application,
}: {
  offer: OfferForDetail;
  user: SessionUser | null;
  application: { status: string; createdAt: Date } | null;
}) {
  const verified = offer.company.status === 'VERIFIED';

  return (
    <>
      <PageContainer as="section" style={{ paddingTop: 32 }}>
        <Link
          href={routes.offers}
          className="text-muted"
          style={{ fontWeight: 500, textDecoration: 'underline' }}
        >
          Retour aux offres
        </Link>
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(24px, 5vw, 48px)',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ flex: '2 1 560px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Monogram
                aria-hidden="true"
                style={{ width: 'clamp(56px, 10vw, 72px)', height: 'clamp(56px, 10vw, 72px)' }}
              >
                {initialsFor(offer.company.name)}
              </Monogram>
              <div>
                <h1
                  style={{ fontSize: 'clamp(26px, 5vw, 40px)', fontWeight: 800, lineHeight: 1.1 }}
                >
                  {offer.title}
                </h1>
                <p className="text-muted" style={{ marginTop: 4 }}>
                  {offer.company.name}, {offer.city}
                </p>
              </div>
            </div>
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <Pill>{offerTypeLabels[offer.type] ?? offer.type}</Pill>
              <span className="text-muted">Publiée {relativeTime(offer.createdAt)}</span>
              {verified && <VerifiedBadge />}
            </div>

            <h2 style={{ marginTop: 40, fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 700 }}>
              Missions
            </h2>
            <div
              style={{
                marginTop: 12,
                lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}
            >
              {offer.description}
            </div>

            <h2 style={{ marginTop: 32, fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 700 }}>
              Profil recherché
            </h2>
            <div
              style={{
                marginTop: 12,
                lineHeight: 1.7,
                whiteSpace: 'pre-line',
              }}
            >
              {offer.profile}
            </div>

            {offer.conditions && (
              <>
                <h2
                  style={{ marginTop: 32, fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 700 }}
                >
                  Conditions
                </h2>
                <div
                  style={{
                    marginTop: 12,
                    lineHeight: 1.7,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {offer.conditions}
                </div>
              </>
            )}

            <h2 style={{ marginTop: 32, fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 700 }}>
              Informations
            </h2>
            <ul style={{ margin: '12px 0 0', paddingLeft: 20, lineHeight: 1.7 }}>
              <li>Salaire : {offer.salary ?? 'à discuter'}</li>
              <li>
                Date limite de candidature :{' '}
                {offer.deadline ? formatDateLong(offer.deadline) : 'non précisée'}
              </li>
              <li>Lieu : {offer.city}</li>
            </ul>
          </div>

          <aside
            style={{
              flex: '1 1 280px',
              maxWidth: 380,
              border: '1px solid var(--color-border-strong)',
              borderRadius: 16,
              padding: 'clamp(16px, 4vw, 24px)',
              boxSizing: 'border-box',
            }}
          >
            {!user && (
              <>
                <Button
                  href={`${routes.login}?next=${encodeURIComponent(`/offres/${offer.id}`)}`}
                  style={{ width: '100%' }}
                >
                  Postuler à cette offre
                </Button>
                <p className="text-muted" style={{ marginTop: 12, fontSize: 14 }}>
                  Il faut un compte candidat pour postuler.{' '}
                  <Link
                    href={routes.signup}
                    style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}
                  >
                    Créer un compte
                  </Link>
                </p>
              </>
            )}

            {user && user.role !== 'CANDIDATE' && (
              <p className="text-muted" style={{ fontSize: 14 }}>
                Vous êtes connecté avec un compte{' '}
                {user.role === 'COMPANY' ? 'entreprise' : 'administrateur'}. Seuls les candidats
                peuvent postuler.
              </p>
            )}

            {user?.role === 'CANDIDATE' && application && (
              <div>
                <p style={{ fontWeight: 600 }}>Votre candidature</p>
                <div style={{ marginTop: 10 }}>
                  <Badge tone={applicationStatusTones[application.status] ?? 'neutral'}>
                    {applicationStatusLabels[application.status] ?? application.status}
                  </Badge>
                </div>
                <p className="text-muted" style={{ marginTop: 10, fontSize: 14 }}>
                  Envoyée {relativeTime(application.createdAt)}.
                </p>
                <Button
                  href={routes.candidate.dashboard}
                  variant="outline"
                  style={{ width: '100%', marginTop: 16 }}
                >
                  Suivre dans mon espace
                </Button>
              </div>
            )}

            {user?.role === 'CANDIDATE' && !application && <ApplyForm offerId={offer.id} />}

            <div
              style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--color-border)' }}
            >
              <h3 style={{ fontSize: 20, fontWeight: 700 }}>{offer.company.name}</h3>
              <p className="text-muted" style={{ marginTop: 4 }}>
                {offer.company.description ?? `${offer.company.sector}, ${offer.company.city}.`}
              </p>
              {verified ? (
                <>
                  <Pill style={{ display: 'inline-block', marginTop: 12 }}>
                    Entreprise vérifiée
                  </Pill>
                  <p className="text-muted" style={{ marginTop: 8, fontSize: 14 }}>
                    NINEA contrôlé par un administrateur.
                  </p>
                </>
              ) : (
                <Pill style={{ display: 'inline-block', marginTop: 12 }}>
                  En attente de vérification
                </Pill>
              )}
              <Link
                href={{ pathname: routes.offers, query: { q: offer.company.name } }}
                style={{
                  display: 'inline-block',
                  marginTop: 16,
                  fontWeight: 600,
                  color: 'var(--color-primary-dark)',
                  textDecoration: 'underline',
                }}
              >
                Voir ses autres offres
              </Link>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}
