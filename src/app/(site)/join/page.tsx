import type { Metadata } from 'next';
import {
  ApplicationSection,
  JoinHero,
  NextStepsSection,
  RoleSelectionProvider,
  RolesSection,
} from '@/features/join';

export const metadata: Metadata = {
  title: 'Join the Mission',
  description: 'Explore volunteer roles with Project Preserve Institute and apply to serve.',
};

const JoinPage = () => {
  return (
    <RoleSelectionProvider>
      <JoinHero />
      <RolesSection />
      <NextStepsSection />
      <ApplicationSection />
    </RoleSelectionProvider>
  );
};

export default JoinPage;
