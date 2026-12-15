import type { Metadata } from 'next';
import { CandidateDashboardPage } from '@/features/candidate/CandidateDashboardPage';

export const metadata: Metadata = { title: 'Espace candidat' };

export default async function Page() {
  return <CandidateDashboardPage />;
}
