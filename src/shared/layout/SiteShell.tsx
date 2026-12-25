import type { FC, ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

type SiteShellProps = { children: ReactNode };

/** Header and footer around every public page. The admin dashboard has its own shell. */
export const SiteShell: FC<SiteShellProps> = ({ children }) => {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
};
