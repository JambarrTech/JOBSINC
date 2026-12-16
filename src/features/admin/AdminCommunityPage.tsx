import { db } from '@/lib/db';
import { Badge } from '@/components/ui';
import { formatDate, postCategoryLabels } from '@/lib/format';

export async function AdminCommunityPage() {
  const posts = await db().post.findMany({
    include: { author: { select: { name: true, role: true } } },
    orderBy: [{ reports: 'desc' }, { createdAt: 'desc' }],
    take: 100,
  });

  return (
    <>
      <div>
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>Communauté</h1>
        <p className="text-muted" style={{ marginTop: 4 }}>
          Publications des candidats et des entreprises.
        </p>
      </div>

      <div style={{ overflowX: 'auto', marginTop: 20 }}>
        <table className="data-table" style={{ minWidth: 900 }}>
          <thead>
            <tr>
              <th scope="col">Publication</th>
              <th scope="col">Auteur</th>
              <th scope="col">Catégorie</th>
              <th scope="col">Signalements</th>
              <th scope="col">Date</th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-muted">
                  Aucune publication.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id}>
                  <td style={{ fontWeight: 600 }}>{post.title}</td>
                  <td>{post.author.name}</td>
                  <td>{postCategoryLabels[post.category] ?? post.category}</td>
                  <td>{post.reports}</td>
                  <td>{formatDate(post.createdAt)}</td>
                  <td>
                    <Badge tone={post.status === 'PUBLISHED' ? 'solid' : 'dark'}>
                      {post.status === 'PUBLISHED' ? 'Publiée' : 'Masquée'}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
