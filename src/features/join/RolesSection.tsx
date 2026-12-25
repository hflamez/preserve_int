import type { FC } from 'react';
import { ClockIcon } from '@/shared/ui/icons';
import { Section, Stack } from '@/shared/ui/Section';
import { SectionHeading } from '@/shared/ui/Typography';
import { commitmentNote } from './content';
import { RoleCard } from './RoleCard';
import { roles } from './roles';
import styles from './RolesSection.module.css';

export const RolesSection: FC = () => {
  return (
    <Section id="roles">
      <Stack>
        <SectionHeading eyebrow="Areas of service" title="Where you could serve" />
        <p className={styles.note}>
          <ClockIcon />
          {commitmentNote}
        </p>
        <div className={styles.roles}>
          {roles.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </div>
      </Stack>
    </Section>
  );
};
