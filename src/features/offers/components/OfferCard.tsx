import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, FavoriteButton, Monogram, Pill, Reveal, VerifiedBadge } from '@/components/ui';

export interface OfferCardData {
  id: string;
  title: string;
  type: string;
  typeLabel?: string;
  city: string;
  company: string;
  initials: string;
  postedAgo: string;
  verified?: boolean;
  delay?: number;
}

export function OfferCard({
  id,
  company,
  city,
  initials,
  postedAgo,
  title,
  type,
  typeLabel,
  verified = false,
  delay = 0,
}: OfferCardData) {
  const label = typeLabel ?? type;
  const href = routes.offerDetail(id);
  return (
    <Reveal as="li" className="card card-hover" delay={delay}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Monogram aria-hidden="true">{initials}</Monogram>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontWeight: 600 }}>{company}</p>
          <p className="text-muted" style={{ fontSize: 14 }}>
            {city}
          </p>
        </div>
        {verified && <VerifiedBadge />}
      </div>
      <h3 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25, marginTop: 20 }}>
        <Link href={href}>{title}</Link>
      </h3>
      <div style={{ marginTop: 12, flex: 1 }}>
        <Pill>{label}</Pill>
      </div>
      <div className="card__footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FavoriteButton offerId={id} />
          <span className="text-muted" style={{ fontSize: 14 }}>
            {postedAgo}
          </span>
        </div>
        <Button href={href} variant="outline" style={{ padding: '8px 16px' }}>
          Voir l&apos;offre
        </Button>
      </div>
    </Reveal>
  );
}
