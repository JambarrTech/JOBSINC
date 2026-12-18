import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { homeForUser } from '@/lib/auth/types';
import { PageContainer } from '@/components/ui';
import { CandidateSignupForm, CompanySignupForm } from './SignupForms';

export async function SignupPage() {
  const user = await getSession();
  if (user) redirect(user.role === 'ADMIN' ? '/' : homeForUser(user));

  return (
    <>
      <PageContainer as="section" style={{ paddingTop: 'clamp(32px, 6vw, 48px)' }}>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>Créer un compte</h1>
        <p className="text-muted" style={{ marginTop: 12, fontSize: 18 }}>
          Choisissez votre profil. Vous arrivez ensuite directement dans votre espace.
        </p>
        <div
          style={{
            marginTop: 32,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(20px, 4vw, 32px)',
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              flex: '1 1 280px',
              border: '2px solid var(--color-border)',
              borderRadius: 16,
              padding: 'clamp(20px, 5vw, 32px)',
              boxSizing: 'border-box',
            }}
          >
            <h2 style={{ fontSize: 26, fontWeight: 700 }}>Je cherche un emploi ou un stage</h2>
            <CandidateSignupForm />
          </div>
          <div
            style={{
              flex: '1 1 280px',
              border: '2px solid var(--color-primary)',
              borderRadius: 16,
              padding: 'clamp(20px, 5vw, 32px)',
              boxSizing: 'border-box',
            }}
          >
            <h2 style={{ fontSize: 26, fontWeight: 700 }}>Je recrute</h2>
            <CompanySignupForm />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
