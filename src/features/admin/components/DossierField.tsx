export function DossierField({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: '12px 0', borderTop: '1px solid var(--color-border)' }}>
      <p className="text-muted" style={{ fontSize: 13 }}>
        {label}
      </p>
      <p style={{ fontWeight: 500, marginTop: 2, whiteSpace: 'pre-wrap' }}>{value || '—'}</p>
    </div>
  );
}
