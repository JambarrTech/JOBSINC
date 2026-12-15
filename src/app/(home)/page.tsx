import type { Metadata } from 'next';
import { HomePage } from '@/features/home/HomePage';

export const metadata: Metadata = { title: 'Accueil' };

export default async function Page() {
  return <HomePage />;
}
