import type { CSSProperties, ReactNode } from 'react';

/** Libellé + contrôle de formulaire (`<input className="input" />`, `<select>`, `<textarea>`). */
export function Field({
  label,
  style,
  children,
}: {
  label: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <label className="field" style={style}>
      {label}
      {children}
    </label>
  );
}
