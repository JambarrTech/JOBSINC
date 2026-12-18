'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui';
import { Brand, PageFrame } from '@/components/layout';
import { PageContainer } from '@/components/ui';
import { routes } from '@/lib/routes';

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    typeof error === 'object' &&
    error !== null &&
    'digest' in error &&
    typeof error.digest === 'string'
      ? error.digest
      : undefined;

  return (
    <PageFrame>
      <PageContainer as="section" className="status-page">
        <div className="status-page__brand">
          <Brand />
        </div>
        <p className="status-page__eyebrow">Erreur inattendue</p>
        <h1>Quelque chose s’est mal passé.</h1>
        <p className="text-muted">
          Une erreur inattendue s’est produite. Vous pouvez réessayer ou revenir à l’accueil.
        </p>
        {digest ? <p className="text-muted status-page__digest">Référence : {digest}</p> : null}
        <div className="status-page__actions">
          <Button type="button" onClick={() => retry()}>
            Réessayer
          </Button>
          <Button href={routes.home} variant="outline">
            Retour à l’accueil
          </Button>
        </div>
      </PageContainer>
    </PageFrame>
  );
}
