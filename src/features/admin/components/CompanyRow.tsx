import { routes } from '@/lib/routes';
import { Badge, Button, Monogram } from '@/components/ui';
import type { CompanyAccount } from '@/data/admin-companies';

export function CompanyRow({
  actionLabel,
  city,
  date,
  initials,
  name,
  status,
  tone,
}: CompanyAccount) {
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Monogram
            as="span"
            aria-hidden="true"
            style={{ width: 40, height: 40, fontSize: 15, borderRadius: 8 }}
          >
            {initials}
          </Monogram>
          <div>
            <p style={{ fontWeight: 600 }}>{name}</p>
            <p className="text-muted" style={{ fontSize: 13 }}>
              {city}
            </p>
          </div>
        </div>
      </td>
      <td>[NINEA]</td>
      <td>[RCCM]</td>
      <td>{date}</td>
      <td>
        <Badge tone={tone}>{status}</Badge>
      </td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={routes.admin.companyReview} size="sm">
            {actionLabel}
          </Button>
        </div>
      </td>
    </tr>
  );
}
