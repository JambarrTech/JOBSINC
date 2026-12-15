import type { Metadata } from 'next';
import { PublishActivityForm } from '@/features/company/PublishActivityForm';

export const metadata: Metadata = { title: 'Publier une activité' };

export default function Page() {
  return <PublishActivityForm />;
}
