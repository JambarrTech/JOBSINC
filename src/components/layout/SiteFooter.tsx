import Link from 'next/link';
import { routes } from '@/lib/routes';
import { PageContainer } from '@/components/ui';

/** Pied de page commun : l'espacement au-dessus est géré par `.site-footer`. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <PageContainer as="div" className="site-footer__inner">
        <div className="site-footer__about">
          <p className="site-footer__brand">JobsInc</p>
          <p className="text-muted" style={{ marginTop: 8 }}>
            Emploi, stages et employabilité pour les candidats et les entreprises du Sénégal.
          </p>
        </div>
        <nav className="site-footer__nav">
          <Link href={routes.offers}>Offres</Link>
          <Link href={routes.login}>Espace candidat</Link>
          <Link href={routes.signup}>Espace entreprise</Link>
        </nav>
      </PageContainer>
    </footer>
  );
}
