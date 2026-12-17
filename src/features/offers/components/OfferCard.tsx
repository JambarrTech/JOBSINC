import Link from 'next/link';
import { routes } from '@/lib/routes';
import { FavoriteButton, Reveal, VerifiedBadge } from '@/components/ui';
import { formatDate } from '@/lib/format';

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
  duration?: string | null;
  deadline?: Date | string | null;
  skills?: string[];
  isClosed?: boolean;
  createdAt?: Date | string;
}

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
function IconCalendar() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8 3v4M16 3v4M3 10h18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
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
  duration,
  deadline,
  skills = [],
  isClosed = false,
  createdAt,
}: OfferCardData) {
  const label = typeLabel ?? type;
  const href = routes.offerDetail(id);
  const visibleSkills = skills.slice(0, 3);
  const extraSkills = Math.max(0, skills.length - visibleSkills.length);
  const recent = isRecent(createdAt);

  return (
    <Reveal as="li" className={`listing-card${isClosed ? ' is-closed' : ''}`} delay={delay}>
      <div className="listing-card__head">
        <div className="listing-logo" aria-hidden="true">
          {initials}
        </div>
        <div className="listing-card__company">
          <p className="listing-card__company-name" title={company}>{company}</p>
          <p className="listing-card__meta-row">
            <IconPin />
            <span>{city}</span>
          </p>
        </div>
        {verified ? <VerifiedBadge /> : null}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <h3 className="listing-card__title">
          <Link href={href}>{title}</Link>
        </h3>
        {recent && !isClosed ? (
          <span className="new-badge" aria-label="Offre récente">
            <span className="new-badge__dot" aria-hidden="true" />
            Nouveau
          </span>
        ) : null}
        {isClosed ? <span className="tag tag--neutral">Clôturée</span> : null}
      </div>

      <div className="listing-card__facts" aria-label="Informations sur l'offre">
        <span className="listing-fact">
          <IconBriefcase />
          {label}
        </span>
        {duration ? (
          <span className="listing-fact">
            <IconClock />
            {duration}
          </span>
        ) : null}
        <span className="listing-fact">
          <IconPin />
          {city}
        </span>
        {deadline ? (
          <span className="listing-fact">
            <IconCalendar />
            Limite {formatDate(deadline)}
          </span>
        ) : null}
      </div>

      <div className="listing-card__tags">
        <span className="tag tag--contract">{label}</span>
        {visibleSkills.map((skill) => (
          <span key={skill} className="tag tag--neutral">
            {skill}
          </span>
        ))}
        {extraSkills > 0 ? <span className="tag tag--neutral">+{extraSkills}</span> : null}
      </div>

      <div className="listing-card__footer">
        <div className="listing-card__footer-left">
          <FavoriteButton offerId={id} />
          <span className="listing-card__time">
            <IconClock />
            Publiée {postedAgo.replace(/^il y a\s+/i, '')}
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
