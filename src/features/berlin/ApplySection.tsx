import type { FC } from 'react';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Steps } from '@/shared/ui/Steps';
import { SectionHeading } from '@/shared/ui/Typography';
import { BerlinApplicationForm } from './BerlinApplicationForm';
import { applicationSteps } from './content';

export const ApplySection: FC = () => {
  return (
    <Section background="forest" id="apply">
      <Split align="start">
        <Column>
          <SectionHeading eyebrow="Application" title="Apply to Project: Preserve Berlin" />
          <Steps steps={applicationSteps} />
        </Column>
        <BerlinApplicationForm />
      </Split>
    </Section>
  );
};
