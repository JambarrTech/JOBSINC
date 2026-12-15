import type { Highlight } from '@/data/home';

export function HighlightItem({ description, title }: Highlight) {
  return (
    <div className="accent-bar">
      <h3 style={{ fontSize: 22, fontWeight: 700 }}>{title}</h3>
      <p style={{ marginTop: 4, color: 'var(--color-muted)' }}>{description}</p>
    </div>
  );
}
