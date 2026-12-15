import { Badge, Button, Monogram, Pill } from '@/components/ui';
import type { OfferListing } from '@/data/admin-listings';

export function OfferListingRow({
  applications,
  company,
  date,
  initial,
  primary,
  secondary,
  status,
  title,
  tone,
  type,
}: OfferListing) {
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
              {company}
            </p>
          </div>
        </div>
      </td>
      <td>
        <Pill>{type}</Pill>
      </td>
      <td>{date}</td>
      <td>{applications}</td>
      <td>
        <Badge tone={tone}>{status}</Badge>
      </td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={primary.href} size="sm">
            {primary.label}
          </Button>
          <Button href={secondary.href} variant="outline" size="sm">
            {secondary.label}
          </Button>
        </div>
      </td>
    </tr>
  );
}
