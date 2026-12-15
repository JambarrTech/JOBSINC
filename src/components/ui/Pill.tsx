import type { CSSProperties, ReactNode } from 'react';

/** Étiquette à contour orange (type d'offre, catégorie…). */
export function Pill({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <span className="pill" style={style}>
      {children}
    </span>
  );
}
