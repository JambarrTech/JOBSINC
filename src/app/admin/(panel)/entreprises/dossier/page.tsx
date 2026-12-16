import type { Metadata } from 'next';
import { AdminCompanyReviewPage } from '@/features/admin/AdminCompanyReviewPage';

export const metadata: Metadata = { title: 'Admin : dossier entreprise' };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <AdminCompanyReviewPage searchParams={searchParams} />;
}
