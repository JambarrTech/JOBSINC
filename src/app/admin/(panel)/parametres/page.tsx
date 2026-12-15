import type { Metadata } from 'next';
import { AdminSettingsPage } from '@/features/admin/AdminSettingsPage';

export const metadata: Metadata = { title: 'Admin : paramètres' };

export default function Page() {
  return <AdminSettingsPage />;
}
