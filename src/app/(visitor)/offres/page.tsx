import type { Metadata } from 'next';
import { OffersPage } from '@/features/offers/OffersPage';

export const metadata: Metadata = { title: 'Offres' };

export default function Page() {
  return <OffersPage />;
}
