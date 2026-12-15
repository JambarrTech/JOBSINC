/** Types partagés entre le serveur et les composants clients. */
export type UserRole = 'CANDIDATE' | 'COMPANY' | 'ADMIN';
export type CompanyStatus = 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface SessionCompany {
  id: string;
  name: string;
  status: CompanyStatus;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  initials: string;
  city: string | null;
  headline: string | null;
  company: SessionCompany | null;
}

/** Destination naturelle après connexion ou en cas d'accès refusé. */
export function homeForUser(user: Pick<SessionUser, 'role' | 'company'>): string {
  if (user.role === 'ADMIN') return '/admin';
  if (user.role === 'COMPANY') {
    return user.company?.status === 'VERIFIED' ? '/entreprise' : '/inscription/en-attente';
  }
  return '/candidat';
}
