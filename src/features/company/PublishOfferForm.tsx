'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';
import { FormFeedback } from '@/components/ui/FormFeedback';

export function PublishOfferForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    type: 'EMPLOI',
    city: '',
    description: '',
    profile: '',
    conditions: '',
    salary: '',
    deadline: '',
  });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/offers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          conditions: form.conditions || null,
          salary: form.salary || null,
          deadline: form.deadline || null,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Impossible de publier l'offre.");
        return;
      }
      router.push(routes.company.dashboard);
      router.refresh();
    } catch {
      setError('Erreur réseau.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageContainer as="section" style={{ paddingTop: 32 }}>
      <div style={{ maxWidth: 720 }}>
        <Link
          href={routes.company.dashboard}
          className="text-muted"
          style={{ fontWeight: 500, textDecoration: 'underline' }}
        >
          Retour
        </Link>
        <div style={{ marginTop: 20 }}>
          <h1 style={{ fontSize: 40, fontWeight: 800 }}>Publier une offre</h1>
          <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
            Votre offre apparaît dans la liste dès sa publication.
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          style={{
            marginTop: 24,
            border: '1px solid var(--color-border)',
            borderRadius: 12,
            padding: 32,
            boxSizing: 'border-box',
          }}
        >
          <Field label="Titre du poste">
            <input
              className="input"
              type="text"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              required
            />
          </Field>
          <Field label="Type de contrat">
            <select
              className="input"
              value={form.type}
              onChange={(e) => set('type', e.target.value)}
            >
              <option value="EMPLOI">Emploi</option>
              <option value="STAGE">Stage</option>
              <option value="ALTERNANCE">Alternance</option>
              <option value="FREELANCE">Freelance</option>
            </select>
          </Field>
          <Field label="Ville">
            <input
              className="input"
              type="text"
              value={form.city}
              onChange={(e) => set('city', e.target.value)}
              required
            />
          </Field>
          <Field label="Description du poste">
            <textarea
              className="input"
              style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required
            />
          </Field>
          <Field label="Profil recherché">
            <textarea
              className="input"
              style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              value={form.profile}
              onChange={(e) => set('profile', e.target.value)}
              required
            />
          </Field>
          <Field label="Conditions (facultatif)">
            <input
              className="input"
              type="text"
              value={form.conditions}
              onChange={(e) => set('conditions', e.target.value)}
            />
          </Field>
          <Field label="Date limite de candidature">
            <input
              className="input"
              type="date"
              value={form.deadline}
              onChange={(e) => set('deadline', e.target.value)}
            />
          </Field>
          <Field label="Salaire (facultatif)">
            <input
              className="input"
              type="text"
              value={form.salary}
              onChange={(e) => set('salary', e.target.value)}
            />
          </Field>
          {error && <FormFeedback tone="error">{error}</FormFeedback>}
          <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button type="submit" disabled={loading}>
              <>
                {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
                {loading ? 'Publication...' : "Publier l'offre"}
              </>
            </Button>
            <Button href={routes.company.dashboard} variant="outline">
              Annuler
            </Button>
          </div>
        </form>
      </div>
    </PageContainer>
  );
}
