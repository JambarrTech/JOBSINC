import Link from 'next/link';
import { Badge, Button, PageContainer, Pill } from '@/components/ui';
import { FaqItem } from '@/features/home/components/FaqItem';
import { routes } from '@/lib/routes';
import {
  enterpriseBenefits,
  enterpriseFaqs,
  enterprisePartnersExamples,
  enterpriseSteps,
  enterpriseTestimonials,
  pricingPlans,
  publishTypes,
} from '@/data/enterprises';
import { BenefitCard } from './components/BenefitCard';
import { PricingCard } from './components/PricingCard';
import { StepCard } from './components/StepCard';
import { TestimonialCard } from './components/TestimonialCard';

const previewOffers = [
  {
    title: 'ChargÃ©(e) de clientÃ¨le',
    meta: 'CDI Â· Dakar',
    status: 'PubliÃ©e',
    tone: 'solid' as const,
  },
  {
    title: 'Stagiaire marketing digital',
    meta: 'Stage Â· Saint-Louis',
    status: 'PubliÃ©e',
    tone: 'solid' as const,
  },
  {
    title: 'DÃ©veloppeur web junior',
    meta: 'Alternance Â· Dakar',
    status: 'Brouillon',
    tone: 'neutral' as const,
  },
];

const previewCandidates = [
  { name: 'A. Ndiaye', role: 'ChargÃ©(e) de clientÃ¨le', status: 'Nouveau', tone: 'soft' as const },
  {
    name: 'M. Diop',
    role: 'Stagiaire marketing digital',
    status: 'Entretien',
    tone: 'solid' as const,
  },
  { name: 'F. Sow', role: 'DÃ©veloppeur web junior', status: 'Ã€ Ã©tudier', tone: 'neutral' as const },
];

