import type { Metadata } from 'next';
import { ApplicationsPage } from '@/features/company/ApplicationsPage';

export const metadata: Metadata = { title: 'Candidatures' };

export default async function Page() {
  return <ApplicationsPage />;
}
