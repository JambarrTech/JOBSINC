import { routes } from '@/lib/routes';
import { Badge, Button, Monogram, Pill } from '@/components/ui';
import type { CompanyUserAccount } from '@/data/admin-users';

export function CompanyAccountRow({ city, initials, joinedAt, name, offers }: CompanyUserAccount) {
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
      <td>
        <Pill>Entreprise</Pill>
      </td>
      <td>{joinedAt}</td>
      <td>{offers}</td>
      <td>
        <Badge tone="solid">Actif</Badge>
      </td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={routes.admin.companyReview} size="sm">
            Voir
          </Button>
          <Button href={routes.admin.users} variant="outline" size="sm">
            Suspendre
          </Button>
        </div>
      </td>
    </tr>
  );
}
