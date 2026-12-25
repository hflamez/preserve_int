import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';

export const marqueeWords = ['Equip', 'Stir', 'Release', 'Preserve'];

export const purposeStatements = [
  {
    title: 'Our mission',
    text: 'Share the Gospel of Jesus Christ and equip others to do the same.',
  },
  {
    title: 'Our vision',
    text: 'For believers to step into their calling as the Salt of the Earth and for all nations to receive abundant life, preserved by the knowledge and acceptance of Jesus Christ.',
  },
];

export const workPreviews = [
  {
    href: routes.work,
    image: images.training,
    imageAlt: 'A training session',
    eyebrow: 'Equip · Stir · Release',
    title: 'Evangelism Training',
    text: 'Biblical teachings, practical workshops, and prayer.',
  },
  {
    href: routes.projectPreserve,
    image: images.street,
    imageAlt: 'Two people talking on a city street',
    eyebrow: 'Project Preserve',
    title: 'International Outreach Program',
    text: 'A 1–2 week mission partnering with local believers to proclaim the Gospel in a host nation.',
  },
];

export const featuredProject = {
  title: 'Project: Preserve Berlin',
  text: 'Project Preserve is heading to Berlin! Come take the preserving message of Jesus Christ to the streets of Germany. Serve, pray, and share the Gospel alongside a committed team. With many roles available, there’s a place for you. Click for more info and apply here.',
  facts: [
    { label: 'Dates', value: 'Aug 4 – Aug 11, 2027' },
    { label: 'Location', value: 'Berlin, Germany' },
    { label: 'Apply by', value: 'January 31, 2027' },
  ],
};

export const partnerOptions = [
  {
    href: routes.joinApplication,
    image: images.worship,
    title: 'Join the Mission',
    text: 'Serve with Project Preserve Institute through creative, administrative, prayer and outreach roles.',
    action: 'Apply to serve',
  },
  {
    href: routes.give,
    image: images.outreach,
    title: 'Give to the Mission',
    text: 'Every contribution trains believers, funds outreaches, and sends workers to share the Gospel.',
    action: 'Give',
  },
];
