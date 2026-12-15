import { Monogram } from '@/components/ui';
import type { Step } from '@/data/home';

export function StepItem({ text, number }: Step & { number: number }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <Monogram style={{ width: 36, height: 36, borderRadius: 999, fontSize: 18 }}>
        {number}
      </Monogram>
      <p style={{ paddingTop: 4 }}>{text}</p>
    </div>
  );
}
