import type { ReactNode } from 'react';
import { InitiativeNav } from '@/features/work';
import { PageHeader } from '@/shared/layout/PageHeader';

type OurWorkLayoutProps = { children: ReactNode };

const OurWorkLayout = ({ children }: OurWorkLayoutProps) => {
  return (
    <>
      <PageHeader eyebrow="Our work" title="How the mission moves" />
      <InitiativeNav />
      {children}
    </>
  );
};

export default OurWorkLayout;
