import type { FC } from 'react';
import { images } from '@/shared/config/images';
import { routes } from '@/shared/config/routes';
import { ButtonLink } from '@/shared/ui/Button';
import { Picture } from '@/shared/ui/Picture';
import { Column, Row, Section, Split } from '@/shared/ui/Section';
import { Eyebrow, Heading, Lead, Verse } from '@/shared/ui/Typography';
import { projectPreserve } from './content';

export const ProjectPreserveOverview: FC = () => {
  return (
    <Section>
      <Split align="start">
        <Column>
          <Eyebrow>Initiative 02 · Annual international outreach</Eyebrow>
          <Heading size="display">Project Preserve</Heading>
          <Verse>{projectPreserve.summary}</Verse>
          {projectPreserve.paragraphs.map((paragraph) => (
            <Lead key={paragraph}>{paragraph}</Lead>
          ))}
          <Row>
            <ButtonLink href={routes.berlin} variant="forest">
              Project: Preserve Berlin · info &amp; apply
            </ButtonLink>
          </Row>
        </Column>
        <Picture src={images.berlinGate} alt="Berlin at sunset" minHeight={560} badge="Next: Berlin · Aug 2027" />
      </Split>
    </Section>
  );
};
