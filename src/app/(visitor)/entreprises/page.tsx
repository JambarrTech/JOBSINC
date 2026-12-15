import type { Metadata } from 'next';
import { EnterprisesPage } from '@/features/enterprises/EnterprisesPage';

export const metadata: Metadata = {
  title: 'Recruter au Sénégal',
  description:
    'Recrutez des talents vérifiés au Sénégal : publiez vos offres, stages et alternances sur JobsInc.',
};

export default function Page() {
  return <EnterprisesPage />;
}
