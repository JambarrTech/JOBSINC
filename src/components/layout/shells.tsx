import type { ReactNode } from 'react';
import type { SessionUser } from '@/lib/auth/types';
import type { AdminCounts } from '@/lib/navigation';
import { PageTransition } from '@/components/ui';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopbar } from './AdminTopbar';
import { PageFrame } from './PageFrame';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** Gabarit du site public : en-tête visiteur, contenu, pied de page. */
export function VisitorShell({
  children,
  user,
  footerOffset,
}: {
  children: ReactNode;
  user?: SessionUser | null;
  footerOffset?: number;
}) {
  return (
    <PageFrame>
      <SiteHeader variant="visitor" user={user} />
      <PageTransition>
        <main>{children}</main>
      </PageTransition>
      <SiteFooter offset={footerOffset} />
    </PageFrame>
  );
}

/** Gabarit des espaces connectés (candidat ou entreprise). */
export function AccountShell({
  variant,
  user,
  children,
}: {
  variant: 'candidate' | 'company';
  user: SessionUser;
  children: ReactNode;
}) {
  return (
    <PageFrame>
      <SiteHeader variant={variant} user={user} />
      <PageTransition>
        <main>{children}</main>
      </PageTransition>
      <SiteFooter />
    </PageFrame>
  );
}

/** Gabarit de l'administration : menu latéral, barre supérieure, zone de contenu. */
export function AdminShell({
  user,
  counts,
  children,
}: {
  user: SessionUser;
  counts?: AdminCounts;
  children: ReactNode;
}) {
  return (
    <PageFrame>
      <div className="admin-shell">
        <AdminSidebar counts={counts} />
        <div className="admin-main">
          <AdminTopbar user={user} />
          <PageTransition>
            <main className="admin-content">{children}</main>
          </PageTransition>
        </div>
      </div>
    </PageFrame>
  );
}
