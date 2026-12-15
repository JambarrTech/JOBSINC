import { routes } from '@/lib/routes';
import { Badge, Button, Monogram, Pill } from '@/components/ui';
import type { ActivityListing } from '@/data/admin-listings';

export function ActivityListingRow({
  date,
  host,
  initial,
  registrations,
  status,
  title,
  tone,
  type,
}: ActivityListing) {
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Monogram
            as="span"
            aria-hidden="true"
            style={{ width: 40, height: 40, fontSize: 15, borderRadius: 8 }}
          >
            {initial}
          </Monogram>
          <div>
            <p style={{ fontWeight: 600 }}>{title}</p>
            <p className="text-muted" style={{ fontSize: 13 }}>
              {host}
            </p>
          </div>
        </div>
      </td>
      <td>
        <Pill>{type}</Pill>
      </td>
      <td>{date}</td>
      <td>{registrations}</td>
      <td>
        <Badge tone={tone}>{status}</Badge>
      </td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={routes.employability} size="sm">
            Examiner
          </Button>
          <Button href={routes.admin.listings} variant="outline" size="sm">
            Retirer
          </Button>
        </div>
      </td>
    </tr>
  );
}
