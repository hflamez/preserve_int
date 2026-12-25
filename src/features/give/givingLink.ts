export type Frequency = 'once' | 'monthly';

/** `null` lets the donor pick their own amount at checkout. */
export type Amount = number | null;

/** Prefills the Givebutter checkout. Amounts are in dollars. */
export const buildGivingLink = (campaignUrl: string, amount: Amount, frequency: Frequency): string => {
  const url = new URL(campaignUrl);
  if (amount !== null) url.searchParams.set('amount', String(amount));
  if (frequency === 'monthly') url.searchParams.set('frequency', 'monthly');
  return url.toString();
};

export const describeGift = (amount: Amount, frequency: Frequency): string =>
  ['Give', amount !== null && `$${amount}`, frequency === 'monthly' && 'monthly'].filter(Boolean).join(' ');
