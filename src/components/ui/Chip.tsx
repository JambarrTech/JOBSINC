import Link from 'next/link';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';

interface ChipProps {
  href?: ComponentProps<typeof Link>['href'];
  style?: CSSProperties;
  children: ReactNode;
  'aria-current'?: 'page' | 'true';
}

/** Filtre / catégorie arrondi, lien si `href` est fourni. */
export function Chip({ href, style, children, 'aria-current': ariaCurrent }: ChipProps) {
  if (href) {
    return (
      <Link href={href} className="chip" style={style} aria-current={ariaCurrent}>
        {children}
      </Link>
    );
  }
  return (
    <span className="chip" style={style}>
      {children}
    </span>
  );
}
