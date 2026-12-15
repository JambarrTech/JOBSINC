import { Monogram } from '@/components/ui';
import type { Testimonial } from '@/data/enterprises';

export function TestimonialCard({ quote, author, role, company, initials }: Testimonial) {
  return (
    <li className="card" style={{ gap: 16 }}>
      <p style={{ lineHeight: 1.75, fontSize: 16 }}>« {quote} »</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
        <Monogram
          aria-hidden="true"
          style={{ borderRadius: 999, width: 44, height: 44, fontSize: 16 }}
        >
          {initials}
        </Monogram>
        <div>
          <p style={{ fontWeight: 700 }}>{author}</p>
          <p className="text-muted" style={{ fontSize: 14 }}>
            {role} · {company}
          </p>
        </div>
      </div>
    </li>
  );
}
