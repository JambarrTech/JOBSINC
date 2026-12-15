import type { Metadata } from 'next';
import { EmployabilityPage } from '@/features/employability/EmployabilityPage';

export const metadata: Metadata = { title: 'Employabilité' };

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string | string[] }>;
}) {
  return <EmployabilityPage searchParams={searchParams} />;
}
