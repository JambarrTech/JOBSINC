import { PageFrame } from '@/components/layout';
import { CardsLoading, PageContainer } from '@/components/ui';

export default function Loading() {
  return (
    <PageFrame>
      <PageContainer style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div style={{ display: 'grid', gap: 10, maxWidth: 420 }}>
          <div className="skeleton skeleton-line--lg" style={{ height: 32, width: '70%' }} />
          <div className="skeleton skeleton-line" style={{ width: '90%' }} />
        </div>
        <CardsLoading count={6} label="Chargement du contenu..." />
      </PageContainer>
    </PageFrame>
  );
}
