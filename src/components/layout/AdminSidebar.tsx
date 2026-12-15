'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Badge } from '@/components/ui';
import { adminNav, isActivePath, type AdminCounts } from '@/lib/navigation';
import { routes } from '@/lib/routes';

/** Menu latéral de l'administration ; l'entrée active suit l'URL. */
export function AdminSidebar({ counts = {} }: { counts?: AdminCounts }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setLoading(false);
      router.replace(routes.admin.login);
      router.refresh();
    }
  }

  return (
    <aside className="admin-sidebar">
      <Link href={routes.admin.dashboard} className="admin-brand">
        <span className="admin-brand__mark">J</span>
        JobsInc
      </Link>
      <p className="text-muted admin-sidebar__label">Administration</p>
      {adminNav.map((item) => {
        const current = isActivePath(pathname, item.href, item.exact);
        const count = item.countKey ? counts[item.countKey] : undefined;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="side-link"
            aria-current={current ? 'page' : undefined}
          >
            {item.label}
            {count !== undefined && count > 0 && <Badge tone="solid">{count}</Badge>}
          </Link>
        );
      })}
      <Link href={routes.home} className="side-link text-muted admin-sidebar__spacer">
        Voir le site public
      </Link>
      <button
        type="button"
        className="side-link text-muted"
        onClick={logout}
        disabled={loading}
        style={{
          background: 'none',
          border: 0,
          cursor: loading ? 'progress' : 'pointer',
          textAlign: 'left',
          font: 'inherit',
          width: '100%',
        }}
      >
        {loading ? 'Déconnexion…' : 'Se déconnecter'}
      </button>
    </aside>
  );
}
