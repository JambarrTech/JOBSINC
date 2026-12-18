import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Button, PageContainer } from '@/components/ui';
import { ApplicationItem } from '@/features/candidate/components/ApplicationItem';
import { UpcomingActivityItem } from '@/features/candidate/components/UpcomingActivityItem';
import {
  applicationStatusLabels,
  applicationStatusTones,
  formatDate,
  initialsFor,
} from '@/lib/format';

export async function CandidateDashboardPage() {
  const user = await getSession();
  if (!user) return null;

  const [applications, registrations, profile] = await Promise.all([
    db().application.findMany({
      where: { candidateId: user.id },
      include: {
        offer: { select: { id: true, title: true, company: { select: { name: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    db().activityRegistration.findMany({
      where: { userId: user.id },
      include: {
        activity: {
          select: {
            id: true,
            title: true,
            date: true,
            location: true,
            company: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    db().user.findUnique({
      where: { id: user.id },
      select: { name: true, city: true, headline: true, bio: true, skills: true, cvUrl: true },
    }),
  ]);

  const firstName = (profile?.name ?? user.name).split(/\s+/)[0] ?? user.name;
  const hasCv = Boolean(profile?.cvUrl);
  const hasSkills = (profile?.skills?.length ?? 0) > 0;
  const hasProfileBasics = Boolean(profile?.headline && profile?.city);

  const checklist = [
    { label: 'CV ajouté', done: hasCv },
    { label: 'Compétences renseignées', done: hasSkills },
    { label: 'Profil complété (titre, ville)', done: hasProfileBasics },
  ];

  return (
    <>
      <section style={{ background: 'var(--color-primary-soft)' }}>
        <PageContainer
          style={{
            paddingTop: 'clamp(32px, 6vw, 48px)',
            paddingBottom: 'clamp(32px, 6vw, 48px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>
              Bonjour {firstName}
            </h1>
            <p style={{ marginTop: 8, fontSize: 18 }}>Voici où en sont vos candidatures.</p>
          </div>
          <Button href={routes.offers}>Voir les offres</Button>
        </PageContainer>
      </section>
      <PageContainer
        as="section"
        style={{
          marginTop: 'clamp(32px, 5vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'clamp(24px, 5vw, 48px)',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: '2 1 560px', minWidth: 0 }}>
          <h2 style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, marginTop: 0 }}>
            Mes candidatures
          </h2>
          {applications.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 16 }}>
              Vous n&apos;avez pas encore postulé.{' '}
              <a
                href={routes.offers}
                style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}
              >
                Découvrir les offres
              </a>
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '16px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {applications.map((item) => (
                <ApplicationItem
                  key={item.id}
                  offerId={item.offer.id}
                  title={item.offer.title}
                  company={item.offer.company.name}
                  initials={initialsFor(item.offer.company.name)}
                  status={applicationStatusLabels[item.status] ?? item.status}
                  tone={applicationStatusTones[item.status] ?? 'neutral'}
                />
              ))}
            </ul>
          )}

          <h2 style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, marginTop: 40 }}>
            Mes prochaines activités
          </h2>
          {registrations.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 16 }}>
              Aucune activité inscrite pour le moment.{' '}
              <a
                href={routes.employability}
                style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}
              >
                Voir les activités
              </a>
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '16px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {registrations.map((reg) => (
                <UpcomingActivityItem
                  key={reg.id}
                  day={formatDate(reg.activity.date)}
                  title={reg.activity.title}
                  host={`${reg.activity.company.name} · ${reg.activity.location}`}
                  href={routes.employability}
                />
              ))}
            </ul>
          )}

          <h2 style={{ fontSize: 'clamp(21px, 3.5vw, 26px)', fontWeight: 700, marginTop: 40 }}>
            Mes publications
          </h2>
          <p className="text-muted" style={{ marginTop: 8 }}>
            Posez une question ou présentez un projet à la communauté.
          </p>
          <Button href={routes.candidate.newPost} style={{ marginTop: 16 }}>
            Nouvelle publication
          </Button>
        </div>
        <aside
          style={{
            flex: '1 1 300px',
            maxWidth: 380,
            border: '1px solid var(--color-border)',
            borderRadius: 12,
            padding: 24,
            boxSizing: 'border-box',
          }}
        >
          <h3 style={{ fontSize: 20, fontWeight: 700 }}>Mon profil</h3>
          <p className="text-muted" style={{ marginTop: 4, fontSize: 14 }}>
            Un profil complet est plus visible des recruteurs.
          </p>
          <ul
            style={{
              listStyle: 'none',
              margin: '20px 0 0',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {checklist.map((item) => (
              <li key={item.label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <svg
                  style={{ flex: 'none' }}
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  {item.done ? (
                    <>
                      <circle cx="8" cy="8" r="8" fill="#FF6A00" />
                      <path
                        d="M4.5 8.3l2.3 2.3L11.5 6"
                        fill="none"
                        stroke="#2A2522"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </>
                  ) : (
                    <circle cx="8" cy="8" r="7" fill="none" stroke="#A8A29E" strokeWidth="1.5" />
                  )}
                </svg>
                <div>
                  <p style={{ fontWeight: 600 }}>{item.label}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button href={routes.candidate.profile} style={{ marginTop: 24, width: '100%' }}>
            Modifier mon profil
          </Button>
        </aside>
      </PageContainer>
    </>
  );
}
