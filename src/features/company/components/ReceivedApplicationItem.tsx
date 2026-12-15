import { routes } from '@/lib/routes';
import { Badge, Button, Monogram } from '@/components/ui';
import type { ReceivedApplication } from '@/data/company';

export function ReceivedApplicationItem({
  initials,
  meta,
  name,
  status,
  tone,
}: ReceivedApplication) {
  return (
    <li
      className="card"
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}
    >
      <Monogram aria-hidden="true" style={{ borderRadius: 999 }}>
        {initials}
      </Monogram>
      <div style={{ flex: '1 1 240px', minWidth: 0 }}>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>{name}</h3>
        <p className="text-muted" style={{ fontSize: 14, marginTop: 2 }}>
          {meta}
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <Badge tone={tone}>{status}</Badge>
        <Button
          href={routes.company.applicantProfile}
          variant="outline"
          style={{ padding: '8px 16px' }}
        >
          Voir le profil
        </Button>
      </div>
    </li>
  );
}
