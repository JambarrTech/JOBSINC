import { VerifiedBadge } from '@/components/ui';
import type { EnterpriseBenefit } from '@/data/enterprises';

export function BenefitCard({ title, description }: EnterpriseBenefit) {
  const showBadge = title.toLowerCase().includes('vérifiée');

  return (
    <li className="card" style={{ gap: 10 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <h3 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3 }}>{title}</h3>
        {showBadge ? <VerifiedBadge /> : null}
      </div>
      <p className="text-muted" style={{ lineHeight: 1.7 }}>
        {description}
      </p>
    </li>
  );
}
