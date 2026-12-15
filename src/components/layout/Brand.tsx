import Image from 'next/image';
import Link from 'next/link';
import { routes } from '@/lib/routes';

/** Logo JobsInc (image `public/logo.png`), lien vers l'accueil. */
export function Brand() {
  return (
    <Link href={routes.home} className="brand">
      <Image
        src="/logo.png"
        alt="JobsInc"
        width={144}
        height={50}
        className="brand__logo"
        priority
      />
    </Link>
  );
}
