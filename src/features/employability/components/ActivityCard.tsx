import { Reveal } from '@/components/ui';
import { activityTypeLabels, formatDate, initialsFor } from '@/lib/format';
import { RegisterActivityButton } from './RegisterActivityButton';

export interface ActivityCardData {
  id: string;
  title: string;
  type: string;
  date: Date | string;
  host: string;
  location: string;
  isLoggedIn: boolean;
  isCandidate: boolean;
  alreadyRegistered: boolean;
  capacity?: number | null;
  registeredCount?: number;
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
function IconUsers() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="9.5" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M20 20v-1a4 4 0 0 0-3-3.87M16 5.13a3 3 0 0 1 0 5.75"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ActivityCard({
  id,
  day,
  month,
  title,
  type,
  host,
  location,
  date,
  isLoggedIn,
  isCandidate,
  alreadyRegistered,
  capacity,
  registeredCount = 0,
}: ActivityCardData & { day: string; month: string }) {
  const isOnline = /en ligne|online|visi/i.test(location);
  const remaining = typeof capacity === 'number' ? Math.max(0, capacity - registeredCount) : null;
  const isFull = remaining === 0;

  return (
    <Reveal as="li" className="listing-card">
      <div className="activity-card__top">
        <div className="activity-date" aria-label={`Date: ${day} ${month}`}>
          <span className="activity-date__day">{day}</span>
          <span className="activity-date__month">{month}</span>
        </div>
        <span className="tag tag--contract">{activityTypeLabels[type] ?? type}</span>
      </div>

      <h3 className="listing-card__title" style={{ marginTop: 2 }}>
        {title}
      </h3>

      <div className="activity-card__host">
        <span className="activity-card__host-logo" aria-hidden="true">
          {initialsFor(host)}
        </span>
        <span className="activity-card__host-name">{host}</span>
      </div>

      <div className="listing-card__facts">
        <span className="listing-fact">
          <IconPin />
          {isOnline ? 'En ligne' : location}
        </span>
        <span className="listing-fact">
          <IconUsers />
          {remaining === null
            ? 'Places ouvertes'
            : isFull
              ? 'Complet'
              : `${remaining} place${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}`}
        </span>
      </div>

      <p className="text-muted" style={{ fontSize: 14, margin: 0 }}>
        {formatDate(date)}
      </p>

      <div className="listing-card__footer">
        <span className={`activity-card__places${isFull ? ' is-full' : ''}`}>
          {isFull
            ? 'Complet'
            : remaining !== null
              ? `${remaining} / ${capacity} places`
              : 'Inscription ouverte'}
        </span>
        <RegisterActivityButton
          activityId={id}
          isLoggedIn={isLoggedIn}
          isCandidate={isCandidate}
          alreadyRegistered={alreadyRegistered}
          isFull={isFull}
        />
      </div>
    </Reveal>
  );
}
