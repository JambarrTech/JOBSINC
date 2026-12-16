'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Toast, ToastViewport } from '@/components/ui';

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
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  async function setStatus(status: 'VERIFIED' | 'REJECTED' | 'PENDING') {
    setLoading(status);
    setError(null);
    setToast(null);
    try {
      const res = await fetch(`/api/admin/companies/${companyId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        const message = data.error ?? 'Action impossible.';
        setError(message);
        setToast({ message, tone: 'error' });
        return;
      }
      const messages = {
        VERIFIED: 'Entreprise validée.',
        REJECTED: 'Entreprise refusée.',
        PENDING: 'Entreprise remise en attente.',
      };
      setToast({ message: messages[status], tone: 'success' });
      router.refresh();
    } catch {
      const message = 'Erreur réseau.';
      setError(message);
      setToast({ message, tone: 'error' });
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
      {toast ? (
        <ToastViewport>
          <Toast message={toast.message} tone={toast.tone} />
        </ToastViewport>
      ) : null}
    </div>
  );
}
