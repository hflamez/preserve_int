import type { FC } from 'react';
import { Card, CardGrid } from '@/shared/ui/Card';
import { Section, Stack } from '@/shared/ui/Section';
import { Heading } from '@/shared/ui/Typography';
import { cashApp, givebutterUrl, zelle } from './content';
import styles from './OtherWaysSection.module.css';

export const OtherWaysSection: FC = () => {
  return (
    <Section>
      <Stack>
        <Heading>Other ways to give</Heading>
        <CardGrid className="reveal">
          <Card lift>
            <h3>Givebutter</h3>
            <p>Card, bank or wallet. One-time or monthly, with receipts.</p>
            {givebutterUrl ? (
              <a href={givebutterUrl} className={styles.link}>
                Give online →
              </a>
            ) : (
              <span className={styles.link}>Opening soon</span>
            )}
          </Card>
          <Card lift>
            <h3>Cash App</h3>
            <p>Send to our $Cashtag from the Cash App.</p>
            <b className={styles.handle}>{cashApp}</b>
          </Card>
          <Card lift>
            <h3>Zelle</h3>
            <p>Send from your banking app to our Zelle email.</p>
            <b className={styles.handle}>{zelle}</b>
          </Card>
        </CardGrid>
      </Stack>
    </Section>
  );
};
