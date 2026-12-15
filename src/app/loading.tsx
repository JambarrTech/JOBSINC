import { PageFrame } from '@/components/layout';

export default function Loading() {
  return (
    <PageFrame>
      <div className="container status-page" role="status" aria-live="polite">
        <span className="status-page__spinner" aria-hidden="true" />
        <p className="text-muted">Chargement…</p>
      </div>
    </PageFrame>
  );
}
