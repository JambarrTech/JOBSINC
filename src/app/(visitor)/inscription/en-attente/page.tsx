import type { Metadata } from 'next';
import { CompanyPendingPage } from '@/features/auth/CompanyPendingPage';

export const metadata: Metadata = { title: 'Entreprise en attente' };

export default function Page() {
  return <CompanyPendingPage />;
}
