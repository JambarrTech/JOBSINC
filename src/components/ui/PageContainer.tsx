import type { CSSProperties, ReactNode } from 'react';

/**
 * Conteneur unique utilisé sur toute l'application.
 *
 * - Largeur : 100 % de l'écran avec des marges latérales fluides
 *   (padding-inline: clamp(1rem, 4vw, 4rem)).
 * - Sur très grands écrans (> 1920 px) : plafonné à 2200 px et centré.
 *
 * Utilisez-le pour aligner le contenu du header, du footer et de chaque section.
 */
export function PageContainer({
  children,
  className,
  as = 'div',
  style,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'main' | 'header' | 'footer';
  style?: CSSProperties;
  id?: string;
}) {
  const Component = as;
  return (
    <Component id={id} className={`container${className ? ` ${className}` : ''}`} style={style}>
      {children}
    </Component>
  );
}
