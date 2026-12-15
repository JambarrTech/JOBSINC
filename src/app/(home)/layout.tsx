import type { ReactNode } from 'react';
import { VisitorShell } from '@/components/layout';
import { getSession } from '@/lib/auth/session';

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await getSession();
  return (
    <VisitorShell user={user} footerOffset={96}>
      {children}
    </VisitorShell>
  );
}
