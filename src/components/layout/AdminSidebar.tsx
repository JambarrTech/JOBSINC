'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui';
import { adminNav, isActivePath, type AdminCounts } from '@/lib/navigation';
import { routes } from '@/lib/routes';

/** Menu latéral de l'administration ; l'entrée active suit l'URL. */
export function AdminSidebar({ counts = {} }: { counts?: AdminCounts }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState({ top: 0, height: 0, ready: false });

  const activeIndex = adminNav.findIndex((item) => isActivePath(pathname, item.href, item.exact));

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || activeIndex < 0) return;
    const update = () => {
      const link = nav.querySelectorAll<HTMLElement>('.side-link')[activeIndex];
      if (!link) return;
      setIndicator({ top: link.offsetTop, height: link.offsetHeight, ready: true });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeIndex]);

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
      <Link
        href={routes.admin.dashboard}
        className="admin-brand"
        aria-label="JobsInc administration"
      >
        <Image
          src="/logo.png"
          alt="JobsInc"
          width={132}
          height={46}
          className="admin-brand__logo"
          priority
        />
      </Link>
      <p className="text-muted admin-sidebar__label">Administration</p>
      <div ref={navRef} className="admin-sidebar__nav">
        <span
          className="admin-sidebar__indicator"
          aria-hidden="true"
          style={{
            transform: `translateY(${indicator.top}px)`,
            height: indicator.height,
            opacity: indicator.ready ? 1 : 0,
          }}
        />
        {adminNav.map((item, index) => {
          const current = isActivePath(pathname, item.href, item.exact);
          const count = item.countKey ? counts[item.countKey] : undefined;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="side-link"
              aria-current={current ? 'page' : undefined}
              data-current={current ? index : undefined}
            >
              {item.label}
              {count !== undefined && count > 0 && <Badge tone="solid">{count}</Badge>}
            </Link>
          );
        })}
      </div>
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
        {loading ? 'Déconnexion...' : 'Se déconnecter'}
      </button>
    </aside>
  );
}
