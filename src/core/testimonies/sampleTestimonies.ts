import type { Testimony } from './testimony';

const DAY_MS = 24 * 60 * 60 * 1000;
const daysAgo = (days: number): string => new Date(Date.now() - days * DAY_MS).toISOString();

const sampleVideo = (id: string) => ({
  kind: 'link' as const,
  url: `https://youtube.com/watch?v=${id}`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
});

const base = { isAnonymous: false, place: '[City]', video: null, hasPermission: true, isUnread: false };

/** Development only, so the dashboard has something to show. */
export const createSampleTestimonies = (): Testimony[] => [
  {
    ...base,
    id: 'sample-a',
    name: 'Sample submitter A',
    email: 'sample.a@example.com',
    source: 'Outreach',
    text: '[Sample video testimony. The admin sees the submitter’s note and the video link here.]',
    video: sampleVideo('sample1'),
    status: 'featured',
    submittedAt: daysAgo(40),
  },
  {
    ...base,
    id: 'sample-b',
    name: 'Sample submitter B',
    email: 'sample.b@example.com',
    source: 'Training',
    text: '[Sample written testimony from a training participant, two to four lines long.]',
    status: 'approved',
    submittedAt: daysAgo(21),
  },
  {
    ...base,
    id: 'sample-c',
    name: 'Sample submitter C',
    email: 'sample.c@example.com',
    source: 'Outreach',
    text: '[Sample video testimony from an outreach.]',
    video: sampleVideo('sample3'),
    status: 'approved',
    submittedAt: daysAgo(14),
  },
  {
    ...base,
    id: 'sample-d',
    name: 'Sample submitter D',
    email: 'sample.d@example.com',
    source: 'Project Preserve Berlin',
    text: '[Sample written testimony waiting for review.]',
    status: 'pending',
    submittedAt: daysAgo(3),
  },
  {
    ...base,
    id: 'sample-e',
    name: 'Sample submitter E',
    email: 'sample.e@example.com',
    source: 'Other',
    text: '[Sample testimony submitted without permission to share. It can be read but never goes on the site.]',
    hasPermission: false,
    status: 'pending',
    submittedAt: daysAgo(2),
  },
  {
    ...base,
    id: 'sample-f',
    name: 'Sample submitter F',
    email: 'sample.f@example.com',
    source: 'Outreach',
    text: '[Sample submission that was rejected, e.g. spam or off-topic.]',
    status: 'rejected',
    submittedAt: daysAgo(9),
  },
];
