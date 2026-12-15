import { routes } from '@/lib/routes';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { Button, Chip } from '@/components/ui';
import { HackathonCard } from '@/features/community/components/HackathonCard';
import { PostCard } from '@/features/community/components/PostCard';
import { initialsFor, postCategoryLabels, relativeTime, formatDateLong } from '@/lib/format';

const CATEGORIES = ['FORUM', 'PROJECT', 'QUESTION', 'HACKATHON'] as const;
type Category = (typeof CATEGORIES)[number];

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
}

export async function CommunityPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] }>;
}) {
  const params = (await searchParams) ?? {};
  const catParam = first(params.category).toUpperCase();
  const category = CATEGORIES.includes(catParam as Category) ? (catParam as Category) : '';

  const [posts, hackathons, session] = await Promise.all([
    db().post.findMany({
      where: { status: 'PUBLISHED', ...(category ? { category } : {}) },
      include: { author: { select: { name: true, role: true } } },
      orderBy: { createdAt: 'desc' },
      take: 30,
    }),
    db().activity.findMany({
      where: { status: 'PUBLISHED', type: 'HACKATHON', date: { gte: new Date() } },
      include: { company: { select: { name: true } } },
      orderBy: { date: 'asc' },
      take: 5,
    }),
    getSession(),
  ]);

  const newPostHref =
    session?.role === 'COMPANY'
      ? routes.company.newPost
      : session?.role === 'CANDIDATE'
        ? routes.candidate.newPost
        : routes.login;

  return (
    <>
      <section style={{ background: 'var(--color-primary-soft)' }}>
        <div
          className="container"
          style={{
            paddingTop: 'clamp(32px, 6vw, 56px)',
            paddingBottom: 'clamp(32px, 6vw, 56px)',
          }}
        >
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>Communauté</h1>
          <p style={{ maxWidth: 620, marginTop: 16, fontSize: 'clamp(15px, 2.5vw, 18px)' }}>
            Forums, projets et hackathons. Candidats et entreprises échangent dans un cadre
            pédagogique et professionnel.
          </p>
        </div>
      </section>
      <section
        className="container"
        style={{
          marginTop: 'clamp(32px, 5vw, 48px)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'clamp(24px, 5vw, 48px)',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ flex: '2 1 520px', minWidth: 0 }}>
          <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700 }}>
            Discussions récentes
          </h2>
          <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Chip
              href={routes.community}
              style={
                !category
                  ? { background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }
                  : undefined
              }
            >
              Tout
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip
                key={c}
                href={{ pathname: routes.community, query: { category: c } }}
                style={
                  category === c
                    ? {
                        background: 'var(--color-primary-soft)',
                        borderColor: 'var(--color-primary)',
                      }
                    : undefined
                }
              >
                {postCategoryLabels[c] ?? c}
              </Chip>
            ))}
          </div>

          {posts.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 24 }}>
              Aucune publication pour le moment.
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '20px 0 0',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  kind={post.author.role === 'COMPANY' ? 'company' : 'candidate'}
                  initials={initialsFor(post.author.name)}
                  title={post.title}
                  meta={`${post.author.name} · ${postCategoryLabels[post.category] ?? post.category} · ${relativeTime(post.createdAt)}`}
                  replies=""
                />
              ))}
            </ul>
          )}
        </div>
        <aside style={{ flex: '1 1 320px', minWidth: 0 }}>
          <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 700 }}>
            Hackathons à venir
          </h2>
          {hackathons.length === 0 ? (
            <p className="text-muted" style={{ marginTop: 16 }}>
              Aucun hackathon à venir.
            </p>
          ) : (
            hackathons.map((h) => (
              <HackathonCard
                key={h.id}
                title={h.title}
                details={`${formatDateLong(h.date)} · ${h.location} · ${h.company.name}`}
              />
            ))
          )}
          <div
            style={{
              marginTop: 32,
              background: 'var(--color-primary-soft)',
              borderRadius: 16,
              padding: 'clamp(16px, 4vw, 24px)',
            }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 700 }}>Une question, un projet à montrer ?</h3>
            <p style={{ marginTop: 8 }}>
              Publiez dans la communauté. Un compte est nécessaire.
            </p>
            <Button href={newPostHref} style={{ marginTop: 16 }}>
              Nouvelle publication
            </Button>
          </div>
        </aside>
      </section>
    </>
  );
}
