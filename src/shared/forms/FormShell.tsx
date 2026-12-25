'use client';

import type { ComponentPropsWithRef, FC, ReactNode } from 'react';
import { Button } from '@/shared/ui/Button';
import styles from './Form.module.css';

type FormShellProps = Omit<ComponentPropsWithRef<'form'>, 'className'> & {
  submitLabel: string;
  isPending: boolean;
  errorMessage?: string;
  children: ReactNode;
};

/** Validation happens in the server action, so the browser's own is switched off. */
export const FormShell: FC<FormShellProps> = ({ submitLabel, isPending, errorMessage, children, ...rest }) => {
  return (
    <form {...rest} noValidate data-tone="light" className={styles.form}>
      {children}
      <div className={styles.full}>
        <p role="alert" className={styles.error}>
          {errorMessage}
        </p>
      </div>
      <div className={styles.full}>
        <Button type="submit" variant="forest" size="block" disabled={isPending}>
          {isPending ? 'Sending…' : submitLabel}
        </Button>
      </div>
    </form>
  );
};
