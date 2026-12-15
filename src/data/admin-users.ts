import type { BadgeTone } from '@/components/ui/Badge';

export interface ActionLink {
  label: string;
  href: string;
}

export interface CompanyUserAccount {
  initials: string;
  name: string;
  city: string;
  joinedAt: string;
  offers: string | number;
}

export interface CandidateAccount {
  initials: string;
  name: string;
  city: string;
  joinedAt: string;
  applications: string | number;
  status: string;
  tone: BadgeTone;
  primary: ActionLink;
  secondary: ActionLink;
}

export const companyAccounts: CompanyUserAccount[] = [];
export const candidateAccounts: CandidateAccount[] = [];
