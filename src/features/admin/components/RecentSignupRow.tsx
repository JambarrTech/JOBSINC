import { Badge, Monogram, Pill } from '@/components/ui';
import type { RecentSignup } from '@/data/admin-dashboard';

const KIND = {
  company: { label: 'Entreprise', radius: 8, tone: 'soft', status: 'En attente' },
  candidate: { label: 'Candidat', radius: 999, tone: 'solid', status: 'Actif' },
} as const;

/** Ligne du tableau « dernières inscriptions » (entreprise ou candidat). */
export function RecentSignupRow({ kind, initials, name, city, date }: RecentSignup) {
  const k = KIND[kind];
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Monogram
            as="span"
            aria-hidden="true"
            style={{ width: 40, height: 40, fontSize: 15, borderRadius: k.radius }}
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
        <Pill>{k.label}</Pill>
      </td>
      <td>{date}</td>
      <td>
        <Badge tone={k.tone}>{k.status}</Badge>
      </td>
    </tr>
  );
}
