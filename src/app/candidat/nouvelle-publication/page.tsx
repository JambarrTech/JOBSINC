import type { Metadata } from 'next';
import { CandidateNewPostPage } from '@/features/candidate/CandidateNewPostPage';

export const metadata: Metadata = { title: 'Nouvelle publication (candidat)' };

export default function Page() {
  return <CandidateNewPostPage />;
}
