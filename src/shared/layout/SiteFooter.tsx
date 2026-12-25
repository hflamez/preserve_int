import Link from 'next/link';
import type { FC } from 'react';
import { footerNavigation, routes } from '@/shared/config/routes';
import { site } from '@/shared/config/site';
import { Container } from '@/shared/ui/Section';
import styles from './SiteFooter.module.css';
import { SocialLink } from './SocialLink';

export const SiteFooter: FC = () => {
  return (
    <footer className={styles.footer}>
      <Container className={styles.content}>
        <div className={styles.columns}>
          <div className={styles.column}>
            <span className={styles.brand}>
              Project Preserve <span>Institute</span>
            </span>
            <p>{site.tagline}</p>
          </div>
          {footerNavigation.map(({ title, links }) => (
            <nav key={title} aria-label={title} className={styles.column}>
              <h2 className={styles.title}>{title}</h2>
              {links.map(({ label, href }) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
          <div className={styles.column}>
            <h2 className={styles.title}>Connect</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.socialProfiles.map(({ network, name, url }) => (
              <SocialLink key={network} url={url}>
                {network}: {name}
              </SocialLink>
            ))}
          </div>
        </div>
        <div className={styles.base}>
          <span>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </span>
          <span>
            Privacy · Terms · <Link href={routes.admin}>Admin</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
};
