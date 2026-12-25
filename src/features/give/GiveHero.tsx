import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { Hero } from '@/shared/layout/Hero';
import { cn } from '@/shared/lib/cn';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { Column, Split } from '@/shared/ui/Section';
import { Eyebrow, Lead } from '@/shared/ui/Typography';
import styles from './GiveHero.module.css';
import { GivingCard } from './GivingCard';

export const GiveHero: FC = () => {
  return (
    <Hero image={images.outreach} imageAlt="A community gathered at dusk" height="auto" shade="solid">
      <Split>
        <Column>
          <Eyebrow className="rise">Give</Eyebrow>
          <AnimatedHeading text="Support the mission." className={styles.title} />
          <Lead className={cn(styles.lead, 'rise rise-2')}>
            Every contribution trains believers, funds outreaches, and sends workers to share the Gospel.
          </Lead>
        </Column>
        <GivingCard />
      </Split>
    </Hero>
  );
};
