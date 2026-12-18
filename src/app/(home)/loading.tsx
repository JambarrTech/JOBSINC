import { CardsLoading, PageContainer } from '@/components/ui';

export default function Loading() {
  return (
    <PageContainer style={{ paddingTop: 32, paddingBottom: 32 }}>
      <div style={{ display: 'grid', gap: 10, maxWidth: 520 }}>
        <div className="skeleton skeleton-line--lg" style={{ height: 38, width: '75%' }} />
        <div className="skeleton skeleton-line" style={{ width: '90%' }} />
        <div className="skeleton skeleton-line" style={{ width: '65%' }} />
      </div>
      <CardsLoading count={3} label="Chargement de l'accueil..." />
    </PageContainer>
  );
}
