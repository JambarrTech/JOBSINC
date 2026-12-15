'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, Field, FormFeedback } from '@/components/ui';
import { routes } from '@/lib/routes';

interface ResetResponse {
  message?: string;
  error?: string;
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password') ?? '');
    const confirmation = String(form.get('confirmation') ?? '');

    if (password !== confirmation) {
      setError('Les deux mots de passe ne correspondent pas.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = (await response.json()) as ResetResponse;

      if (!response.ok) {
        setError(data.error ?? 'Réinitialisation impossible.');
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push(routes.login);
        router.refresh();
      }, 1200);
    } catch {
      setError('Le serveur est injoignable. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Nouveau mot de passe (8 caractères minimum)">
        <input
          className="input"
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          disabled={loading || success}
        />
      </Field>
      <Field label="Confirmer le mot de passe">
        <input
          className="input"
          type="password"
          name="confirmation"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          disabled={loading || success}
        />
      </Field>

      {error && <FormFeedback tone="error">{error}</FormFeedback>}
      {success && (
        <FormFeedback tone="success">
          Mot de passe mis à jour. Redirection vers la connexion…
        </FormFeedback>
      )}

      <Button type="submit" style={{ marginTop: 24, width: '100%' }} disabled={loading || success}>
        {loading ? 'Enregistrement…' : 'Choisir ce mot de passe'}
      </Button>

      <p style={{ marginTop: 16, fontSize: 14 }}>
        <Link href={routes.login} style={{ textDecoration: 'underline' }}>
          Retour à la connexion
        </Link>
      </p>
    </form>
  );
}
