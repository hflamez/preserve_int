type SocialProfile = {
  network: string;
  name: string;
  /** Rendered as plain text until a URL is provided. */
  url?: string;
};

const socialProfiles: SocialProfile[] = [
  { network: 'Instagram', name: 'Project Preserve Institute' },
  { network: 'YouTube', name: '[channel name]' },
];

export const site = {
  name: 'Project Preserve Institute',
  tagline: 'Sharing the Gospel of Jesus Christ and equipping others to do the same.',
  email: 'admin@projectpreserveinstitute.org',
  copyrightYear: 2027,
  verse: {
    text: '“You are the salt of the earth. But if the salt loses its saltiness, how can it be made salty again?…”',
    reference: 'Matthew 5:13',
  },
  socialProfiles,
};
