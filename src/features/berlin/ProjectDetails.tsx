import type { FC } from 'react';
import { Card } from '@/shared/ui/Card';
import { Column, Section, Split } from '@/shared/ui/Section';
import { Lead, SectionHeading } from '@/shared/ui/Typography';
import { project, projectDetails } from './content';

export const ProjectDetails: FC = () => {
  return (
    <Section>
      <Split align="start">
        <Column>
          <SectionHeading eyebrow="About the project" title="Heading to Berlin" />
          <Lead>{project.about}</Lead>
        </Column>
        <Column>
          {projectDetails.map(({ title, lines }) => (
            <Card key={title}>
              <h3>{title}</h3>
              <div>
                {lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </Card>
          ))}
        </Column>
      </Split>
    </Section>
  );
};
