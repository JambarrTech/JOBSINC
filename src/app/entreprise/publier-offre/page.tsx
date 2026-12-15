import type { Metadata } from 'next';
import { PublishOfferForm } from '@/features/company/PublishOfferForm';

export const metadata: Metadata = { title: 'Publier une offre' };

export default function Page() {
  return <PublishOfferForm />;
}
