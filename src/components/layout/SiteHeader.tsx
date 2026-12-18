'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Avatar, Button, PageContainer } from '@/components/ui';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { candidateNav, companyNav, isActivePath, visitorNav } from '@/lib/navigation';
import { routes } from '@/lib/routes';
import { homeForUser, type SessionUser } from '@/lib/auth/types';
import { roleLabels } from '@/lib/format';
import { Brand } from './Brand';

export type HeaderVariant = 'visitor' | 'candidate' | 'company';

const NAV = { visitor: visitorNav, candidate: candidateNav, company: companyNav } as const;

/** En-tête collant : navigation + actions selon le profil (visiteur, candidat, entreprise). */
export function SiteHeader({
  variant,
  user,
}: {
  variant: HeaderVariant;
  user?: SessionUser | null;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [canStick, setCanStick] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const menuOpen = openPath === pathname;

  // S'assurer que les rôles admin ne s'affichent pas dans l'en-tête public
  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPath(null);
    };
    const closeOnOutside = (event: MouseEvent | TouchEvent) => {
      const root = rootRef.current;
      if (root && !root.contains(event.target as Node)) setOpenPath(null);
    };

    window.addEventListener('keydown', closeOnEscape);
    document.addEventListener('mousedown', closeOnOutside);
    document.addEventListener('touchstart', closeOnOutside);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('mousedown', closeOnOutside);
      document.removeEventListener('touchstart', closeOnOutside);
    };
  }, [menuOpen]);

  // Le header ne se fixe que si la page est réellement défilable.
  useEffect(() => {
    const updateSticky = () => {
      const root = document.documentElement;
      setCanStick(root.scrollHeight > root.clientHeight + 1);
    };

    updateSticky();
    window.addEventListener('resize', updateSticky);
    const observer = new ResizeObserver(updateSticky);
    observer.observe(document.body);

    return () => {
      window.removeEventListener('resize', updateSticky);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <header ref={rootRef} className={`site-header${canStick ? ' is-sticky' : ''}`}>
      <PageContainer as="div" className="site-header__inner">
        <Brand />

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpenPath(menuOpen ? null : pathname)}
        >
          <svg
            className={`menu-icon${menuOpen ? ' is-open' : ''}`}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <div className={`site-header__menu${menuOpen ? ' is-open' : ''}`} id="site-menu">
          <nav className="site-nav" aria-label="Navigation principale">
            {NAV[variant].map((item, index) => {
              const current = item.matches.some((prefix) => isActivePath(pathname, prefix));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="nav-link"
                  aria-current={current ? 'page' : undefined}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setOpenPath(null)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {user && !(isAdmin && variant === 'visitor') ? (
            <div className="header-user">
              <Avatar initials={user.initials} />
              <span className="header-user__text">
                <span className="header-user__name">{user.name}</span>
                <span className="header-user__role">{roleLabels[user.role] ?? user.role}</span>
              </span>
              {variant === 'visitor' && (
                <Button href={homeForUser(user)} size="sm" onClick={() => setOpenPath(null)}>
                  Mon espace
                </Button>
              )}
              <LogoutButton
                variant="outline"
                redirectTo={variant === 'visitor' ? routes.home : routes.login}
              />
            </div>
          ) : user && isAdmin && variant === 'visitor' ? (
            <div className="header-actions">
              <LogoutButton variant="outline" redirectTo={routes.home} />
            </div>
          ) : (
            <div className="header-actions">
              <Link href={routes.login} className="header-link" onClick={() => setOpenPath(null)}>
                Se connecter
              </Link>
              <Button href={routes.signup} size="sm" onClick={() => setOpenPath(null)}>
                Créer un compte
              </Button>
            </div>
          )}
        </div>
      </PageContainer>
    </header>
  );
}
