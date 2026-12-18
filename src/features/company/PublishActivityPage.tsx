import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';

export function PublishActivityPage() {
  return (
    <>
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
              Ateliers, formations, job datings : les candidats s’y inscrivent depuis la page
              Employabilité.
            </p>
          </div>
          <div
            style={{
              marginTop: 24,
              border: '1px solid var(--color-border)',
              borderRadius: 12,
              padding: 32,
              boxSizing: 'border-box',
            }}
          >
            <Field label="Titre de l’activité">
              <input className="input" type="text" />
            </Field>
            <Field label="Type">
              <select className="input">
                <option>Atelier</option>
                <option>Formation</option>
                <option>Job dating</option>
              </select>
            </Field>
            <Field label="Date">
              <input className="input" type="date" />
            </Field>
            <Field label="Lieu ou lien en ligne">
              <input className="input" type="text" />
            </Field>
            <Field label="Nombre de places (facultatif)">
              <input className="input" type="text" />
            </Field>
            <Field label="Description">
              <textarea
                className="input"
                style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              />
            </Field>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={routes.company.dashboard}>Publier l’activité</Button>
              <Button href={routes.company.dashboard} variant="outline">
                Annuler
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
