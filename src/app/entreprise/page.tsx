import type { Metadata } from 'next';
import { CompanyDashboardPage } from '@/features/company/CompanyDashboardPage';

export const metadata: Metadata = { title: 'Espace entreprise' };

export default async function Page() {
  return <CompanyDashboardPage />;
}
