import type { Faq } from '@/data/home';

export function FaqItem({ answer, question }: Faq) {
  return (
    <div style={{ borderTop: '1px solid var(--color-border)', padding: '20px 0' }}>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>{question}</h3>
      <p style={{ marginTop: 6, color: 'var(--color-muted)' }}>{answer}</p>
    </div>
  );
}
