import { z } from 'zod';

const SHORT_TEXT_MAX = 200;
const LONG_TEXT_MAX = 5000;

export const requiredText = (message: string) => z.string().trim().min(1, message).max(SHORT_TEXT_MAX);
export const optionalText = () => z.string().trim().max(SHORT_TEXT_MAX);
export const requiredLongText = (message: string) => z.string().trim().min(1, message).max(LONG_TEXT_MAX);
export const optionalLongText = () => z.string().trim().max(LONG_TEXT_MAX);
export const emailAddress = () => z.string().trim().pipe(z.email('Enter a valid email address.'));
