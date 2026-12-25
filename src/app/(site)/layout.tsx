import type { ReactNode } from 'react';
import { SiteShell } from '@/shared/layout/SiteShell';

type SiteLayoutProps = { children: ReactNode };

const SiteLayout = ({ children }: SiteLayoutProps) => {
  return <SiteShell>{children}</SiteShell>;
};

export default SiteLayout;
