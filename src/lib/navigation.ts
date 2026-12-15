import { routes } from './routes';

export interface NavItem {
  label: string;
  href: string;
  /** Préfixes d'URL pour lesquels le lien est marqué comme page courante. */
  matches: readonly string[];
}

/** Navigation du site public (visiteurs). */
export const visitorNav: NavItem[] = [
  { label: 'Accueil', href: routes.home, matches: [routes.home] },
  { label: 'Offres', href: routes.offers, matches: [routes.offers] },
  { label: 'Employabilité', href: routes.employability, matches: [routes.employability] },
  { label: 'Communauté', href: routes.community, matches: [routes.community] },
  { label: 'Entreprises', href: routes.enterprises, matches: [routes.enterprises] },
];

const sharedSections: NavItem[] = [
  { label: 'Accueil', href: routes.home, matches: [routes.home] },
  { label: 'Offres', href: routes.offers, matches: [routes.offers] },
  { label: 'Employabilité', href: routes.employability, matches: [routes.employability] },
  { label: 'Communauté', href: routes.community, matches: [routes.community] },
];

/** Navigation des espaces connectés : « Mon espace » est actif sur tout le segment. */
export const candidateNav: NavItem[] = [
  { label: 'Mon espace', href: routes.candidate.dashboard, matches: ['/candidat'] },
  ...sharedSections,
];
export const companyNav: NavItem[] = [
  { label: 'Mon espace', href: routes.company.dashboard, matches: ['/entreprise'] },
  ...sharedSections,
];

export type AdminCountKey = 'companies' | 'listings' | 'community';
export type AdminCounts = Partial<Record<AdminCountKey, number>>;

export interface AdminNavItem {
  label: string;
  href: string;
  /** Clé du compteur affiché à droite (éléments à traiter). */
  countKey?: AdminCountKey;
  exact?: boolean;
}

export const adminNav: AdminNavItem[] = [
  { label: 'Tableau de bord', href: routes.admin.dashboard, exact: true },
  { label: 'Entreprises', href: routes.admin.companies, countKey: 'companies' },
  { label: 'Utilisateurs', href: routes.admin.users },
  { label: 'Offres et activités', href: routes.admin.listings, countKey: 'listings' },
  { label: 'Communauté', href: routes.admin.community, countKey: 'community' },
  { label: 'Paramètres', href: routes.admin.settings },
];

/** Vrai si `pathname` correspond à `prefix` (ou à l'une de ses sous-pages). */
export function isActivePath(pathname: string, prefix: string, exact = false): boolean {
  if (exact) return pathname === prefix;
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}
