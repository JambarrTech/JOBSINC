import { routes } from '@/lib/routes';
import { Button, Monogram, Pill } from '@/components/ui';
import type { AdminAccount } from '@/data/admin-settings';

export function AdminAccountRow({ initials, lastLogin, name, role }: AdminAccount) {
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
            <p className="text-muted" style={{ fontSize: 13 }} />
          </div>
        </div>
      </td>
      <td>
        <Pill>{role}</Pill>
      </td>
      <td>{lastLogin}</td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={routes.admin.settings} size="sm">
            Modifier
          </Button>
        </div>
      </td>
    </tr>
  );
}
