import Link from 'next/link';
import { routes } from '@/lib/routes';
import { PageContainer } from '@/components/ui';
import { ResetPasswordForm } from './ResetPasswordForm';

export function ResetPasswordPage({ token }: { token?: string }) {
  return (
    <PageContainer
      as="section"
      style={{
        paddingTop: 'clamp(32px, 6vw, 56px)',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: '100%', maxWidth: 440 }}>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>
          Nouveau mot de passe
        </h1>
        <p className="text-muted" style={{ marginTop: 8 }}>
          Choisissez un mot de passe d’au moins 8 caractères. Toutes vos sessions ouvertes seront
          fermées.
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
          {token ? (
            <ResetPasswordForm token={token} />
          ) : (
            <div>
              <p role="alert">
                Ce lien est incomplet ou invalide. Demandez un nouveau lien de réinitialisation.
              </p>
              <Link
                href={routes.forgotPassword}
                style={{ display: 'inline-block', marginTop: 16, textDecoration: 'underline' }}
              >
                Demander un nouveau lien
              </Link>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
