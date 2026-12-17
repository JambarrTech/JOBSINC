import type { ReactNode } from 'react';

export interface StatCardProps {
  value: string;
  label: string;
  icon?: ReactNode;
}

/** Carte KPI simple (chiffre + libellé). */
export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <article className="stat-card">
      {icon ? (
        <div className="stat-card__icon" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <p className="stat-card__value">{value}</p>
      <p className="stat-card__label">{label}</p>
    </article>
  );
}
