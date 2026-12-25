'use client';

import { useEffect, useRef, type FC } from 'react';
import { Button } from '@/shared/ui/Button';
import { CheckIcon } from '@/shared/ui/icons';
import styles from './Form.module.css';

type SubmissionSuccessProps = {
  title: string;
  message: string;
  resetLabel?: string;
  onReset?: () => void;
};

export const SubmissionSuccess: FC<SubmissionSuccessProps> = ({ title, message, resetLabel, onReset }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // The form just unmounted; move focus and the viewport to its replacement.
  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
    cardRef.current?.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div ref={cardRef} tabIndex={-1} role="status" className={styles.successRegion}>
      <div data-tone="dark" className={styles.success}>
        <span className={styles.successIcon}>
          <CheckIcon />
        </span>
        <h3>{title}</h3>
        <p>{message}</p>
        {onReset && (
          <Button variant="outline" onClick={onReset}>
            {resetLabel}
          </Button>
        )}
      </div>
    </div>
  );
};
