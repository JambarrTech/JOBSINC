import type { Metadata } from 'next';
import { AdminUsersPage } from '@/features/admin/AdminUsersPage';

export const metadata: Metadata = { title: 'Admin : utilisateurs' };

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ role?: string | string[]; status?: string | string[] }>;
}) {
  return <AdminUsersPage searchParams={searchParams} />;
}
