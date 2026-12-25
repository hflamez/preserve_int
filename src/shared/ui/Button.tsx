import Link from 'next/link';
import type { ComponentPropsWithoutRef, FC } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Button.module.css';

type ButtonLook = {
  variant: 'gold' | 'forest' | 'outline';
  size?: 'regular' | 'compact' | 'block';
};

type ButtonProps = ButtonLook & ComponentPropsWithoutRef<'button'>;
type ButtonLinkProps = ButtonLook & ComponentPropsWithoutRef<typeof Link>;

/** For elements that must look like a button but can't be one, e.g. inside a card-wide link. */
export const buttonClassName = ({ variant, size = 'regular' }: ButtonLook, className?: string): string =>
  cn(styles.button, styles[variant], size !== 'regular' && styles[size], className);

export const Button: FC<ButtonProps> = ({ variant, size, className, type = 'button', ...rest }) => {
  return (
    <button {...rest} type={type} data-magnetic className={buttonClassName({ variant, size }, className)} />
  );
};

export const ButtonLink: FC<ButtonLinkProps> = ({ variant, size, className, ...rest }) => {
  return <Link {...rest} data-magnetic className={buttonClassName({ variant, size }, className)} />;
};
