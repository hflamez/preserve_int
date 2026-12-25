import type { Metadata } from 'next';
import { ApplySection, BerlinHero, ProjectDetails } from '@/features/berlin';

export const metadata: Metadata = {
  title: 'Project: Preserve Berlin',
  description: 'Join our outreach in Berlin, Germany, August 4 – 11, 2027. Apply by January 31, 2027.',
};

const BerlinPage = () => {
  return (
    <>
      <BerlinHero />
      <ProjectDetails />
      <ApplySection />
    </>
  );
};

export default BerlinPage;
