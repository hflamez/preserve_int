'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FC } from 'react';
import { routes } from '@/shared/config/routes';
import pillStyles from '@/shared/ui/pillTabs.module.css';
import { Container } from '@/shared/ui/Section';
import styles from './InitiativeNav.module.css';

const initiatives = [
  { label: 'Evangelism Training', href: routes.work },
  { label: 'Project Preserve', href: routes.projectPreserve },
];

export const InitiativeNav: FC = () => {
  const pathname = usePathname();

  return (
    <div className={styles.bar}>
      <Container>
        <nav aria-label="Initiatives" className={pillStyles.tabs}>
          {initiatives.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              scroll={false}
              data-instant
              aria-current={pathname === href ? 'page' : undefined}
              className={pillStyles.tab}
            >
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </div>
  );
};
