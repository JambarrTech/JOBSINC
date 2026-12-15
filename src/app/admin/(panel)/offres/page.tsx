import type { Metadata } from 'next';
import { AdminListingsPage } from '@/features/admin/AdminListingsPage';

export const metadata: Metadata = { title: 'Admin : offres et activités' };

export default function Page() {
  return <AdminListingsPage />;
}
