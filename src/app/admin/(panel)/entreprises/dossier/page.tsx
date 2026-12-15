import type { Metadata } from 'next';
import { AdminCompanyReviewPage } from '@/features/admin/AdminCompanyReviewPage';

export const metadata: Metadata = { title: 'Admin : dossier entreprise' };

export default function Page() {
  return <AdminCompanyReviewPage />;
}
