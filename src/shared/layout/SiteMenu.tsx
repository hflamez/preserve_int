'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, type FC } from 'react';
import { mainNavigation, routes } from '@/shared/config/routes';
import { site } from '@/shared/config/site';
import { IconButton } from '@/shared/ui/IconButton';
import { CloseIcon, MenuIcon } from '@/shared/ui/icons';
import { Container } from '@/shared/ui/Section';
import { Eyebrow, Verse } from '@/shared/ui/Typography';
import styles from './SiteMenu.module.css';
import { SocialLink } from './SocialLink';

const isActive = (href: string, pathname: string): boolean =>
  href === routes.home ? pathname === href : pathname.startsWith(href);

export const SiteMenu: FC = () => {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <IconButton label="Open menu" aria-haspopup="dialog" onClick={openMenu}>
        <MenuIcon />
      </IconButton>
      <dialog ref={dialogRef} data-tone="dark" aria-label="Menu" className={styles.menu}>
        <Container className={styles.bar}>
          <Eyebrow>Menu</Eyebrow>
          <IconButton label="Close menu" onClick={closeMenu}>
            <CloseIcon />
          </IconButton>
        </Container>
        <Container className={styles.content}>
          <nav aria-label="Main menu" className={styles.nav}>
            {mainNavigation.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href, pathname) ? 'page' : undefined}
                onClick={closeMenu}
              >
                {label}
              </Link>
            ))}
          </nav>
          <aside className={styles.aside}>
            <Verse reference={site.verse.reference}>{site.verse.text}</Verse>
            <p className={styles.social}>
              {site.socialProfiles.map(({ network, url }) => (
                <SocialLink key={network} url={url}>
                  {network}
                </SocialLink>
              ))}
            </p>
          </aside>
        </Container>
      </dialog>
    </>
  );
};
