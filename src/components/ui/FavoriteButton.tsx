'use client';

import { useState } from 'react';

export function FavoriteButton({ offerId }: { offerId: string }) {
  const [saved, setSaved] = useState(false);
  const key = `jobsinc:favorite:${offerId}`;

  function toggle() {
    const next = !saved;
    setSaved(next);
    try {
      if (next) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch {}
  }

  return (
    <button
      type="button"
      className={`favorite-button${saved ? ' is-saved' : ''}`}
      aria-label={saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={saved}
      onClick={toggle}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s-8-4.7-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 11c0 5.3-8 10-8 10Z" />
      </svg>
    </button>
  );
}
