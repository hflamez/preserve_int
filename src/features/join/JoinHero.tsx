import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';
import { Hero } from '@/shared/layout/Hero';
import { cn } from '@/shared/lib/cn';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { ButtonLink } from '@/shared/ui/Button';
import { Row } from '@/shared/ui/Section';
import { Eyebrow, Lead } from '@/shared/ui/Typography';
import { introduction } from './content';
import styles from './JoinHero.module.css';

export const JoinHero: FC = () => {
  return (
    <Hero image={images.worship} imageAlt="A worship gathering" height="auto" shade="solid">
      <Eyebrow className="rise">Join the mission</Eyebrow>
      <AnimatedHeading text="Be a part of the work." className={styles.title} />
      <Lead className={cn(styles.lead, 'rise rise-2')}>{introduction}</Lead>
      <Row className="rise rise-3">
        <ButtonLink href={routes.joinRoles} variant="outline">
          Explore roles
        </ButtonLink>
        <ButtonLink href={routes.joinApplication} variant="gold">
          Apply to serve
        </ButtonLink>
      </Row>
    </Hero>
  );
};
