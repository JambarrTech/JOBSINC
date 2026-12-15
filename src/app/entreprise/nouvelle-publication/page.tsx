import type { Metadata } from 'next';
import { CompanyNewPostPage } from '@/features/company/CompanyNewPostPage';

export const metadata: Metadata = { title: 'Nouvelle publication' };

export default function Page() {
  return <CompanyNewPostPage />;
}
