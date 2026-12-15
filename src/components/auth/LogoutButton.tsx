'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui';

export function LogoutButton({
  redirectTo = '/',
  variant = 'outline',
  size = 'sm',
  label = 'Se déconnecter',
}: {
  redirectTo?: string;
  variant?: 'solid' | 'outline';
  size?: 'md' | 'sm';
  label?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setLoading(false);
      router.replace(redirectTo);
      router.refresh();
    }
  }

  return (
    <Button variant={variant} size={size} onClick={logout} disabled={loading} aria-busy={loading}>
      {loading ? 'Déconnexion…' : label}
    </Button>
  );
}
