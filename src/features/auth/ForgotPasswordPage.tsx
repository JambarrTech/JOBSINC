import { ForgotPasswordForm } from './ForgotPasswordForm';
import { PageContainer } from '@/components/ui';

export function ForgotPasswordPage() {
  return (
    <>
    <PageContainer
      as="section"
      style={{ paddingTop: 'clamp(32px, 6vw, 56px)', display: 'flex', justifyContent: 'center' }}
    >
        <div style={{ width: '100%', maxWidth: 440 }}>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800 }}>
            Mot de passe oublié
          </h1>
          <p className="text-muted" style={{ marginTop: 8 }}>
            Indiquez votre adresse e-mail. Un lien vous permet de choisir un nouveau mot de passe.
            En développement, le lien s’affiche directement après l’envoi.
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
            <ForgotPasswordForm />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
