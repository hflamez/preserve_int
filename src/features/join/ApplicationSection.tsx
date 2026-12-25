import type { FC } from 'react';
import { Section } from '@/shared/ui/Section';
import styles from './ApplicationSection.module.css';
import { ServeApplicationForm } from './ServeApplicationForm';

export const ApplicationSection: FC = () => {
  return (
    <Section id="application">
      <div className={styles.narrow}>
        <ServeApplicationForm />
      </div>
    </Section>
  );
};
