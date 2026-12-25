import type { FC } from 'react';
import styles from './Steps.module.css';

type StepsProps = { steps: string[] };

export const Steps: FC<StepsProps> = ({ steps }) => {
  return (
    <ol className={styles.steps}>
      {steps.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
};
