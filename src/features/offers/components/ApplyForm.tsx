'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, Field, FormFeedback } from '@/components/ui';

interface ApplyResponse {
  error?: string;
  message?: string;
}

export function ApplyForm({ offerId }: { offerId: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch(`/api/offers/${offerId}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverLetter: form.get('coverLetter') }),
      });
      const data = (await response.json()) as ApplyResponse;

      if (!response.ok) {
        setError(data.error ?? 'Candidature impossible.');
        return;
      }

      setSuccess(true);
      router.refresh();
    } catch {
      setError('Le serveur est injoignable. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <FormFeedback tone="success">
        Votre candidature a bien été envoyée. Suivez son statut depuis votre espace candidat.
      </FormFeedback>
    );
  }

  return (
    <form onSubmit={submit} noValidate style={{ marginTop: 20 }}>
      <Field label="Message au recruteur (facultatif)">
        <textarea
          className="input"
          name="coverLetter"
          rows={5}
          maxLength={3000}
          placeholder="Expliquez en quelques lignes pourquoi cette offre vous intéresse."
          disabled={loading}
        />
      </Field>
      {error && <FormFeedback tone="error">{error}</FormFeedback>}
      <Button type="submit" style={{ width: '100%', marginTop: 16 }} disabled={loading}>
        <>
          {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
          {loading ? 'Envoi...' : 'Postuler à cette offre'}
        </>
      </Button>
      <p className="text-muted" style={{ marginTop: 10, fontSize: 13 }}>
        Votre profil et votre CV enregistré seront transmis à l’entreprise.
      </p>
    </form>
  );
}
