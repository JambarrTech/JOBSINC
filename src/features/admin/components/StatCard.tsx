import Link from 'next/link';
import type { Stat } from '@/data/admin-dashboard';

export function StatCard({ hint, href, label, value }: Stat) {
  return (
    <Link href={href} className="card" style={{ gap: 4, color: 'var(--color-ink)' }}>
      <p className="text-muted" style={{ fontSize: 14 }}>
        {label}
      </p>
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 36,
          lineHeight: 1.1,
        }}
      >
        {value}
      </p>
      <p className="text-muted" style={{ fontSize: 13 }}>
        {hint}
      </p>
    </Link>
  );
}
