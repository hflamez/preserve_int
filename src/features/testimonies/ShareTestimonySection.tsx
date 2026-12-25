import type { FC } from 'react';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Steps } from '@/shared/ui/Steps';
import { Lead } from '@/shared/ui/Typography';
import { shareSteps } from './content';
import styles from './ShareTestimonySection.module.css';
import { TestimonyForm } from './TestimonyForm';

export const ShareTestimonySection: FC = () => {
  return (
    <Section className={styles.section}>
      <Split align="start">
        <Column className={styles.intro}>
          <Lead>
            Has God met you through an outreach, a training, or Project Preserve? Your story can encourage someone
            else. Share it below.
          </Lead>
          <Steps steps={shareSteps} />
          <p className={styles.note}>Nothing you send appears on the site until our team has reviewed it.</p>
        </Column>
        <div className={styles.form}>
          <TestimonyForm />
        </div>
      </Split>
    </Section>
  );
};
