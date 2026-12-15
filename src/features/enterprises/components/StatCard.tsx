import type { EnterpriseStat } from '@/data/enterprises';

export function StatCard({ value, label, note }: EnterpriseStat) {
  return (
    <li className="card" style={{ gap: 6 }}>
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1,
          color: 'var(--color-primary-dark)',
        }}
      >
        {value}
      </p>
      <p style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{label}</p>
      <p className="text-muted" style={{ fontSize: 14 }}>
        {note}
      </p>
    </li>
  );
}
