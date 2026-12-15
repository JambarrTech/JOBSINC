import type { Metadata } from 'next';
import { AdminCommunityPage } from '@/features/admin/AdminCommunityPage';

export const metadata: Metadata = { title: 'Admin : communauté' };

export default function Page() {
  return <AdminCommunityPage />;
}
