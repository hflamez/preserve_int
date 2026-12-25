import Link from 'next/link';
import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';
import { site } from '@/shared/config/site';
import { Hero } from '@/shared/layout/Hero';
import { cn } from '@/shared/lib/cn';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { ButtonLink } from '@/shared/ui/Button';
import { PlayIcon } from '@/shared/ui/icons';
import { Row } from '@/shared/ui/Section';
import { Verse } from '@/shared/ui/Typography';
import styles from './HomeHero.module.css';

const TestimoniesChip: FC = () => {
  return (
    <Link href={routes.testimonies} className={cn(styles.chip, 'rise rise-4')}>
      <span className={styles.chipIcon}>
        <PlayIcon />
      </span>
      Testimonies
    </Link>
  );
};

export const HomeHero: FC = () => {
  return (
    <Hero image={images.heroCity} imageAlt="A city skyline at dusk" corner={<TestimoniesChip />}>
      <AnimatedHeading text="Salt that preserves." glow className={styles.title} />
      <Verse reference={site.verse.reference} className={cn(styles.verse, 'rise rise-1')}>
        {site.verse.text}
      </Verse>
      <Row className="rise rise-2">
        <ButtonLink href={routes.about} variant="outline">
          Our story
        </ButtonLink>
        <ButtonLink href={routes.join} variant="gold">
          Join the mission
        </ButtonLink>
      </Row>
    </Hero>
  );
};
