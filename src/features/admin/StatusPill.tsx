import type { FC } from 'react';
import type { TestimonyStatus } from '@/core/testimonies/testimony';
import { cn } from '@/shared/lib/cn';
import styles from './StatusPill.module.css';
import { statusLabels } from './testimonyFilters';

type StatusPillProps = { status: TestimonyStatus };

export const StatusPill: FC<StatusPillProps> = ({ status }) => {
  return <span className={cn(styles.pill, styles[status])}>{statusLabels[status]}</span>;
};
