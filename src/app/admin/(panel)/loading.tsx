import { CardsLoading } from '@/components/ui';

export default function Loading() {
  return (
    <div>
      <div style={{ display: 'grid', gap: 10, maxWidth: 360, marginBottom: 8 }}>
        <div className="skeleton skeleton-line--lg" style={{ height: 32, width: '70%' }} />
        <div className="skeleton skeleton-line" style={{ width: '90%' }} />
      </div>
      <CardsLoading count={4} label="Chargement du panneau admin..." />
    </div>
  );
}
