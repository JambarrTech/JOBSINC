export interface Stat {
  label: string;
  value: string | number;
  hint: string;
  href: string;
}

export interface PendingTask {
  label: string;
  count: number | string;
  href: string;
}

export interface RecentSignup {
  kind: 'company' | 'candidate';
  initials: string;
  name: string;
  city: string;
  date: string;
}
