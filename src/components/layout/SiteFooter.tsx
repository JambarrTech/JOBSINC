import Link from 'next/link';
import { routes } from '@/lib/routes';

/** Pied de page commun. `offset` règle l'espace au-dessus (80 px par défaut). */
export function SiteFooter({ offset }: { offset?: number }) {
  return (
    <footer className="site-footer" style={offset ? { marginTop: offset } : undefined}>
      <div className="container site-footer__inner">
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
      </div>
    </footer>
  );
}
