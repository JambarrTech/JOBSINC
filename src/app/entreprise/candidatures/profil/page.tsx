import type { Metadata } from 'next';
import { ApplicantProfilePage } from '@/features/company/ApplicantProfilePage';

export const metadata: Metadata = { title: 'Profil d’un candidat' };

export default function Page() {
  return <ApplicantProfilePage />;
}
