import type { Metadata } from 'next';
import { MessageSection, StatementsSection, StorySection, TeamSection } from '@/features/about';
import { PageHeader } from '@/shared/layout/PageHeader';

export const metadata: Metadata = {
  title: 'About',
  description: 'The story, mission, message and team behind Project Preserve Institute.',
};

const AboutPage = () => {
  return (
    <>
      <PageHeader eyebrow="About us" title="Who we are" />
      <StorySection />
      <StatementsSection />
      <MessageSection />
      <TeamSection />
    </>
  );
};

export default AboutPage;
