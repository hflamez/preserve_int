'use client';

import { useState, type FC } from 'react';
import { cn } from '@/shared/lib/cn';
import { Button, ButtonLink } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import pillStyles from '@/shared/ui/pillTabs.module.css';
import { amounts, defaultAmount, frequencies, givebutterUrl } from './content';
import styles from './GivingCard.module.css';
import { buildGivingLink, describeGift, type Frequency } from './givingLink';

export const GivingCard: FC = () => {
  const [frequency, setFrequency] = useState<Frequency>('once');
  const [amount, setAmount] = useState(defaultAmount);

  const giftLabel = describeGift(amount, frequency);

  return (
    <Card className={cn(styles.card, 'rise rise-3')}>
      <div role="group" aria-label="Frequency" className={cn(pillStyles.tabs, styles.frequencies)}>
        {frequencies.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === frequency}
            className={pillStyles.tab}
            onClick={() => setFrequency(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Amount" className={styles.amounts}>
        {amounts.map((option) => (
          <button
            key={option ?? 'other'}
            type="button"
            aria-pressed={option === amount}
            className={styles.amount}
            onClick={() => setAmount(option)}
          >
            {option === null ? 'Other' : `$${option}`}
          </button>
        ))}
      </div>
      {givebutterUrl ? (
        <ButtonLink href={buildGivingLink(givebutterUrl, amount, frequency)} variant="forest" size="block">
          {giftLabel}
        </ButtonLink>
      ) : (
        <Button variant="forest" size="block" disabled>
          {giftLabel}
        </Button>
      )}
      <p className={styles.note}>
        {givebutterUrl
          ? 'Secure checkout by Givebutter. You’ll receive an emailed receipt.'
          : 'Online giving opens soon.'}
      </p>
    </Card>
  );
};