export function EnterprisesPage() {
  return (
    <>
      {/* 1. Hero */}
      <section style={{ background: 'var(--color-primary-soft)' }}>
        <PageContainer
          as="div"
          style={{
            paddingTop: 'clamp(40px, 8vw, 72px)',
            paddingBottom: 'clamp(40px, 8vw, 72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '40px 56px',
            alignItems: 'center',
          }}
        >
          <div>
            <p
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                fontWeight: 700,
                color: 'var(--color-primary-dark)',
                marginBottom: 16,
              }}
            >
              Pour les recruteurs au SÃ©nÃ©gal
            </p>
            <h1
              style={{
                maxWidth: 720,
                fontSize: 'clamp(36px, 6vw, 56px)',
                fontWeight: 800,
                lineHeight: 1.06,
              }}
            >
              Recrutez des talents vÃ©rifiÃ©s au SÃ©nÃ©gal
            </h1>
            <p
              style={{
                maxWidth: 600,
                marginTop: 20,
                fontSize: 18,
                lineHeight: 1.75,
                color: 'var(--color-ink-soft)',
              }}
            >
              Publiez vos offres, recevez des candidatures qualifiÃ©es et gÃ©rez vos recrutements
              depuis un espace entreprise simple et fiable.
            </p>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={routes.signup}>CrÃ©er un compte entreprise</Button>
              <Button href={routes.offers} variant="outline">
                Voir les offres publiÃ©es
              </Button>
            </div>
            <p className="text-muted" style={{ marginTop: 16, fontSize: 14, fontWeight: 500 }}>
              Inscription gratuite Â· Validation sous 48 h
            </p>
          </div>

          <div
            className="card"
            aria-label="AperÃ§u des avantages"
            style={{ padding: 24, maxWidth: 520, justifySelf: 'stretch' }}
          >
            <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-primary-dark)' }}>
              Ce que vous obtenez
            </p>
            <ul
              style={{
                listStyle: 'none',
                margin: '16px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {[
                'Un badge Â« Entreprise vÃ©rifiÃ©e Â» aprÃ¨s contrÃ´le du NINEA',
                'Des offres visibles auprÃ¨s de candidats au SÃ©nÃ©gal',
                'Un suivi clair des candidatures reÃ§ues',
              ].map((item) => (
                <li key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    style={{ flex: 'none', marginTop: 2 }}
                  >
                    <circle cx="8" cy="8" r="8" fill="var(--color-primary)" />
                    <path
                      d="M4.5 8.3l2.3 2.3L11.5 6"
                      fill="none"
                      stroke="#2A2522"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{ lineHeight: 1.65 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </PageContainer>
      </section>

      {/* 3. Pourquoi JobsInc */}
      <PageContainer
        as="section"
        aria-labelledby="pourquoi-jobsinc"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <div style={{ maxWidth: 700 }}>
          <h2 id="pourquoi-jobsinc" style={{ fontSize: 32, fontWeight: 700 }}>
            Pourquoi recruter avec JobsInc
          </h2>
          <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.75 }}>
            Un espace pensÃ© pour les recruteurs : fiable pour les candidats, simple pour vos
            Ã©quipes.
          </p>
        </div>
        <ul
          className="card-grid"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}
        >
          {enterpriseBenefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </ul>
      </PageContainer>

      {/* 4. Comment Ã§a marche */}
      <PageContainer
        as="section"
        aria-labelledby="comment-ca-marche"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <h2 id="comment-ca-marche" style={{ fontSize: 32, fontWeight: 700 }}>
          Comment Ã§a marche
        </h2>
        <p className="text-muted" style={{ marginTop: 10, maxWidth: 680, lineHeight: 1.75 }}>
          Trois Ã©tapes pour publier votre premiÃ¨re offre et commencer Ã  recevoir des candidatures.
        </p>
        <ol
          style={{
            listStyle: 'none',
            margin: '24px 0 0',
            padding: 0,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 20,
          }}
        >
          {enterpriseSteps.map((step, index) => (
            <StepCard key={step.title} {...step} number={index + 1} />
          ))}
        </ol>
      </PageContainer>

      {/* 5. Ce que vous pouvez publier */}
      <PageContainer
        as="section"
        aria-labelledby="publier"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '32px 56px',
            alignItems: 'start',
          }}
        >
          <div>
            <h2 id="publier" style={{ fontSize: 32, fontWeight: 700 }}>
              Ce que vous pouvez publier
            </h2>
            <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.75, maxWidth: 560 }}>
              Un seul espace pour tous vos besoins : recrutement, stages et actions dâ€™employabilitÃ©.
            </p>
            <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {publishTypes.map((type) => (
                <Pill key={type.label}>{type.label}</Pill>
              ))}
            </div>
          </div>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {publishTypes.map((type) => (
              <li key={type.label} className="accent-bar">
                <h3 style={{ fontSize: 20, fontWeight: 700 }}>{type.label}</h3>
                <p className="text-muted" style={{ marginTop: 4, lineHeight: 1.7 }}>
                  {type.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>

      {/* 6. AperÃ§u de l'espace entreprise */}
      <PageContainer
        as="section"
        aria-labelledby="apercu-espace"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <div style={{ maxWidth: 700 }}>
          <h2 id="apercu-espace" style={{ fontSize: 32, fontWeight: 700 }}>
            Un espace entreprise clair et pratique
          </h2>
          <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.75 }}>
            Retrouvez vos offres, les candidatures reÃ§ues et leur statut en un coup dâ€™Å“il.
          </p>
        </div>

        <div
          className="card"
          style={{
            marginTop: 24,
            padding: 0,
            overflow: 'hidden',
            borderColor: 'var(--color-border-strong)',
          }}
        >
          <div
            style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--color-border)',
              background: 'var(--color-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p style={{ fontWeight: 700 }}>Tableau de bord entreprise</p>
              <p className="text-muted" style={{ fontSize: 13, marginTop: 2 }}>
                AperÃ§u de votre espace
              </p>
            </div>
            <Badge tone="soft">Entreprise vÃ©rifiÃ©e</Badge>
          </div>

          <div
            style={{
              padding: 20,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 20,
              background: 'var(--color-white)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Offres actives</h3>
                <span className="text-muted" style={{ fontSize: 13 }}>
                  3 offres
                </span>
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {previewOffers.map((offer) => (
                  <li
                    key={offer.title}
                    style={{
                      border: '1px solid var(--color-border)',
                      borderRadius: 10,
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontWeight: 600, lineHeight: 1.3 }}>{offer.title}</p>
                      <p className="text-muted" style={{ fontSize: 13, marginTop: 2 }}>
                        {offer.meta}
                      </p>
                    </div>
                    <Badge tone={offer.tone}>{offer.status}</Badge>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>Candidatures rÃ©centes</h3>
                <span className="text-muted" style={{ fontSize: 13 }}>
                  Cette semaine
                </span>
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {previewCandidates.map((candidate) => (
                  <li
                    key={candidate.name + candidate.role}
                    style={{
                      border: '1px solid var(--color-border)',
                      borderRadius: 10,
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontWeight: 600, lineHeight: 1.3 }}>{candidate.name}</p>
                      <p className="text-muted" style={{ fontSize: 13, marginTop: 2 }}>
                        {candidate.role}
                      </p>
                    </div>
                    <Badge tone={candidate.tone}>{candidate.status}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>

      {/* 7. Offres et tarifs */}
      <PageContainer
        as="section"
        aria-labelledby="tarifs"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <div style={{ maxWidth: 700 }}>
          <h2 id="tarifs" style={{ fontSize: 32, fontWeight: 700 }}>
            Un dÃ©marrage simple et gratuit
          </h2>
          <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.75 }}>
            CrÃ©ez votre compte et commencez Ã  recruter pendant la phase de lancement. Des offres
            payantes en FCFA pourront Ãªtre proposÃ©es plus tard, selon vos besoins.
          </p>
        </div>
        <div style={{ marginTop: 24 }}>
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </PageContainer>

      {/* 8. TÃ©moignages */}
      <PageContainer
        as="section"
        aria-labelledby="temoignages"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <div style={{ maxWidth: 720 }}>
          <h2 id="temoignages" style={{ fontSize: 32, fontWeight: 700 }}>
            Ils recrutent avec JobsInc
          </h2>
          <p className="text-muted" style={{ marginTop: 10, lineHeight: 1.75 }}>
            TÃ©moignages dâ€™illustration (exemples) â€” retours reprÃ©sentatifs des recruteurs que nous
            accompagnons.
          </p>
        </div>
        <ul
          className="card-grid"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}
        >
          {enterpriseTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.company} {...testimonial} />
          ))}
        </ul>
        <div style={{ marginTop: 28 }}>
          <p className="text-muted" style={{ fontSize: 14, marginBottom: 12 }}>
            Exemples dâ€™entreprises accompagnÃ©es (donnÃ©es fictives)
          </p>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
            }}
            aria-label="Exemples d'entreprises partenaires"
          >
            {enterprisePartnersExamples.map((name) => (
              <li
                key={name}
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 999,
                  padding: '10px 16px',
                  fontWeight: 600,
                  fontSize: 14,
                  background: 'var(--color-white)',
                  minHeight: 44,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>

      {/* 9. FAQ */}
      <PageContainer
        as="section"
        aria-labelledby="faq-entreprises"
        style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}
      >
        <h2 id="faq-entreprises" style={{ fontSize: 32, fontWeight: 700 }}>
          Questions frÃ©quentes
        </h2>
        <div style={{ marginTop: 24, borderBottom: '1px solid var(--color-border)' }}>
          {enterpriseFaqs.map((item) => (
            <FaqItem key={item.question} {...item} />
          ))}
        </div>
      </PageContainer>

      {/* 10. CTA final */}
      <PageContainer as="section" style={{ marginTop: 'clamp(48px, 9vw, 88px)' }}>
        <div
          style={{
            background: 'var(--color-primary-soft)',
            border: '1px solid var(--color-primary-border)',
            borderRadius: 16,
            padding: '40px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2 }}>PrÃªt Ã  recruter ?</h2>
            <p
              style={{
                marginTop: 12,
                fontSize: 18,
                lineHeight: 1.75,
                color: 'var(--color-ink-soft)',
              }}
            >
              CrÃ©ez votre compte entreprise, faites valider votre NINEA et publiez votre premiÃ¨re
              offre en toute confiance.
            </p>
          </div>
          <Button href={routes.signup}>CrÃ©er un compte entreprise</Button>
        </div>
      </PageContainer>

      <PageContainer style={{ marginTop: 24 }}>
        <p className="text-muted" style={{ fontSize: 14 }}>
          Vous cherchez un emploi ?{' '}
          <Link
            href={routes.offers}
            style={{
              color: 'var(--color-primary-dark)',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
            }}
          >
            Voir les offres publiÃ©es
          </Link>
        </p>
      </PageContainer>
    </>
  );
}






