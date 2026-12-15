import Link from 'next/link';
import { routes } from '@/lib/routes';
import { Button, Pill } from '@/components/ui';
import type { ReportedPost } from '@/data/admin-community';

export function ReportedPostRow({
  author,
  authorName,
  category,
  date,
  reports,
  title,
}: ReportedPost) {
  return (
    <tr>
      <td>
        <div>
          <Link href={routes.community} style={{ fontWeight: 600, display: 'block' }}>
            {title}
          </Link>
          <p className="text-muted" style={{ fontSize: 13 }}>
            {author}
          </p>
        </div>
      </td>
      <td>{authorName}</td>
      <td>
        <Pill>{category}</Pill>
      </td>
      <td>{reports}</td>
      <td>{date}</td>
      <td style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
          <Button href={routes.admin.community} size="sm">
            Conserver
          </Button>
          <Button href={routes.admin.community} variant="outline" size="sm">
            Supprimer
          </Button>
        </div>
      </td>
    </tr>
  );
}
