import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { CandidateProfileForm } from '@/features/candidate/CandidateProfileForm';

export const metadata: Metadata = { title: 'Mon profil' };

export default async function Page() {
  const session = await getSession();
  if (!session) return null;

  const user = await db().user.findUnique({
    where: { id: session.id },
    select: {
      name: true,
      phone: true,
      city: true,
      headline: true,
      bio: true,
      skills: true,
      cvUrl: true,
    },
  });

  return (
    <CandidateProfileForm
      initial={{
        name: user?.name ?? '',
        phone: user?.phone ?? '',
        city: user?.city ?? '',
        headline: user?.headline ?? '',
        bio: user?.bio ?? '',
        skills: (user?.skills ?? []).join(', '),
        cvUrl: user?.cvUrl ?? '',
      }}
    />
  );
}
