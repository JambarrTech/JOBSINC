import type { CSSProperties, ReactNode } from 'react';

export type BadgeTone = 'soft' | 'solid' | 'dark' | 'neutral';

/** Pastille de statut (« En attente », « Validée »…). */
export function Badge({
  tone,
  children,
  style,
}: {
  tone: BadgeTone;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <span className={`badge badge--${tone}`} style={style}>
      {children}
    </span>
  );
}
