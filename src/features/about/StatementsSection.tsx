import type { FC } from 'react';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Eyebrow, Verse } from '@/shared/ui/Typography';
import { statements } from './content';
import styles from './StatementsSection.module.css';

export const StatementsSection: FC = () => {
  return (
    <Section background="forest">
      <Split align="start" className="reveal">
        {statements.map(({ title, text }) => (
          <Column key={title}>
            <Eyebrow>{title}</Eyebrow>
            <Verse className={styles.statement}>{text}</Verse>
          </Column>
        ))}
      </Split>
    </Section>
  );
};
