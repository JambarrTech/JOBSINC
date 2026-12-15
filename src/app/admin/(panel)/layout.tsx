import type { ReactNode } from 'react';
import { AdminShell } from '@/components/layout';
import { requireUser } from '@/lib/auth/session';
import { db } from '@/lib/db';

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await requireUser(['ADMIN']);

  const [companies, offers, activities, reportedPosts] = await Promise.all([
    db().company.count({ where: { status: 'PENDING' } }),
    db().offer.count({ where: { status: 'DRAFT' } }),
    db().activity.count({ where: { status: 'CANCELLED' } }),
    db().post.count({ where: { status: 'PUBLISHED', reports: { gt: 0 } } }),
  ]);

  return (
    <AdminShell
      user={user}
      counts={{ companies, listings: offers + activities, community: reportedPosts }}
    >
      {children}
    </AdminShell>
  );
}
