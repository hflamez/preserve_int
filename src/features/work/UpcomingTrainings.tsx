import type { FC } from 'react';
import { routes } from '@/shared/config/routes';
import { ButtonLink } from '@/shared/ui/Button';
import { Section, Stack } from '@/shared/ui/Section';
import { Heading } from '@/shared/ui/Typography';
import { upcomingTrainings } from './content';
import styles from './UpcomingTrainings.module.css';

export const UpcomingTrainings: FC = () => {
  return (
    <Section background="sand">
      <Stack>
        <Heading size="compact">Upcoming trainings</Heading>
        <ul className={styles.events}>
          {upcomingTrainings.map(({ id, month, day, title, details }) => (
            <li key={id} className={styles.event}>
              <div className={styles.date}>
                <span className={styles.month}>{month}</span>
                <span className={styles.day}>{day}</span>
              </div>
              <div className={styles.info}>
                <h3 className={styles.title}>{title}</h3>
                <p>{details}</p>
              </div>
              <ButtonLink href={routes.contact} variant="outline" size="compact" aria-label={`Register for ${title}`}>
                Register
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Stack>
    </Section>
  );
};
