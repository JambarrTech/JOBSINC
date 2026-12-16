import type { Metadata } from 'next';
import { ApplicationsPage } from '@/features/company/ApplicationsPage';

export const metadata: Metadata = { title: 'Candidatures' };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <ApplicationsPage searchParams={searchParams} />;
}
