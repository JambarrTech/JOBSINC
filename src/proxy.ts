import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE = 'jobsinc_session';

const PROTECTED_PREFIXES = ['/candidat', '/entreprise', '/admin'];
const ADMIN_LOGIN = '/admin/connexion';
const LOGIN = '/connexion';

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/**
 * Garde de premier niveau (défense en profondeur).
 * Vérifie uniquement la présence du cookie de session pour les espaces privés.
 * Les contrôles d'autorisation réels (rôle/statut/expiration) restent côté serveur
 * dans les layouts et les Route Handlers.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isProtectedPath(pathname)) return NextResponse.next();
  if (pathname === ADMIN_LOGIN) return NextResponse.next();

  const hasSession = request.cookies.has(SESSION_COOKIE);
  if (hasSession) return NextResponse.next();

  const loginUrl = new URL(pathname.startsWith('/admin') ? ADMIN_LOGIN : LOGIN, request.url);
  loginUrl.searchParams.set('next', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/candidat/:path*', '/entreprise/:path*', '/admin/:path*'],
};
