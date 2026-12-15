import type { Metadata } from 'next';
import { SignupPage } from '@/features/auth/SignupPage';

export const metadata: Metadata = { title: 'Inscription' };

export default function Page() {
  return <SignupPage />;
}
