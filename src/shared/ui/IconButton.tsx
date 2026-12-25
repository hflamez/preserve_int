import type { ComponentPropsWithoutRef, FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './IconButton.module.css';

type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'aria-label'> & { label: string };

export const IconButton: FC<IconButtonProps> = ({ label, className, ...rest }) => {
  return <button type="button" {...rest} aria-label={label} className={cn(styles.button, className)} />;
};
