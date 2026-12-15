import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import { OfferDetailPage } from '@/features/offers/OfferDetailPage';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [offer, user] = await Promise.all([
    db().offer.findUnique({
      where: { id },
      include: {
        company: {
          select: { name: true, city: true, description: true, sector: true, status: true },
        },
      },
    }),
    getSession(),
  ]);

  if (!offer || offer.status !== 'PUBLISHED') {
    notFound();
  }

  const application =
    user?.role === 'CANDIDATE'
      ? await db().application.findUnique({
          where: { offerId_candidateId: { offerId: id, candidateId: user.id } },
          select: { status: true, createdAt: true },
        })
      : null;

  return <OfferDetailPage offer={offer} user={user} application={application} />;
}
