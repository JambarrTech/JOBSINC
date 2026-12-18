import type { Metadata } from 'next';
import { Button } from '@/components/ui';
import { Brand, PageFrame } from '@/components/layout';
import { PageContainer } from '@/components/ui';
import { routes } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Page introuvable',
  description: 'La page demandée n’existe pas ou a été déplacée.',
};

export default function NotFound() {
  return (
    <PageFrame>
      <PageContainer as="section" className="status-page">
        <div className="status-page__brand">
          <Brand />
        </div>
        <p className="status-page__eyebrow">Erreur 404</p>
        <h1>Cette page n’existe pas.</h1>
        <p className="text-muted">
          Le lien est peut-être obsolète ou l’adresse a été mal saisie. Vous pouvez revenir à
          l’accueil ou consulter les offres disponibles.
        </p>
        <div className="status-page__actions">
          <Button href={routes.home}>Retour à l’accueil</Button>
          <Button href={routes.offers} variant="outline">
            Voir les offres
          </Button>
        </div>
      </PageContainer>
    </PageFrame>
  );
}
