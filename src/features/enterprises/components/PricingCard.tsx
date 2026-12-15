import { Badge, Button } from '@/components/ui';
import type { PricingPlan } from '@/data/enterprises';

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  ctaLabel,
  ctaHref,
  highlighted,
  badge,
}: PricingPlan) {
  return (
    <div
      className="card"
      style={{
        maxWidth: 560,
        borderColor: highlighted ? 'var(--color-primary)' : undefined,
        boxShadow: highlighted ? '0 8px 24px rgba(42, 37, 34, 0.08)' : undefined,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-primary-dark)' }}>{name}</p>
        {badge ? <Badge tone="soft">{badge}</Badge> : null}
      </div>
      <div
        style={{ marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 40,
            fontWeight: 800,
            lineHeight: 1,
          }}
        >
          {price}
        </p>
        <p className="text-muted">{period}</p>
      </div>
      <p style={{ marginTop: 12, color: 'var(--color-muted)', lineHeight: 1.7 }}>{description}</p>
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
        {features.map((feature) => (
          <li key={feature} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              aria-hidden="true"
              style={{ flex: 'none', marginTop: 2 }}
            >
              <circle cx="8" cy="8" r="8" fill="var(--color-primary-soft)" />
              <path
                d="M4.5 8.3l2.3 2.3L11.5 6"
                fill="none"
                stroke="var(--color-primary-dark)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 24 }}>
        <Button href={ctaHref} style={{ width: '100%' }}>
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
