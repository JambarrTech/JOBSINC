import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, Field, PageContainer } from '@/components/ui';

export function PublishOfferPage() {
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
            <h1 style={{ fontSize: 40, fontWeight: 800 }}>Publier une offre</h1>
            <p className="text-muted" style={{ marginTop: 8, fontSize: 18 }}>
              Votre offre apparaît dans la liste dès sa publication.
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
            <Field label="Titre du poste">
              <input className="input" type="text" />
            </Field>
            <Field label="Type de contrat">
              <select className="input">
                <option>Emploi</option>
                <option>Stage</option>
                <option>Alternance</option>
                <option>Freelance</option>
              </select>
            </Field>
            <Field label="Ville">
              <input className="input" type="text" />
            </Field>
            <Field label="Description du poste">
              <textarea
                className="input"
                style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              />
            </Field>
            <Field label="Profil recherché">
              <textarea
                className="input"
                style={{ height: 140, padding: '12px 16px', resize: 'vertical' }}
              />
            </Field>
            <Field label="Date limite de candidature">
              <input className="input" type="date" />
            </Field>
            <Field label="Salaire (facultatif)">
              <input className="input" type="text" />
            </Field>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={routes.company.dashboard}>Publier l’offre</Button>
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
