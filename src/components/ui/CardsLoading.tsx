export function CardsLoading({
  count = 6,
  label = 'Chargement...',
}: {
  count?: number;
  label?: string;
}) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <p className="sr-only">{label}</p>
      <ul className="cards-loading-grid" aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i} className="card skeleton-card">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div className="skeleton skeleton-avatar" />
              <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                <div className="skeleton skeleton-line--lg skeleton" />
                <div className="skeleton skeleton-line--sm" />
              </div>
            </div>
            <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line" style={{ width: '85%' }} />
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 8 }}>
              <div className="skeleton skeleton-pill" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
