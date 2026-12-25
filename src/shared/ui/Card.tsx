import type { ComponentPropsWithoutRef, CSSProperties, FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Card.module.css';

type CardProps = ComponentPropsWithoutRef<'div'> & { lift?: boolean };

type CardGridProps = ComponentPropsWithoutRef<'div'> & {
  /** Narrowest a column may get before the grid wraps, in pixels. */
  columnMin?: number;
};

type ColumnMinStyle = CSSProperties & { '--column-min'?: string };

export const Card: FC<CardProps> = ({ lift = false, className, ...rest }) => {
  return (
    <div
      {...rest}
      data-tone="light"
      data-spot
      data-lift={lift || undefined}
      className={cn(styles.card, className)}
    />
  );
};

export const CardGrid: FC<CardGridProps> = ({ columnMin, className, ...rest }) => {
  const style: ColumnMinStyle = columnMin ? { '--column-min': `${columnMin}px` } : {};
  return <div {...rest} style={style} className={cn(styles.grid, className)} />;
};
