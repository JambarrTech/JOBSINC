import Link from 'next/link';
import { redirect } from 'next/navigation';
import { routes } from '@/lib/routes';
import { getSession } from '@/lib/auth/session';
import { Badge } from '@/components/ui';
import { PageContainer } from '@/components/ui';
import { LoginForm } from '@/features/auth/LoginForm';

export async function AdminLoginPage() {
  const user = await getSession();
  if (user?.role === 'ADMIN') redirect(routes.admin.dashboard);

  return (
    <>
    <PageContainer
      as="section"
      style={{ paddingTop: 'clamp(32px, 6vw, 64px)', display: 'flex', justifyContent: 'center' }}
    >
        <div style={{ width: '100%', maxWidth: 440 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 22,
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 6,
                background: 'var(--color-primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              J
            </span>
            JobsInc
          </div>
          <div style={{ marginTop: 32 }}>
            <Badge tone="soft">Accès réservé</Badge>
          </div>
          <h1 style={{ fontSize: 'clamp(26px, 5vw, 36px)', fontWeight: 800, marginTop: 12 }}>
            Administration
          </h1>
          <p className="text-muted" style={{ marginTop: 8 }}>
            Cette application est réservée aux administrateurs de la plateforme.
          </p>
          <div
            style={{
              marginTop: 24,
              border: '1px solid var(--color-border)',
              borderRadius: 12,
              padding: 'clamp(20px, 5vw, 32px)',
              boxSizing: 'border-box',
            }}
          >
            <LoginForm adminOnly />
          </div>
          <p style={{ marginTop: 20 }}>
            <Link
              href={routes.home}
              style={{
                color: 'var(--color-primary-dark)',
                fontWeight: 600,
                textDecoration: 'underline',
              }}
            >
              Retour au site JobsInc
            </Link>
          </p>
        </div>
      </PageContainer>
    </>
  );
}
