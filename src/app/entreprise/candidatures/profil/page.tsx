import type { Metadata } from 'next';
import { ApplicantProfilePage } from '@/features/company/ApplicantProfilePage';

export const metadata: Metadata = { title: "Profil d'un candidat" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  return <ApplicantProfilePage searchParams={searchParams} />;
}
