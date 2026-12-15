import type { Metadata } from 'next';
import { ResetPasswordPage } from '@/features/auth/ResetPasswordPage';

export const metadata: Metadata = { title: 'Nouveau mot de passe' };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;
  const token = Array.isArray(params.token) ? params.token[0] : params.token;

  return <ResetPasswordPage token={token} />;
}
