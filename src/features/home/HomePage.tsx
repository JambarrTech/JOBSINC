import Link from 'next/link';
import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { Button, Chip, Reveal, StatCard } from '@/components/ui';
import { FaqItem } from '@/features/home/components/FaqItem';
import { HighlightItem } from '@/features/home/components/HighlightItem';
import { OfferCard } from '@/features/offers/components/OfferCard';
import { StepItem } from '@/features/home/components/StepItem';
import { candidateSteps, companySteps, faqs, highlights, partners } from '@/data/home';
import { initialsFor, offerTypeLabels, relativeTime } from '@/lib/format';

export async function HomePage() {
  const [offers, offersCount, companiesCount, candidatesCount, applicationsCount] =
    await Promise.all([
      db().offer.findMany({
        where: { status: 'PUBLISHED' },
        include: { company: { select: { name: true, status: true } } },
        orderBy: { createdAt: 'desc' },
        take: 6,
      }),
      db().offer.count({ where: { status: 'PUBLISHED' } }),
      db().company.count({ where: { status: 'VERIFIED' } }),
      db().user.count({ where: { role: 'CANDIDATE', status: 'ACTIVE' } }),
      db().application.count(),
    ]);

  const stats = [
    {
      value: String(offersCount),
      label: 'Offres publiées',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
        </svg>
      ),
    },
    {
      value: String(companiesCount),
      label: 'Entreprises vérifiées',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18" />
          <path d="M7 21V7l5-3 5 3v14" />
          <path d="M9 10h.01M12 10h.01M15 10h.01M9 14h.01M12 14h.01M15 14h.01" />
        </svg>
      ),
    },
    {
      value: String(candidatesCount),
      label: 'Candidats inscrits',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      value: String(applicationsCount),
      label: 'Candidatures envoyées',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2 11 13" />
          <path d="M22 2 15 22 11 13 2 9z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <section style={{ background: 'var(--color-primary)' }}>
        <div
          className="container"
          style={{
            paddingTop: 'clamp(48px, 9vw, 80px)',
            paddingBottom: 'clamp(56px, 10vw, 112px)',
          }}
        >
          <Reveal>
            <h1
              style={{
                maxWidth: 760,
                fontSize: 'clamp(36px,6vw,60px)',
                fontWeight: 800,
                lineHeight: 1.05,
              }}
            >
              Des offres vérifiées, du stage au CDI.
            </h1>
            <p style={{ maxWidth: 560, marginTop: 20, fontSize: 'clamp(15px, 2.5vw, 18px)' }}>
              Chaque entreprise s&apos;inscrit avec son NINEA. Vous postulez en quelques minutes,
              sans intermédiaire.
            </p>
          </Reveal>
        </div>
      </section>
      <div className="container" style={{ position: 'relative', marginTop: -36 }}>
        <form
          action={routes.offers}
          method="get"
          style={{
            background: 'var(--color-white)',
            borderRadius: 16,
            padding: 12,
            boxShadow: '0 12px 32px rgba(42,37,34,.14)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <input
            className="input"
            style={{ flex: '2 1 260px' }}
            placeholder="Métier, compétence ou entreprise"
            aria-label="Métier, compétence ou entreprise"
            name="q"
          />
          <input
            className="input input-search-animated"
            placeholder="Ville"
            aria-label="Ville"
            name="city"
          />
          <Button type="submit" style={{ padding: '0 28px' }}>
            Rechercher
          </Button>
        </form>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          <Chip href={{ pathname: routes.offers, query: { type: 'EMPLOI' } }}>Emploi</Chip>
          <Chip href={{ pathname: routes.offers, query: { type: 'STAGE' } }}>Stage</Chip>
          <Chip href={{ pathname: routes.offers, query: { type: 'ALTERNANCE' } }}>Alternance</Chip>
          <Chip href={{ pathname: routes.offers, query: { type: 'FREELANCE' } }}>Freelance</Chip>
        </div>
      </div>
      <section className="container" style={{ marginTop: 'clamp(48px, 8vw, 80px)' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700 }}>Dernières offres</h2>
          <Link
            href={routes.offers}
            style={{
              fontWeight: 600,
              color: 'var(--color-primary-dark)',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
            }}
          >
            Voir toutes les offres
          </Link>
        </div>
        {offers.length === 0 ? (
          <p className="text-muted" style={{ marginTop: 24 }}>
            Aucune offre publiée pour le moment. Revenez bientôt.
          </p>
        ) : (
          <ul className="offers-scroll" aria-label="Dernières offres">
            {offers.map((item, index) => (
              <OfferCard
                key={item.id}
                id={item.id}
                title={item.title}
                type={item.type}
                typeLabel={offerTypeLabels[item.type] ?? item.type}
                city={item.city}
                company={item.company.name}
                initials={initialsFor(item.company.name)}
                postedAgo={relativeTime(item.createdAt)}
                verified={item.company.status === 'VERIFIED'}
                createdAt={item.createdAt}
                isClosed={item.status === 'CLOSED'}
                delay={Math.min(index, 6) * 50}
              />
            ))}
          </ul>
        )}
      </section>
      <section
        className="container"
        style={{
          marginTop: 'clamp(56px, 9vw, 96px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%, 300px),1fr))',
          gap: '40px 64px',
        }}
      >
        <div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, lineHeight: 1.2 }}>
            Se former et se faire connaître
          </h2>
          <p
            style={{
              marginTop: 16,
              fontSize: 'clamp(15px, 2.5vw, 18px)',
              color: 'var(--color-muted)',
            }}
          >
            Entreprises et candidats publient des ateliers, des concours et des discussions.
            Apprenez auprès de professionnels et montrez ce que vous savez faire.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {highlights.map((item) => (
            <HighlightItem key={item.title} {...item} />
          ))}
        </div>
      </section>
      <section className="container" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700 }}>Comment ça marche</h2>
        <div
          style={{
            marginTop: 24,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%, 300px),1fr))',
            gap: '40px 64px',
          }}
        >
          <div>
            <h3 style={{ fontSize: 22, fontWeight: 700 }}>Pour les candidats</h3>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {candidateSteps.map((item, index) => (
                <StepItem key={item.text} {...item} number={index + 1} />
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: 22, fontWeight: 700 }}>Pour les entreprises</h3>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {companySteps.map((item, index) => (
                <StepItem key={item.text} {...item} number={index + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="container" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700 }}>
          Questions fréquentes
        </h2>
        <div style={{ marginTop: 24, borderBottom: '1px solid var(--color-border)' }}>
          {faqs.map((item) => (
            <FaqItem key={item.question} {...item} />
          ))}
        </div>
      </section>
      <section className="container" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <div
          style={{
            background: 'var(--color-primary-soft)',
            borderRadius: 16,
            padding: 'clamp(24px, 5vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700 }}>Vous recrutez ?</h2>
            <p style={{ marginTop: 12, fontSize: 'clamp(15px, 2.5vw, 18px)' }}>
              Inscrivez votre entreprise avec son NINEA. Une fois le dossier vérifié, vous publiez
              offres, stages et activités.
            </p>
          </div>
          <Button href={routes.signup}>Créer le compte entreprise</Button>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="chiffres-title">
        <div className="section-block__heading">
          <h2 id="chiffres-title" className="section-block__title">JobsInc en chiffres</h2>
          <p className="section-block__subtitle">
            Une plateforme qui grandit avec la communauté emploi au Sénégal.
          </p>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} icon={stat.icon} />
          ))}
        </div>
      </section>

      <section className="container" style={{ marginTop: 'clamp(56px, 9vw, 96px)' }}>
        <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700 }}>
          Ils nous font confiance
        </h2>
        <p
          style={{
            marginTop: 12,
            fontSize: 'clamp(15px, 2.5vw, 18px)',
            color: 'var(--color-muted)',
          }}
        >
          Des entreprises et structures qui accompagnent l&apos;emploi des talents au Sénégal.
        </p>
        <div className="partners-marquee" aria-label="Partenaires">
          <div className="partners-track">
            {[...partners, ...partners].map((partner, index) => (
              <article
                key={`${partner.name}-${index}`}
                className="partner-card"
                aria-hidden={index >= partners.length}
              >
                <span className="partner-card__mark" aria-hidden="true">
                  {initialsFor(partner.name)}
                </span>
                <div>
                  <p className="partner-card__name">{partner.name}</p>
                  <p className="partner-card__sector">{partner.sector}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
