'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { applicationStatusLabels } from '@/lib/format';

const STATUSES = ['SENT', 'REVIEWING', 'INTERVIEW', 'HIRED', 'REJECTED'] as const;
type Status = (typeof STATUSES)[number];

export function ApplicationStatusSelect({
  applicationId,
  initialStatus,
}: {
  applicationId: string;
  initialStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(
    STATUSES.includes(initialStatus as Status) ? (initialStatus as Status) : 'SENT',
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onChange(next: Status) {
    const previous = status;
    setStatus(next);
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/applications/${applicationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus(previous);
        setError(data.error ?? 'Mise à jour impossible.');
        return;
      }
      router.refresh();
    } catch {
      setStatus(previous);
      setError('Erreur réseau.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <label style={{ display: 'grid', gap: 6, minWidth: 190 }}>
      <span className="text-muted" style={{ fontSize: 13, fontWeight: 600 }}>
        Statut {saving ? '(enregistrement…)' : ''}
      </span>
      <select
        className="input"
        value={status}
        onChange={(e) => onChange(e.target.value as Status)}
        disabled={saving}
        aria-label="Statut de la candidature"
      >
        {STATUSES.map((value) => (
          <option key={value} value={value}>
            {applicationStatusLabels[value] ?? value}
          </option>
        ))}
      </select>
      {error ? (
        <span style={{ color: 'var(--color-danger, #b42318)', fontSize: 13 }}>{error}</span>
      ) : null}
    </label>
  );
}
