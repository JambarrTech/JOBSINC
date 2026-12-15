import type { CSSProperties, ReactNode } from 'react';

interface MonogramProps {
  as?: 'div' | 'span';
  style?: CSSProperties;
  'aria-hidden'?: boolean | 'true' | 'false';
  children: ReactNode;
}

/** Pastille d'initiales (entreprise, personne, date). */
export function Monogram({ as: Tag = 'div', children, ...rest }: MonogramProps) {
  return (
    <Tag className="monogram" {...rest}>
      {children}
    </Tag>
  );
}
