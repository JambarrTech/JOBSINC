'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export function AdminCompanyActions({
  companyId,
  currentStatus,
}: {
  companyId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function setStatus(status: 'VERIFIED' | 'REJECTED' | 'PENDING') {
    setLoading(status);
    setError(null);
    try {
      const res = await fetch(`/api/admin/companies/${companyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? 'Action impossible.');
        return;
      }
      router.refresh();
    } catch {
      setError('Erreur réseau.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {currentStatus !== 'VERIFIED' ? (
          <Button type="button" onClick={() => setStatus('VERIFIED')} disabled={loading !== null}>
            {loading === 'VERIFIED' ? 'Validation...' : 'Valider'}
          </Button>
        ) : null}
        {currentStatus !== 'REJECTED' ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => setStatus('REJECTED')}
            disabled={loading !== null}
          >
            {loading === 'REJECTED' ? 'Refus...' : 'Refuser'}
          </Button>
        ) : null}
        {currentStatus !== 'PENDING' ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => setStatus('PENDING')}
            disabled={loading !== null}
          >
            {loading === 'PENDING' ? 'Mise à jour...' : 'Remettre en attente'}
          </Button>
        ) : null}
      </div>
      {error ? (
        <p style={{ color: 'var(--color-danger, #b42318)', fontSize: 14 }}>{error}</p>
      ) : null}
    </div>
  );
}
