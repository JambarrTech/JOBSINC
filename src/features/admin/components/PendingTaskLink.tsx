import Link from 'next/link';
import { Badge } from '@/components/ui';
import type { PendingTask } from '@/data/admin-dashboard';

export function PendingTaskLink({ count, href, label }: PendingTask) {
  return (
    <Link
      href={href}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        minHeight: 44,
        borderTop: '1px solid var(--color-border)',
        paddingTop: 12,
        marginTop: 12,
        fontWeight: 500,
      }}
    >
      <span>{label}</span>
      <Badge tone="solid">{count}</Badge>
    </Link>
  );
}
