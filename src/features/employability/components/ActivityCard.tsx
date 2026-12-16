import { Pill } from '@/components/ui';
import { activityTypeLabels, formatDate } from '@/lib/format';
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
}: ActivityCardData & { day: string; month: string }) {
  return (
    <li className="card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 64,
            textAlign: 'center',
            flex: 'none',
            border: '2px solid var(--color-primary)',
            borderRadius: 8,
            padding: '6px 0',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 24,
              lineHeight: 1,
            }}
          >
            {day}
          </div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{month}</div>
        </div>
        <Pill>{activityTypeLabels[type] ?? type}</Pill>
      </div>
      <h3
        style={{
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.25,
          marginTop: 16,
          overflowWrap: 'break-word',
        }}
      >
        {title}
      </h3>
      <p className="text-muted" style={{ marginTop: 6, fontSize: 14, overflowWrap: 'break-word' }}>
        {location} · {formatDate(date)}
      </p>
      <div className="card__footer">
        <span
          className="text-muted"
          style={{ fontSize: 14, minWidth: 0, overflowWrap: 'break-word' }}
        >
          {host}
        </span>
        <RegisterActivityButton
          activityId={id}
          isLoggedIn={isLoggedIn}
          isCandidate={isCandidate}
          alreadyRegistered={alreadyRegistered}
        />
      </div>
    </li>
  );
}
