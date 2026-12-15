import type { BadgeTone } from '@/components/ui';

/** Initiales affichées dans les pastilles (2 lettres maximum). */
export function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0]}${parts[parts.length - 1]![0]}`.toUpperCase();
}

const shortDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
const longDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function formatDate(value: Date | string): string {
  return shortDate.format(new Date(value));
}

export function formatDateLong(value: Date | string): string {
  return longDate.format(new Date(value));
}

export function formatDateInput(value: Date | string): string {
  return new Date(value).toISOString().slice(0, 10);
}

/** « il y a 2 jours », « hier », « il y a 3 h »… */
export function relativeTime(value: Date | string): string {
  const date = new Date(value);
  const diff = Date.now() - date.getTime();

  if (diff < 60_000) return "à l'instant";

  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `il y a ${minutes} min`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `il y a ${hours} h`;

  const days = Math.floor(hours / 24);
  if (days === 1) return 'hier';
  if (days < 7) return `il y a ${days} jours`;

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `il y a ${weeks} semaine${weeks > 1 ? 's' : ''}`;

  return formatDate(date);
}

export const offerTypeLabels: Record<string, string> = {
  EMPLOI: 'Emploi',
  STAGE: 'Stage',
  ALTERNANCE: 'Alternance',
  FREELANCE: 'Freelance',
};

export const applicationStatusLabels: Record<string, string> = {
  SENT: 'Envoyée',
  REVIEWING: 'En cours d’examen',
  INTERVIEW: 'Entretien prévu',
  HIRED: 'Retenue',
  REJECTED: 'Refusée',
};

export const applicationStatusTones: Record<string, BadgeTone> = {
  SENT: 'neutral',
  REVIEWING: 'soft',
  INTERVIEW: 'solid',
  HIRED: 'solid',
  REJECTED: 'dark',
};

export const companyStatusLabels: Record<string, string> = {
  PENDING: 'En attente',
  VERIFIED: 'Validée',
  REJECTED: 'Refusée',
};

export const companyStatusTones: Record<string, BadgeTone> = {
  PENDING: 'soft',
  VERIFIED: 'solid',
  REJECTED: 'dark',
};

export const postCategoryLabels: Record<string, string> = {
  FORUM: 'Forum',
  PROJECT: 'Projet',
  QUESTION: 'Question',
  HACKATHON: 'Hackathon',
};

export const activityTypeLabels: Record<string, string> = {
  ATELIER: 'Atelier',
  FORMATION: 'Formation',
  JOB_DATING: 'Job dating',
  HACKATHON: 'Hackathon',
};

export const roleLabels: Record<string, string> = {
  CANDIDATE: 'Candidat',
  COMPANY: 'Entreprise',
  ADMIN: 'Administrateur',
};
