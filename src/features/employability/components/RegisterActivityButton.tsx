'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { FormFeedback } from '@/components/ui/FormFeedback';
import { routes } from '@/lib/routes';

export function RegisterActivityButton({
  activityId,
  isLoggedIn,
  isCandidate,
  alreadyRegistered,
  isFull = false,
}: {
  activityId: string;
  isLoggedIn: boolean;
  isCandidate: boolean;
  alreadyRegistered: boolean;
  isFull?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(alreadyRegistered);

  if (done) {
    return (
      <span className="text-muted" style={{ fontSize: 14, fontWeight: 600 }}>
        Inscrit(e)
      </span>
    );
  }

  if (isFull) {
    return (
      <Button type="button" variant="outline" style={{ padding: '8px 16px' }} disabled>
        Complet
      </Button>
    );
  }

  if (!isLoggedIn) {
    return (
      <Button
        href={`${routes.login}?next=${encodeURIComponent(routes.employability)}`}
        variant="outline"
        style={{ padding: '8px 16px' }}
      >
        S&apos;inscrire
      </Button>
    );
  }

  if (!isCandidate) {
    return (
      <span className="text-muted" style={{ fontSize: 13 }}>
        Réservé aux candidats
      </span>
    );
  }

  async function register() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/activities/${activityId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Impossible de s'inscrire.");
        return;
      }
      setDone(true);
      router.refresh();
    } catch {
      setError('Erreur réseau.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 6,
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
      <Button
        type="button"
        variant="outline"
        style={{ padding: '8px 16px' }}
        disabled={loading}
        onClick={() => void register()}
      >
        {loading ? 'Inscription…' : "S'inscrire"}
      </Button>
      {error && (
        <FormFeedback tone="error" style={{ fontSize: 12 }}>
          {error}
        </FormFeedback>
      )}
    </div>
  );
}
