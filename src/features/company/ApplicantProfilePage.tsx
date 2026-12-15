import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Badge, Button, Monogram, Pill } from '@/components/ui';

export function ApplicantProfilePage() {
  return (
    <>
      <section className="container" style={{ paddingTop: 32 }}>
        <div style={{ maxWidth: 760 }}>
          <Link
            href={routes.company.applications}
            className="text-muted"
            style={{ fontWeight: 500, textDecoration: 'underline' }}
          >
            Retour aux candidatures
          </Link>
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <Monogram
              aria-hidden="true"
              style={{ width: 72, height: 72, borderRadius: 999, fontSize: 26 }}
            >
              AD
            </Monogram>
            <div>
              <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>Aminata D.</h1>
              <p className="text-muted" style={{ marginTop: 4 }}>
                Candidature : Développeur web Next.js
              </p>
            </div>
            <Badge tone="solid">Entretien prévu</Badge>
          </div>
          <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Button href="#">Télécharger le CV</Button>
            <Button href={routes.company.applications} variant="outline">
              Toutes les candidatures
            </Button>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>À propos</h2>
          <div style={{ marginTop: 12 }}>
            <p>[PRÉSENTATION DE LA CANDIDATE]</p>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>Compétences</h2>
          <div style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Pill>JavaScript</Pill>
              <Pill>React</Pill>
              <Pill>Node.js</Pill>
              <Pill>Git</Pill>
            </div>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 36 }}>Formation</h2>
          <div style={{ marginTop: 12 }}>
            <p>[DIPLÔME, ÉTABLISSEMENT]</p>
          </div>
        </div>
      </section>
    </>
  );
}
