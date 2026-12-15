import 'server-only';
import { createHash, randomBytes } from 'node:crypto';

export const SESSION_COOKIE = 'jobsinc_session';
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Jeton opaque aléatoire (jamais stocké en clair en base). */
export function createToken(): string {
  return randomBytes(32).toString('base64url');
}

/** Empreinte SHA-256 d'un jeton de session ou de réinitialisation. */
export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
