import type { FC } from 'react';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { Container } from '@/shared/ui/Section';
import { Eyebrow } from '@/shared/ui/Typography';
import { HudGrid } from './HudGrid';
import styles from './PageHeader.module.css';

type PageHeaderProps = { eyebrow: string; title: string };

export const PageHeader: FC<PageHeaderProps> = ({ eyebrow, title }) => {
  return (
    <section data-tone="dark" className={styles.header}>
      <HudGrid />
      <Container className={styles.content}>
        <Eyebrow className="rise">{eyebrow}</Eyebrow>
        <AnimatedHeading text={title} className={styles.title} />
      </Container>
    </section>
  );
};
