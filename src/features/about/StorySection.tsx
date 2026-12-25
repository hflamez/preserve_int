import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { Picture } from '@/shared/ui/Picture';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Lead, SectionHeading } from '@/shared/ui/Typography';
import { story } from './content';

export const StorySection: FC = () => {
  return (
    <Section>
      <Split>
        <Picture src={images.street} alt="An early street outreach" minHeight={460} />
        <Column>
          <SectionHeading eyebrow="Our story" title={story.title} />
          <Lead>{story.text}</Lead>
        </Column>
      </Split>
    </Section>
  );
};
