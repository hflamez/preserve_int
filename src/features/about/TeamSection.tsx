import type { FC } from 'react';
import { Picture } from '@/shared/ui/Picture';
import { Section, Stack } from '@/shared/ui/Section';
import { SectionHeading } from '@/shared/ui/Typography';
import { team } from './content';
import styles from './TeamSection.module.css';

export const TeamSection: FC = () => {
  return (
    <Section background="sand">
      <Stack>
        <SectionHeading eyebrow="Leadership" title="Our team" />
        <div className={`${styles.team} reveal`}>
          {team.map(({ name, role, photo }) => (
            <div key={name} className={styles.member}>
              <Picture src={photo} alt={`Portrait of ${name}`} ratio="4 / 5" sizes="(max-width: 600px) 100vw, 33vw" />
              <div>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.role}>{role}</p>
              </div>
            </div>
          ))}
        </div>
      </Stack>
    </Section>
  );
};
