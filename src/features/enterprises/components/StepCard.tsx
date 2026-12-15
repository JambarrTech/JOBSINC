import { Monogram } from '@/components/ui';
import type { EnterpriseStep } from '@/data/enterprises';

export function StepCard({ title, description, number }: EnterpriseStep & { number: number }) {
  return (
    <li className="card" style={{ gap: 12 }}>
      <Monogram
        style={{ width: 40, height: 40, borderRadius: 999, fontSize: 18 }}
        aria-hidden="true"
      >
        {number}
      </Monogram>
      <h3 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3 }}>{title}</h3>
      <p className="text-muted" style={{ lineHeight: 1.7 }}>
        {description}
      </p>
    </li>
  );
}
