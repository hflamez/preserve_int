export const routes = {
  home: '/',
  testimonies: '/#testimonies',
  shareTestimony: '/share-testimony',
  about: '/about',
  work: '/our-work',
  projectPreserve: '/our-work/project-preserve',
  berlin: '/projects/berlin',
  berlinApply: '/projects/berlin#apply',
  gallery: '/gallery',
  join: '/join',
  joinRoles: '/join#roles',
  joinApplication: '/join#application',
  give: '/give',
  contact: '/contact',
  admin: '/admin',
  adminGallery: '/admin/gallery',
  adminSignIn: '/admin/sign-in',
} as const;

type NavLink = { label: string; href: string };

export const mainNavigation: NavLink[] = [
  { label: 'Home', href: routes.home },
  { label: 'About', href: routes.about },
  { label: 'Our Work', href: routes.work },
  { label: 'Gallery', href: routes.gallery },
  { label: 'Join the Mission', href: routes.join },
  { label: 'Give', href: routes.give },
  { label: 'Contact', href: routes.contact },
];

export const footerNavigation: { title: string; links: NavLink[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: routes.about },
      { label: 'Our Work', href: routes.work },
      { label: 'Gallery', href: routes.gallery },
      { label: 'Testimonies', href: routes.testimonies },
      { label: 'Share your testimony', href: routes.shareTestimony },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Join the Mission', href: routes.join },
      { label: 'Apply to Project: Preserve Berlin', href: routes.berlin },
      { label: 'Give', href: routes.give },
      { label: 'Contact', href: routes.contact },
    ],
  },
];
