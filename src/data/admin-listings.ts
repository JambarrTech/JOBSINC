import type { BadgeTone } from '@/components/ui/Badge';

export interface ActionLink {
  label: string;
  href: string;
}

export interface OfferListing {
  title: string;
  company: string;
  initial: string;
  type: string;
  date: string;
  applications: string | number;
  status: string;
  tone: BadgeTone;
  primary: ActionLink;
  secondary: ActionLink;
}

export interface ActivityListing {
  title: string;
  host: string;
  initial: string;
  type: string;
  date: string;
  registrations: string | number;
  status: string;
  tone: BadgeTone;
}

export const offerListings: OfferListing[] = [];
export const activityListings: ActivityListing[] = [];
