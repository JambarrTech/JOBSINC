import { routes } from '@/lib/routes';
import { Button, Pill } from '@/components/ui';

export interface HackathonCardData {
  title: string;
  details: string;
}

export function HackathonCard({ details, title }: HackathonCardData) {
  return (
    <div className="card" style={{ marginTop: 16 }}>
      <Pill style={{ alignSelf: 'flex-start' }}>Hackathon</Pill>
      <h3 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25, marginTop: 12 }}>{title}</h3>
      <p className="text-muted" style={{ marginTop: 4 }}>
        {details}
      </p>
      <div className="card__footer">
        <span className="text-muted" style={{ fontSize: 14 }}>
          Places limitées
        </span>
        <Button href={routes.employability} variant="outline" style={{ padding: '8px 16px' }}>
          Voir
        </Button>
      </div>
    </div>
  );
}
