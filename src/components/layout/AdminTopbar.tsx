import { Avatar } from '@/components/ui';
import type { SessionUser } from '@/lib/auth/types';

/** Barre supérieure de l'administration : recherche globale + utilisateur connecté. */
export function AdminTopbar({ user }: { user: SessionUser }) {
  return (
    <div className="admin-topbar">
      <input
        className="input admin-topbar__search"
        placeholder="Rechercher un utilisateur, une entreprise, une offre"
        aria-label="Rechercher"
      />
      <div className="admin-topbar__user">
        <span className="text-muted" style={{ fontSize: 14 }}>
          {user.name}
        </span>
        <Avatar initials={user.initials} />
      </div>
    </div>
  );
}
