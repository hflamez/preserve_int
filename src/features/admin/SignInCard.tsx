'use client';

import Link from 'next/link';
import { useActionState, type FC } from 'react';
import { routes } from '@/shared/config/routes';
import { InputField } from '@/shared/forms/Field';
import { Button } from '@/shared/ui/Button';
import { signIn } from './sessionActions';
import styles from './SignInCard.module.css';

type SignInCardProps = { isLocked: boolean };

export const SignInCard: FC<SignInCardProps> = ({ isLocked }) => {
  const [error, submit, isPending] = useActionState(signIn, null);

  return (
    <main data-tone="dark" className={styles.page}>
      <div data-tone="light" className={styles.card}>
        <h1 className={styles.title}>Admin sign-in</h1>
        {isLocked ? (
          <p>The dashboard is locked. Set ADMIN_PASSWORD in the site’s environment settings to open it.</p>
        ) : (
          <form action={submit} className={styles.form}>
            <InputField
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              error={error ?? undefined}
            />
            <Button type="submit" variant="forest" size="block" disabled={isPending}>
              {isPending ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        )}
        <Link href={routes.home}>Back to the website</Link>
      </div>
    </main>
  );
};
