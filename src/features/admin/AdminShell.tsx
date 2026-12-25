import Link from 'next/link';
import type { FC, ReactNode } from 'react';
import { routes } from '@/shared/config/routes';
import { CalendarIcon, ChevronLeftIcon, MediaIcon, MessageIcon, PersonIcon, ShieldIcon } from '@/shared/ui/icons';
import styles from './AdminShell.module.css';
import { signOut } from './sessionActions';

type AdminShellProps = {
  current: 'testimonies' | 'gallery';
  pendingCount: number;
  children: ReactNode;
};

export const AdminShell: FC<AdminShellProps> = ({ current, pendingCount, children }) => {
  return (
    <div className={styles.shell}>
      <nav aria-label="Admin" className={styles.sidebar}>
        <p className={styles.brand}>
          <ShieldIcon size={26} />
          <span>PPI Admin</span>
        </p>
        <Link href={routes.admin} data-instant aria-current={current === 'testimonies' ? 'page' : undefined}>
          <MessageIcon />
          Testimonies
          <span className={styles.count} aria-label={`${pendingCount} pending`}>
            {pendingCount}
          </span>
        </Link>
        <Link href={routes.adminGallery} data-instant aria-current={current === 'gallery' ? 'page' : undefined}>
          <MediaIcon />
          Gallery &amp; videos
        </Link>
        {/* Planned sections, shown as in the design. */}
        <span className={styles.planned}>
          <CalendarIcon />
          Events
        </span>
        <span className={styles.planned}>
          <PersonIcon />
          Applications
        </span>
        <div className={styles.exits}>
          <Link href={routes.home}>
            <ChevronLeftIcon />
            View website
          </Link>
          <form action={signOut}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </nav>
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
};
