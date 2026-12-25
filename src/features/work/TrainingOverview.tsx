import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { Card, CardGrid } from '@/shared/ui/Card';
import { Picture } from '@/shared/ui/Picture';
import { Column, Section, Split, Stack } from '@/shared/ui/Section';
import { Eyebrow, Heading } from '@/shared/ui/Typography';
import { trainingAims, trainingElements } from './content';
import styles from './TrainingOverview.module.css';

export const TrainingOverview: FC = () => {
  return (
    <Section>
      <Stack>
        <Split align="start">
          <Column>
            <Eyebrow>Initiative 01</Eyebrow>
            <Heading size="display">Evangelism Training</Heading>
            <ul className={styles.aims}>
              {trainingAims.map(({ verb, text }) => (
                <li key={verb} className={styles.aim}>
                  <b className={styles.verb}>{verb}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Column>
          <Picture src={images.training} alt="A training session" minHeight={520} />
        </Split>
        <CardGrid className="reveal">
          {trainingElements.map(({ title, text }) => (
            <Card key={title} lift>
              <h3>{title}</h3>
              <p>{text}</p>
            </Card>
          ))}
        </CardGrid>
      </Stack>
    </Section>
  );
};
