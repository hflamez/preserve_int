import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';
import { Hero } from '@/shared/layout/Hero';
import { cn } from '@/shared/lib/cn';
import { AnimatedHeading } from '@/shared/motion/AnimatedHeading';
import { ButtonLink } from '@/shared/ui/Button';
import { Row } from '@/shared/ui/Section';
import { Eyebrow } from '@/shared/ui/Typography';
import styles from './BerlinHero.module.css';
import { project } from './content';

export const BerlinHero: FC = () => {
  return (
    <Hero image={images.berlinGate} imageAlt="The Brandenburg Gate in Berlin at sunset" height="tall">
      <Eyebrow className="rise">Project Preserve · International outreach</Eyebrow>
      <AnimatedHeading text={project.title} className={styles.title} />
      <Row className={cn(styles.facts, 'rise rise-2')}>
        <span>
          <b>Dates</b> · {project.dates}
        </span>
        <span>
          <b>Apply by</b> · {project.deadline}
        </span>
      </Row>
      <Row className="rise rise-3">
        <ButtonLink href={routes.berlinApply} variant="gold">
          Apply here
        </ButtonLink>
        <ButtonLink href={routes.give} variant="outline">
          Support a participant
        </ButtonLink>
      </Row>
    </Hero>
  );
};
