import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { buttonClassName } from '@/shared/ui/Button';
import { CardGrid } from '@/shared/ui/Card';
import { Section, Stack } from '@/shared/ui/Section';
import { SectionHeading } from '@/shared/ui/Typography';
import { partnerOptions } from './content';
import styles from './PartnerSection.module.css';

export const PartnerSection: FC = () => {
  return (
    <Section>
      <Stack>
        <SectionHeading eyebrow="Get involved" title="Partner with us" />
        <CardGrid columnMin={340} className="reveal">
          {partnerOptions.map(({ href, image, title, text, action }) => (
            <Link key={href} href={href} data-tone="dark" data-spot data-lift className={styles.card}>
              <Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.image} />
              <span className={styles.shade} />
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
              <span className={buttonClassName({ variant: 'gold' })}>{action}</span>
            </Link>
          ))}
        </CardGrid>
      </Stack>
    </Section>
  );
};
