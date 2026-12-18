import { CardsLoading, PageContainer } from '@/components/ui';

export default function Loading() {
  return (
    <PageContainer style={{ paddingTop: 32, paddingBottom: 32 }}>
      <div style={{ display: 'grid', gap: 10, maxWidth: 420 }}>
        <div className="skeleton skeleton-line--lg" style={{ height: 32, width: '55%' }} />
        <div className="skeleton skeleton-line" style={{ width: '80%' }} />
      </div>
      <CardsLoading count={6} label="Chargement de la communauté..." />
    </PageContainer>
  );
}
