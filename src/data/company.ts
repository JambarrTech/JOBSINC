import type { BadgeTone } from '@/components/ui/Badge';

export interface Applicant {
  initials: string;
  name: string;
  meta: string;
  status: string;
  tone: BadgeTone;
}

export interface ReceivedApplication {
  initials: string;
  name: string;
  meta: string;
  status: string;
  tone: BadgeTone;
}
