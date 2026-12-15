import { Badge, Button, Monogram, Pill } from '@/components/ui';
import type { CandidateAccount } from '@/data/admin-users';

export function CandidateRow({
  applications,
  city,
  initials,
  joinedAt,
  name,
  primary,
  secondary,
  status,
  tone,
}: CandidateAccount) {
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Monogram
            as="span"
            aria-hidden="true"
            style={{ width: 40, height: 40, fontSize: 15, borderRadius: 999 }}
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
      <td>
        <Pill>Candidat</Pill>
      </td>
      <td>{joinedAt}</td>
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
