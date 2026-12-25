import type { Amount, Frequency } from './givingLink';

/** Unset until the campaign exists; the online giving buttons are disabled meanwhile. */
export const givebutterUrl = process.env.NEXT_PUBLIC_GIVEBUTTER_URL || undefined;

export const frequencies: { id: Frequency; label: string }[] = [
  { id: 'once', label: 'One-time' },
  { id: 'monthly', label: 'Monthly' },
];

export const amounts: Amount[] = [25, 50, 100, 250, 500, null];

export const defaultAmount: Amount = 100;

export const cashApp = '$[Cashtag]';
export const zelle = '[zelle@email]';
