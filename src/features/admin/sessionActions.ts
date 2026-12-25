'use server';

import { setTimeout as wait } from 'node:timers/promises';
import { redirect } from 'next/navigation';
import { routes } from '@/shared/config/routes';
import { endSession, isCorrectPassword, startSession } from './session';

const FAILED_ATTEMPT_DELAY_MS = 1000;

/** Returns an error message, or redirects to the dashboard. */
export const signIn = async (_previousError: string | null, formData: FormData): Promise<string> => {
  if (!isCorrectPassword(String(formData.get('password') ?? ''))) {
    await wait(FAILED_ATTEMPT_DELAY_MS);
    return 'That password isn’t right.';
  }
  await startSession();
  redirect(routes.admin);
};

export const signOut = async (): Promise<void> => {
  await endSession();
  redirect(routes.adminSignIn);
};
