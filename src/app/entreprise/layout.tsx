import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { AccountShell } from '@/components/layout';
import { requireUser } from '@/lib/auth/session';
import { routes } from '@/lib/routes';

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await requireUser(['COMPANY']);

  if (user.company?.status !== 'VERIFIED') {
    redirect(routes.companyPending);
  }

  return (
    <AccountShell variant="company" user={user}>
      {children}
    </AccountShell>
  );
}
