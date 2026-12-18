import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';

export function CandidateProfilePage() {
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
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>Mon profil</h1>
            <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
              Un profil complet est plus visible des recruteurs.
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
            <Field label="Nom complet">
              <input className="input" type="text" />
            </Field>
            <Field label="Formation">
              <input className="input" type="text" />
            </Field>
            <Field label="À propos de moi">
              <textarea
                className="input"
                style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              />
            </Field>
            <Field label="Compétences">
              <input className="input" type="text" />
            </Field>
            <p className="field" style={{ marginBottom: 0 }}>
              Curriculum vitae
            </p>
            <Button href="#" variant="outline" style={{ marginTop: 4 }}>
              Ajouter mon CV
            </Button>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={routes.candidate.dashboard}>Enregistrer</Button>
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
