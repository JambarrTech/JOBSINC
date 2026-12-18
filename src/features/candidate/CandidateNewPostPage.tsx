import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';

export function CandidateNewPostPage() {
  return (
    <>
      <PageContainer as="section" style={{ paddingTop: 32 }}>
        <div style={{ maxWidth: 720 }}>
          <Link
            href={routes.candidate.dashboard}
            className="text-muted"
            style={{ fontWeight: 500, textDecoration: 'underline' }}
          >
            Retour
          </Link>
          <div style={{ marginTop: 20 }}>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>
              Nouvelle publication
            </h1>
            <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
              Restez dans un cadre pédagogique et professionnel.
            </p>
          </div>
          <div
            style={{
              marginTop: 24,
              border: '1px solid var(--color-border)',
              borderRadius: 12,
              padding: 'clamp(20px, 5vw, 32px)',
              boxSizing: 'border-box',
            }}
          >
            <Field label="Catégorie">
              <select className="input">
                <option>Forum</option>
                <option>Projet</option>
                <option>Question</option>
                <option>Hackathon</option>
              </select>
            </Field>
            <Field label="Titre">
              <input className="input" type="text" />
            </Field>
            <Field label="Contenu">
              <textarea
                className="input"
                style={{ height: 200, padding: '12px 16px', resize: 'vertical' }}
              />
            </Field>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={routes.community}>Publier</Button>
              <Button href={routes.candidate.dashboard} variant="outline">
                Annuler
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
