import type { Metadata } from 'next';
import { AdminCompaniesPage } from '@/features/admin/AdminCompaniesPage';

export const metadata: Metadata = { title: 'Admin : entreprises' };

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ status?: string | string[] }>;
}) {
  return <AdminCompaniesPage searchParams={searchParams} />;
}
