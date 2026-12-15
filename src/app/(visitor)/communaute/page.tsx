import type { Metadata } from 'next';
import { CommunityPage } from '@/features/community/CommunityPage';

export const metadata: Metadata = { title: 'Communauté' };

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] }>;
}) {
  return <CommunityPage searchParams={searchParams} />;
}
