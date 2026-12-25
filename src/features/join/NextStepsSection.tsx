import type { FC } from 'react';
import { Card } from '@/shared/ui/Card';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Steps } from '@/shared/ui/Steps';
import { Heading } from '@/shared/ui/Typography';
import { nextSteps, volunteerNote } from './content';

export const NextStepsSection: FC = () => {
  return (
    <Section background="sand">
      <Split align="start">
        <Column>
          <Heading size="compact">What happens next</Heading>
          <Steps steps={nextSteps} />
        </Column>
        <Card>
          <h3>Please note</h3>
          <p>{volunteerNote}</p>
        </Card>
      </Split>
    </Section>
  );
};
