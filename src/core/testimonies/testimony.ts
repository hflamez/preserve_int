export const testimonySources = ['Outreach', 'Training', 'Project Preserve Berlin', 'Other'] as const;
export type TestimonySource = (typeof testimonySources)[number];

export const testimonyStatuses = ['pending', 'approved', 'featured', 'rejected'] as const;
export type TestimonyStatus = (typeof testimonyStatuses)[number];

export const MAX_VIDEO_MB = 200;
export const MAX_VIDEO_BYTES = MAX_VIDEO_MB * 1024 * 1024;

/** Accepted upload types and the extension each is stored with. */
export const videoExtensions = new Map([
  ['video/mp4', 'mp4'],
  ['video/quicktime', 'mov'],
]);

export type TestimonyVideo =
  | { kind: 'link'; url: string; embedUrl: string }
  | { kind: 'file'; fileName: string; originalName: string; contentType: string };

export type Testimony = {
  id: string;
  name: string;
  /** Private: only the admin dashboard may show it. */
  email: string;
  isAnonymous: boolean;
  place: string;
  source: TestimonySource;
  text: string;
  video: TestimonyVideo | null;
  hasPermission: boolean;
  status: TestimonyStatus;
  submittedAt: string;
  isUnread: boolean;
};

export const isPublished = ({ hasPermission, status }: Testimony): boolean =>
  hasPermission && (status === 'approved' || status === 'featured');

/** Nothing goes public without the submitter's permission. */
export const canSetStatus = ({ hasPermission }: Testimony, status: TestimonyStatus): boolean =>
  hasPermission || status === 'pending' || status === 'rejected';

export const publicName = ({ isAnonymous, name }: Testimony): string => (isAnonymous ? 'Anonymous' : name);

export const uploadedVideoUrl = (id: string): string => `/api/testimonies/${id}/video`;

export const byNewest = (a: Testimony, b: Testimony): number => b.submittedAt.localeCompare(a.submittedAt);

export const byFeaturedThenNewest = (a: Testimony, b: Testimony): number =>
  Number(b.status === 'featured') - Number(a.status === 'featured') || byNewest(a, b);
