import type { Metadata } from 'next';
import { AdminDashboardPage } from '@/features/admin/AdminDashboardPage';

export const metadata: Metadata = { title: 'Admin : tableau de bord' };

export default async function Page() {
  return <AdminDashboardPage />;
}
