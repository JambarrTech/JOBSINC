import type { BadgeTone } from '@/components/ui/Badge';

export interface CompanyAccount {
  initials: string;
  name: string;
  city: string;
  date: string;
  status: string;
  tone: BadgeTone;
  actionLabel: string;
}

export const companyAccounts: CompanyAccount[] = [];
