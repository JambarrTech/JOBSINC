'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';
import { FormFeedback } from '@/components/ui/FormFeedback';

export function PublishActivityForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    type: 'ATELIER',
    date: '',
    location: '',
    capacity: '',
    description: '',
  });

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          capacity: form.capacity ? Number(form.capacity) : undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Impossible de publier l'activité.");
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
          <h1 style={{ fontSize: 40, fontWeight: 800 }}>Publier une activité</h1>
          <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
            Votre activité sera visible par les candidats.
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
          <Field label="Titre">
            <input
              className="input"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              required
            />
          </Field>
          <Field label="Type">
            <select
              className="input"
              value={form.type}
              onChange={(e) => set('type', e.target.value)}
            >
              <option value="ATELIER">Atelier</option>
              <option value="FORMATION">Formation</option>
              <option value="JOB_DATING">Job dating</option>
              <option value="HACKATHON">Hackathon</option>
            </select>
          </Field>
          <Field label="Date">
            <input
              className="input"
              type="date"
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
              required
            />
          </Field>
          <Field label="Lieu">
            <input
              className="input"
              value={form.location}
              onChange={(e) => set('location', e.target.value)}
              required
            />
          </Field>
          <Field label="Capacité (facultatif)">
            <input
              className="input"
              type="number"
              min={1}
              value={form.capacity}
              onChange={(e) => set('capacity', e.target.value)}
            />
          </Field>
          <Field label="Description">
            <textarea
              className="input"
              style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              required
            />
          </Field>
          {error && <FormFeedback tone="error">{error}</FormFeedback>}
          <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button type="submit" disabled={loading}>
              {loading ? 'Publication…' : "Publier l'activité"}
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
