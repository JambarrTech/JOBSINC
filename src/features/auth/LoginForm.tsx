'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, Field, FormFeedback } from '@/components/ui';
import { routes } from '@/lib/routes';

interface LoginResponse {
  redirectTo?: string;
  error?: string;
  issues?: Array<{ message: string }>;
}

export function LoginForm({ adminOnly = false }: { adminOnly?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          password: form.get('password'),
          adminOnly,
        }),
      });
      const data = (await response.json()) as LoginResponse;

      if (!response.ok) {
        setError(data.error ?? data.issues?.[0]?.message ?? 'Connexion impossible.');
        return;
      }

      const target = data.redirectTo ?? '/';
      router.push(!adminOnly && target.startsWith('/admin') ? '/' : target);
      router.refresh();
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
      <Field label="Mot de passe">
        <input
          className="input"
          type="password"
          name="password"
          autoComplete="current-password"
          required
          minLength={1}
          disabled={loading}
        />
      </Field>

      {error && <FormFeedback tone="error">{error}</FormFeedback>}

      <Button
        type="submit"
        style={{ marginTop: 24, width: '100%' }}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? 'Connexion…' : 'Se connecter'}
      </Button>

      {!adminOnly && (
        <p style={{ marginTop: 16, fontSize: 14 }}>
          <Link
            href={routes.forgotPassword}
            style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}
          >
            Mot de passe oublié ?
          </Link>
        </p>
      )}
    </form>
  );
}
