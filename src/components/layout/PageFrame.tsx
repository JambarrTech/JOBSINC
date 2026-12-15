import type { ReactNode } from 'react';

/** Conteneur racine de chaque page : police, couleur et interligne de base. */
export function PageFrame({ children }: { children: ReactNode }) {
  return <div className="page-frame">{children}</div>;
}
