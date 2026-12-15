import type { Metadata } from 'next';
import { AdminLoginPage } from '@/features/admin/AdminLoginPage';

export const metadata: Metadata = { title: 'Admin : connexion' };

export default function Page() {
  return <AdminLoginPage />;
}
