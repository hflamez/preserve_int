import type { Testimony, TestimonySource, TestimonyStatus } from '@/core/testimonies/testimony';

export type StatusFilter = TestimonyStatus | 'all';

export type TestimonyFilters = {
  type: '' | 'written' | 'video';
  source: '' | TestimonySource;
  permission: '' | 'yes' | 'no';
  from: string;
  to: string;
  search: string;
};

export const NO_FILTERS: TestimonyFilters = { type: '', source: '', permission: '', from: '', to: '', search: '' };

export const statusLabels: Record<TestimonyStatus, string> = {
  pending: 'Pending review',
  approved: 'Approved',
  featured: 'Featured',
  rejected: 'Rejected',
};

const dayOf = ({ submittedAt }: Testimony): string => submittedAt.slice(0, 10);

/** Fixed locale and timezone, so the server and the browser print the same text. */
export const formatDay = (testimony: Testimony): string =>
  new Date(testimony.submittedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const matchesFilters = (testimony: Testimony, filters: TestimonyFilters): boolean => {
  const { type, source, permission, from, to, search } = filters;
  const { name, email, text, video, hasPermission } = testimony;
  const day = dayOf(testimony);

  return (
    (!type || (type === 'video') === (video !== null)) &&
    (!source || testimony.source === source) &&
    (!permission || (permission === 'yes') === hasPermission) &&
    (!from || day >= from) &&
    (!to || day <= to) &&
    [name, email, text].join(' ').toLowerCase().includes(search.trim().toLowerCase())
  );
};
