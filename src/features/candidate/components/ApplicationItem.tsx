import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Badge, Button, Monogram } from '@/components/ui';
import type { BadgeTone } from '@/components/ui';

export interface ApplicationItemData {
  offerId: string;
  title: string;
  company: string;
  initials: string;
  status: string;
  tone: BadgeTone;
}

export function ApplicationItem({
  offerId,
  company,
  initials,
  status,
  title,
  tone,
}: ApplicationItemData) {
  const href = routes.offerDetail(offerId);
  return (
    <li
      className="card"
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
    >
      <Monogram aria-hidden="true" style={{ borderRadius: 8 }}>
        {initials}
      </Monogram>
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
          <Link href={href}>{title}</Link>
        </h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
          {company}
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <Badge tone={tone}>{status}</Badge>
        <Button href={href} variant="outline" style={{ padding: '8px 16px' }}>
          Voir l&apos;offre
        </Button>
      </div>
    </li>
  );
}
