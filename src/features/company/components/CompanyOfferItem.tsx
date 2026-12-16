import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Badge, Button, Monogram } from '@/components/ui';
import type { BadgeTone } from '@/components/ui';

export interface CompanyOfferItemData {
  id: string;
  title: string;
  initial: string;
  meta: string;
  applicantsLabel: string;
  statusLabel: string;
  tone: BadgeTone;
}

export function CompanyOfferItem({
  id,
  applicantsLabel,
  initial,
  meta,
  title,
  statusLabel,
  tone,
}: CompanyOfferItemData) {
  return (
    <li
      className="card"
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
    >
      <Monogram aria-hidden="true" style={{ borderRadius: 8 }}>
        {initial}
      </Monogram>
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
          <Link href={routes.offerDetail(id)}>{title}</Link>
        </h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
          {meta}
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <Badge tone={tone}>{statusLabel}</Badge>
        <Badge tone="soft">{applicantsLabel}</Badge>
        <Button
          href={routes.company.applications}
          variant="outline"
          style={{ padding: '8px 16px' }}
        >
          GÃ©rer
        </Button>
      </div>
    </li>
  );
}
