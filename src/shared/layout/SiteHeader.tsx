import Link from 'next/link';
import type { FC } from 'react';
import { routes } from '@/shared/config/routes';
import { ButtonLink } from '@/shared/ui/Button';
import { ShieldIcon } from '@/shared/ui/icons';
import { Container } from '@/shared/ui/Section';
import { ScrollProgress } from './ScrollProgress';
import styles from './SiteHeader.module.css';
import { SiteMenu } from './SiteMenu';

export const SiteHeader: FC = () => {
  return (
    <header data-tone="dark" className={styles.header}>
      <Container className={styles.bar}>
        <Link href={routes.home} className={styles.brand} aria-label="Project Preserve Institute, home">
          <ShieldIcon />
          <span className={styles.name}>
            Project Preserve <span>Institute</span>
          </span>
        </Link>
        <div className={styles.actions}>
          <ButtonLink href={routes.give} variant="gold" size="compact" className={styles.give}>
            Give
          </ButtonLink>
          <SiteMenu />
        </div>
      </Container>
      <ScrollProgress />
    </header>
  );
};
