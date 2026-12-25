import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

type AdminLayoutProps = { children: ReactNode };

/** Access is checked in each page: a layout doesn't run again when moving between them. */
const AdminLayout = ({ children }: AdminLayoutProps) => children;

export default AdminLayout;
