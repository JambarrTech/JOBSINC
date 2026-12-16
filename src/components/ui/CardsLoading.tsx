export function CardSkeleton() {
  return (
    <li className="listing-card" aria-hidden="true">
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div
          className="skeleton"
          style={{ width: 48, height: 48, borderRadius: 12, flex: 'none' }}
        />
        <div style={{ flex: 1, display: 'grid', gap: 8 }}>
          <div className="skeleton skeleton-line" style={{ width: '55%' }} />
          <div className="skeleton skeleton-line--sm skeleton" />
        </div>
        <div className="skeleton skeleton-pill" style={{ width: 72 }} />
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <div className="skeleton skeleton-line--lg skeleton" style={{ width: '90%' }} />
        <div className="skeleton skeleton-line--lg skeleton" style={{ width: '60%' }} />
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <div className="skeleton skeleton-line--sm skeleton" style={{ width: 90 }} />
        <div className="skeleton skeleton-line--sm skeleton" style={{ width: 70 }} />
        <div className="skeleton skeleton-line--sm skeleton" style={{ width: 80 }} />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <div className="skeleton skeleton-pill" />
        <div className="skeleton skeleton-pill" style={{ width: 72 }} />
      </div>
      <div
        style={{
          marginTop: 'auto',
          paddingTop: 14,
          borderTop: '1px solid #F0EEEC',
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div className="skeleton" style={{ width: 44, height: 44, borderRadius: 10 }} />
          <div className="skeleton skeleton-line--sm skeleton" style={{ width: 90 }} />
        </div>
        <div className="skeleton" style={{ width: 120, height: 44, borderRadius: 8 }} />
      </div>
    </li>
  );
}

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
      <ul className="card-grid" aria-hidden="true" style={{ marginTop: 24 }}>
        {Array.from({ length: count }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </ul>
    </div>
  );
}
