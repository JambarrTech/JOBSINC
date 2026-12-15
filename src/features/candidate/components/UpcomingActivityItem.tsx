import { Button, Monogram } from '@/components/ui';

export interface UpcomingActivityItemData {
  day: string;
  title: string;
  host: string;
  href: string;
}

export function UpcomingActivityItem({ day, host, title, href }: UpcomingActivityItemData) {
  return (
    <li
      className="card"
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
    >
      <Monogram aria-hidden="true" style={{ borderRadius: 8 }}>
        {day}
      </Monogram>
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>{title}</h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
          {host}
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <Button href={href} variant="outline" style={{ padding: '8px 16px' }}>
          Détails
        </Button>
      </div>
    </li>
  );
}
