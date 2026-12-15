import { Pill } from '@/components/ui';

export interface PostCardData {
  kind: 'candidate' | 'company';
  initials: string;
  title: string;
  meta: string;
  replies: string;
}

const AUTHOR = {
  candidate: {
    label: 'Candidat',
    avatar: { borderRadius: 999, background: 'var(--color-hover)', color: 'var(--color-ink)' },
  },
  company: {
    label: 'Entreprise',
    avatar: {
      borderRadius: 10,
      background: 'var(--color-primary-soft)',
      color: 'var(--color-primary-ink)',
    },
  },
} as const;

export function PostCard({ kind, initials, title, meta, replies }: PostCardData) {
  const author = AUTHOR[kind];
  return (
    <li
      className="card"
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 16 }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          ...author.avatar,
          display: 'grid',
          placeItems: 'center',
          flex: 'none',
          fontWeight: 700,
        }}
        aria-hidden="true"
      >
        {initials}
      </div>
      <div style={{ flex: '1 1 260px', minWidth: 0 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>{title}</h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 4 }}>
          {meta}
        </p>
      </div>
      <div style={{ flex: 'none', textAlign: 'right' }}>
        <Pill>{author.label}</Pill>
        {replies ? (
          <p className="text-muted" style={{ fontSize: 14, marginTop: 8 }}>
            {replies}
          </p>
        ) : null}
      </div>
    </li>
  );
}
