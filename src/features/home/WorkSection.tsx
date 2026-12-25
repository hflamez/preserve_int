import Link from 'next/link';
import type { FC } from 'react';
import { CardGrid } from '@/shared/ui/Card';
import { Picture } from '@/shared/ui/Picture';
import { Section, Stack } from '@/shared/ui/Section';
import { Eyebrow, SectionHeading } from '@/shared/ui/Typography';
import { workPreviews } from './content';
import styles from './WorkSection.module.css';

export const WorkSection: FC = () => {
  return (
    <Section background="sand">
      <Stack>
        <SectionHeading eyebrow="What we do" title="Our work" />
        <CardGrid columnMin={420} className="reveal">
          {workPreviews.map(({ href, image, imageAlt, eyebrow, title, text }) => (
            <Link key={href} href={href} data-spot data-lift className={styles.card}>
              <Picture src={image} alt={imageAlt} minHeight={300} className={styles.image} />
              <div className={styles.body}>
                <Eyebrow>{eyebrow}</Eyebrow>
                <h3 className={styles.title}>{title}</h3>
                <p>{text}</p>
                <Eyebrow className={styles.more}>Learn more →</Eyebrow>
              </div>
            </Link>
          ))}
        </CardGrid>
      </Stack>
    </Section>
  );
};
