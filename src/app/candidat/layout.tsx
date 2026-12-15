import type { ReactNode } from 'react';
import { AccountShell } from '@/components/layout';
import { requireUser } from '@/lib/auth/session';

export default async function Layout({ children }: { children: ReactNode }) {
  const user = await requireUser(['CANDIDATE']);
  return (
    <AccountShell variant="candidate" user={user}>
      {children}
    </AccountShell>
  );
}
