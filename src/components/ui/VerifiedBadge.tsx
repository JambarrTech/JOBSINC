import type { CSSProperties, ReactNode } from 'react';

interface VerifiedBadgeProps {
  children?: ReactNode;
  style?: CSSProperties;
}

/** Badge « Vérifiée » (entreprise dont le NINEA a été contrôlé). */
export function VerifiedBadge({ children = 'Vérifiée', style }: VerifiedBadgeProps) {
  return (
    <span className="verified-badge" style={style}>
      <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M3 8.5l3.2 3.2L13 5"
          fill="none"
          stroke="#B04400"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {children}
    </span>
  );
}
