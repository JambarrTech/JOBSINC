'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, Field, FormFeedback } from '@/components/ui';

interface SignupResponse {
  redirectTo?: string;
  error?: string;
  issues?: Array<{ message: string }>;
}

async function sendSignup(payload: Record<string, unknown>): Promise<SignupResponse | null> {
  const response = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await response.json()) as SignupResponse;
  if (!response.ok) {
    return {
      error: data.error ?? data.issues?.[0]?.message ?? 'Inscription impossible.',
    };
  }
  return data;
}

export function CandidateSignupForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const data = await sendSignup({
        role: 'CANDIDATE',
        name: form.get('name'),
        email: form.get('email'),
        phone: form.get('phone'),
        city: form.get('city'),
        password: form.get('password'),
      });

      if (data?.error) {
        setError(data.error);
        return;
      }

      setSuccess(true);
      window.setTimeout(() => {
        router.push(data?.redirectTo ?? '/candidat');
        router.refresh();
      }, 650);
    } catch {
      setError('Le serveur est injoignable. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return <FormFeedback tone="success">Compte créé. Redirection en cours...</FormFeedback>;
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Nom complet">
        <input
          className="input"
          type="text"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          disabled={loading}
        />
      </Field>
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
      <Field label="Téléphone (facultatif)">
        <input className="input" type="tel" name="phone" autoComplete="tel" disabled={loading} />
      </Field>
      <Field label="Ville (facultatif)">
        <input
          className="input"
          type="text"
          name="city"
          autoComplete="address-level2"
          disabled={loading}
        />
      </Field>
      <Field label="Mot de passe (8 caractères minimum)">
        <input
          className="input"
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          disabled={loading}
        />
      </Field>

      {error && <FormFeedback tone="error">{error}</FormFeedback>}

      <Button type="submit" style={{ marginTop: 24, width: '100%' }} disabled={loading}>
        {loading ? 'Création…' : 'Créer mon compte candidat'}
      </Button>
      <p className="text-muted" style={{ marginTop: 12, fontSize: 14 }}>
        Après l’envoi : vous arrivez directement dans votre espace candidat.
      </p>
    </form>
  );
}

export function CompanySignupForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const data = await sendSignup({
        role: 'COMPANY',
        companyName: form.get('companyName'),
        contactName: form.get('contactName'),
        ninea: form.get('ninea'),
        rccm: form.get('rccm'),
        sector: form.get('sector'),
        city: form.get('city'),
        companyPhone: form.get('companyPhone'),
        name: form.get('contactName') || form.get('companyName'),
        email: form.get('email'),
        phone: form.get('companyPhone'),
        password: form.get('password'),
      });

      if (data?.error) {
        setError(data.error);
        return;
      }

      setSuccess(true);
      window.setTimeout(() => {
        router.push(data?.redirectTo ?? '/inscription/en-attente');
        router.refresh();
      }, 650);
    } catch {
      setError('Le serveur est injoignable. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return <FormFeedback tone="success">Compte créé. Redirection en cours...</FormFeedback>;
  }

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Raison sociale">
        <input
          className="input"
          type="text"
          name="companyName"
          autoComplete="organization"
          required
          minLength={2}
          disabled={loading}
        />
      </Field>
      <Field label="Nom du contact (facultatif)">
        <input
          className="input"
          type="text"
          name="contactName"
          autoComplete="name"
          disabled={loading}
        />
      </Field>
      <Field label="NINEA">
        <input
          className="input"
          type="text"
          name="ninea"
          required
          minLength={5}
          disabled={loading}
        />
      </Field>
      <Field label="RCCM">
        <input className="input" type="text" name="rccm" disabled={loading} />
      </Field>
      <Field label="Secteur d’activité">
        <input
          className="input"
          type="text"
          name="sector"
          required
          minLength={2}
          disabled={loading}
        />
      </Field>
      <Field label="Ville">
        <input
          className="input"
          type="text"
          name="city"
          autoComplete="address-level2"
          required
          minLength={2}
          disabled={loading}
        />
      </Field>
      <Field label="E-mail professionnel">
        <input
          className="input"
          type="email"
          name="email"
          autoComplete="email"
          required
          disabled={loading}
        />
      </Field>
      <Field label="Téléphone">
        <input
          className="input"
          type="tel"
          name="companyPhone"
          autoComplete="tel"
          disabled={loading}
        />
      </Field>
      <Field label="Mot de passe (8 caractères minimum)">
        <input
          className="input"
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          disabled={loading}
        />
      </Field>

      {error && <FormFeedback tone="error">{error}</FormFeedback>}

      <Button type="submit" style={{ marginTop: 24, width: '100%' }} disabled={loading}>
        {loading ? 'Envoi…' : 'Envoyer ma demande'}
      </Button>
      <p className="text-muted" style={{ marginTop: 12, fontSize: 14 }}>
        Après l’envoi : votre dossier est vérifié par un administrateur (NINEA, RCCM), puis votre
        espace entreprise est activé.
      </p>
    </form>
  );
}
