import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { routes } from '@/shared/config/routes';

const COOKIE_NAME = 'ppi-admin';
const SESSION_SECONDS = 12 * 60 * 60;

/** Without a password nobody can sign in, so the dashboard stays locked. */
export const hasAdminPassword = (): boolean => Boolean(process.env.ADMIN_PASSWORD);

const isSameText = (a: string, b: string): boolean => {
  const digest = (text: string) => createHash('sha256').update(text).digest();
  return timingSafeEqual(digest(a), digest(b));
};

/** Signed with the password, so changing it signs everyone out. */
const sign = (expiresAt: string, password: string): string =>
  createHmac('sha256', password).update(`${COOKIE_NAME}:${expiresAt}`).digest('hex');

export const isCorrectPassword = (attempt: string): boolean => {
  const password = process.env.ADMIN_PASSWORD;
  return Boolean(password) && isSameText(attempt, password ?? '');
};

export const startSession = async (): Promise<void> => {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error('ADMIN_PASSWORD is not set');
  const expiresAt = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE_NAME, `${expiresAt}.${sign(expiresAt, password)}`, {
    httpOnly: true,
    maxAge: SESSION_SECONDS,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
};

export const endSession = async (): Promise<void> => {
  (await cookies()).delete(COOKIE_NAME);
};

export const isAdmin = async (): Promise<boolean> => {
  const cookie = (await cookies()).get(COOKIE_NAME)?.value ?? '';
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;

  const [expiresAt = '', signature = ''] = cookie.split('.');
  return Number(expiresAt) > Date.now() && isSameText(signature, sign(expiresAt, password));
};

/** Call first in every admin page and action: each one can be requested directly. */
export const requireAdmin = async (): Promise<void> => {
  if (!(await isAdmin())) redirect(routes.adminSignIn);
};
