import Link from 'next/link';
import type { FC } from 'react';
import { routes } from '@/shared/config/routes';
import { Card, CardGrid } from '@/shared/ui/Card';
import { Column, Section, Split } from '@/shared/ui/Section';
import { SectionHeading, Verse } from '@/shared/ui/Typography';
import { purposeStatements } from './content';
import styles from './IntroSection.module.css';

export const IntroSection: FC = () => {
  return (
    <Section>
      <Split align="start" className="reveal">
        <Column>
          <SectionHeading eyebrow="Who we are" title="Birthed out of a burden to see people preserved." />
          <Verse reference="Romans 10:14-15 NASB1995">
            “How then will they call on Him in whom they have not believed? How will they believe in Him whom they
            have not heard? And how will they hear without a preacher? How will they preach unless they are sent?…”
          </Verse>
        </Column>
        <Column>
          <CardGrid columnMin={260}>
            {purposeStatements.map(({ title, text }) => (
              <Card key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </Card>
            ))}
          </CardGrid>
          <Link href={routes.about} className={styles.more}>
            Read our story →
          </Link>
        </Column>
      </Split>
    </Section>
  );
};
