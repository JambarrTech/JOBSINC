'use client';

import Link from 'next/link';
import { FavoriteButton, Reveal, VerifiedBadge } from '@/components/ui';
import { routes } from '@/lib/routes';
import type { OfferCardData } from '@/features/offers/components/OfferCard';

function isRecent(date?: Date | string) {
  if (!date) return false;
  const d = new Date(date);
  return Date.now() - d.getTime() < 48 * 60 * 60 * 1000;
}

function IconClock() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="11" r="2.3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function IconBriefcase() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 7V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="7" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 12h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CompactOfferCard({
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
  isClosed = false,
  createdAt,
}: OfferCardData) {
  const label = typeLabel ?? type;
  const href = routes.offerDetail(id);
  const recent = isRecent(createdAt);

  return (
    <Reveal
      as="article"
      className={`listing-card offers-carousel__listing${isClosed ? ' is-closed' : ''}`}
      delay={delay}
    >
      <div className="listing-card__head">
        <div className="listing-logo" aria-hidden="true">
          {initials}
        </div>
        <div className="listing-card__company">
          <p className="listing-card__company-name" title={company}>{company}</p>
        </div>
        {verified ? <VerifiedBadge /> : null}
      </div>

      <div className="listing-card__offer-line">
        {recent && !isClosed ? (
          <span className="new-badge" aria-label="Offre récente">
            <span className="new-badge__dot" aria-hidden="true" />
            Nouveau
          </span>
        ) : null}
        {isClosed ? <span className="tag tag--neutral">Clôturée</span> : null}
      </div>

      <h3 className="listing-card__title">
        <Link href={href}>{title}</Link>
      </h3>

      <p className="listing-card__summary">
        <IconPin />
        <span className="listing-card__summary-value">{city}</span>
        <span aria-hidden="true">·</span>
        <IconBriefcase />
        <span className="listing-card__summary-value">{label}</span>
      </p>

      <div className="listing-card__footer">
        <div className="listing-card__footer-left">
          <FavoriteButton offerId={id} />
          <span className="listing-card__time">
            <IconClock />
            {postedAgo}
          </span>
        </div>
        {isClosed ? (
          <span className="btn listing-card__cta" aria-disabled="true">
            Offre clôturée
          </span>
        ) : (
          <Link href={href} className="btn listing-card__cta">
            Voir l&apos;offre
          </Link>
        )}
      </div>
    </Reveal>
  );
}
