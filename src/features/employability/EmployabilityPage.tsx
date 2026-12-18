import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Button, Chip, PageContainer } from '@/components/ui';
import { ActivityCard } from '@/features/employability/components/ActivityCard';
import { activityTypeLabels } from '@/lib/format';

const TYPE_OPTIONS = ['ATELIER', 'FORMATION', 'JOB_DATING', 'HACKATHON'] as const;
type ActivityType = (typeof TYPE_OPTIONS)[number];

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

function dayMonth(date: Date) {
  const d = new Date(date);
  const day = String(d.getDate());
  const month = d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', '');
  return { day, month };
}

export async function EmployabilityPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string | string[] }>;
}) {
  const params = (await searchParams) ?? {};
  const typeParam = first(params.type).toUpperCase();
  const type = TYPE_OPTIONS.includes(typeParam as ActivityType) ? (typeParam as ActivityType) : '';

  const [activities, session] = await Promise.all([
    db().activity.findMany({
      where: { status: 'PUBLISHED', ...(type ? { type } : {}) },
      include: {
        company: { select: { name: true } },
        _count: { select: { registrations: true } },
      },
      orderBy: { date: 'asc' },
      take: 50,
    }),
    getSession(),
  ]);

  const registeredIds = new Set<string>();
  if (session?.role === 'CANDIDATE' && activities.length > 0) {
    const regs = await db().activityRegistration.findMany({
      where: { userId: session.id, activityId: { in: activities.map((a) => a.id) } },
      select: { activityId: true },
    });
    for (const r of regs) registeredIds.add(r.activityId);
  }

  return (
    <>
      <section style={{ background: 'var(--color-primary-soft)' }}>
        <PageContainer
          as="div"
          style={{ paddingTop: 'clamp(28px, 5vw, 56px)', paddingBottom: 'clamp(28px, 5vw, 56px)' }}
        >
          <p
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--color-primary-dark)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Développez vos compétences
          </p>
          <h1
            style={{
              fontSize: 'clamp(32px, 6vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginTop: 10,
            }}
          >
            Employabilité
          </h1>
          <p
            style={{
              maxWidth: 640,
              marginTop: 16,
              fontSize: 'clamp(16px, 2.5vw, 18px)',
              lineHeight: 1.7,
              color: 'var(--color-ink-soft)',
            }}
          >
            Ateliers, formations et job datings publiés par les entreprises pour préparer votre
            entrée dans le monde du travail.
          </p>
        </PageContainer>
      </section>

      <PageContainer
        as="section"
        style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}
        aria-labelledby="activities-heading"
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px 24px',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h2
              id="activities-heading"
              style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700 }}
            >
              Prochaines activités
            </h2>
            <p className="text-muted" style={{ marginTop: 6, fontSize: 15 }}>
              {activities.length} activité{activities.length > 1 ? 's' : ''}
              {type ? ` · ${activityTypeLabels[type]}` : ''}
            </p>
          </div>
        </div>

        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}
          role="group"
          aria-label="Filtrer par type d'activité"
        >
          <Chip
            href={routes.employability}
            aria-current={!type ? 'true' : undefined}
            style={
              !type
                ? { background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }
                : undefined
            }
          >
            Tout
          </Chip>
          {TYPE_OPTIONS.map((t) => (
            <Chip
              key={t}
              href={{ pathname: routes.employability, query: { type: t } }}
              aria-current={type === t ? 'true' : undefined}
              style={
                type === t
                  ? { background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }
                  : undefined
              }
            >
              {activityTypeLabels[t]}
            </Chip>
          ))}
        </div>

        {activities.length === 0 ? (
          <div
            className="card"
            style={{
              marginTop: 24,
              padding: 'clamp(24px, 4vw, 40px)',
              textAlign: 'center',
              color: 'var(--color-muted)',
            }}
          >
            <p style={{ fontSize: 17, fontWeight: 600, color: 'var(--color-ink)' }}>
              Aucune activité publiée pour le moment.
            </p>
            <p style={{ marginTop: 8, fontSize: 15, lineHeight: 1.7 }}>
              {type
                ? 'Essayez un autre filtre ou revenez plus tard pour découvrir de nouvelles opportunités.'
                : 'Revenez bientôt pour découvrir les prochains ateliers, formations et job datings.'}
            </p>
            {type && (
              <div style={{ marginTop: 16 }}>
                <Button
                  href={routes.employability}
                  variant="outline"
                  style={{ padding: '8px 16px' }}
                >
                  Voir toutes les activités
                </Button>
              </div>
            )}
          </div>
        ) : (
          <ul className="card-grid">
            {activities.map((item) => {
              const { day, month } = dayMonth(item.date);
              return (
                <ActivityCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  type={item.type}
                  date={item.date}
                  day={day}
                  month={month}
                  host={item.company.name}
                  location={item.location}
                  isLoggedIn={Boolean(session)}
                  isCandidate={session?.role === 'CANDIDATE'}
                  alreadyRegistered={registeredIds.has(item.id)}
                />
              );
            })}
          </ul>
        )}
      </PageContainer>

      <PageContainer
        as="section"
        style={{ marginTop: 'clamp(40px, 6vw, 80px)' }}
      >
        <div
          style={{
            background: 'var(--color-primary-soft)',
            borderRadius: 16,
            padding: 'clamp(20px, 4vw, 40px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px 32px',
          }}
        >
          <div style={{ flex: '1 1 280px', minWidth: 0, maxWidth: 620 }}>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700, lineHeight: 1.2 }}>
              Vous organisez une activité ?
            </h2>
            <p
              style={{
                marginTop: 10,
                fontSize: 'clamp(15px, 2.4vw, 18px)',
                lineHeight: 1.7,
                color: 'var(--color-ink-soft)',
              }}
            >
              Publiez-la depuis votre espace entreprise. Les candidats s&apos;y inscrivent en un
              clic.
            </p>
          </div>
          <div style={{ flex: '0 0 auto' }}>
            <Button href={routes.company.publishActivity}>Publier une activité</Button>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
