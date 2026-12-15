import Link from 'next/link';
import { routes } from '@/lib/routes';

/** Logo JobsInc (pastille « J » + nom), lien vers l'accueil. */
export function Brand() {
  return (
    <Link href={routes.home} className="brand">
      <span aria-hidden="true" className="brand__mark">
        J
      </span>
      <span>
        Jobs<span className="brand__accent">Inc</span>
      </span>
    </Link>
  );
}
