'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button, Field, FormFeedback } from '@/components/ui';
import { routes } from '@/lib/routes';

interface ForgotResponse {
  message?: string;
  resetUrl?: string;
  error?: string;
}

export function ForgotPasswordForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [resetUrl, setResetUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setResetUrl(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email') }),
      });
      const data = (await response.json()) as ForgotResponse;

      if (!response.ok) {
        setError(data.error ?? 'Demande impossible.');
        return;
      }

      setMessage(data.message ?? 'Demande enregistrée.');
      setResetUrl(data.resetUrl ?? null);
    } catch {
      setError('Le serveur est injoignable. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Adresse e-mail">
        <input
          className="input"
          type="email"
          name="email"
          autoComplete="email"
          required
          disabled={loading}
        />
      </Field>

      {error && <FormFeedback tone="error">{error}</FormFeedback>}
      {message && <FormFeedback tone="success">{message}</FormFeedback>}
      {resetUrl && (
        <p style={{ marginTop: 12, fontSize: 14, wordBreak: 'break-all' }}>
          Lien de développement :{' '}
          <Link href={resetUrl} style={{ textDecoration: 'underline' }}>
            choisir un nouveau mot de passe
          </Link>
        </p>
      )}

      <Button type="submit" style={{ marginTop: 24, width: '100%' }} disabled={loading}>
        {loading ? 'Envoi…' : 'Envoyer le lien'}
      </Button>

      <p style={{ marginTop: 16, fontSize: 14 }}>
        <Link href={routes.login} style={{ textDecoration: 'underline' }}>
          Retour à la connexion
        </Link>
      </p>
    </form>
  );
}
