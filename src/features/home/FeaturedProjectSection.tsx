import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';
import { ButtonLink } from '@/shared/ui/Button';
import { Picture } from '@/shared/ui/Picture';
import { Column, Row, Section, Split } from '@/shared/ui/Section';
import { Eyebrow, Heading, Lead } from '@/shared/ui/Typography';
import { featuredProject } from './content';
import styles from './FeaturedProjectSection.module.css';

export const FeaturedProjectSection: FC = () => {
  return (
    <Section>
      <Split className="reveal">
        <Picture
          src={images.berlinGate}
          alt="The Brandenburg Gate in Berlin at sunset"
          minHeight={540}
          badge="Applications open"
        />
        <Column>
          <Eyebrow>Featured initiative</Eyebrow>
          <Heading size="display">{featuredProject.title}</Heading>
          <Lead>{featuredProject.text}</Lead>
          <dl className={styles.facts}>
            {featuredProject.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Row>
            <ButtonLink href={routes.berlinApply} variant="forest">
              Apply here
            </ButtonLink>
            <ButtonLink href={routes.berlin} variant="outline">
              More info
            </ButtonLink>
          </Row>
        </Column>
      </Split>
    </Section>
  );
};
