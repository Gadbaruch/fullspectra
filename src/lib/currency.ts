// Prices are shown in USD or EUR (switch in the header). Listings store `price_usd` and, when the
// developer publishes one, `price_eur`. Without it, the euro figure is an estimate marked "≈".
export const CURRENCIES = ['USD', 'EUR'] as const;
export type Currency = (typeof CURRENCIES)[number];
export const SYMBOL: Record<Currency, string> = { USD: '$', EUR: '€' };
/** Rough rate for estimates only; official euro prices always win. Review now and then. */
export const EUR_PER_USD = 0.86;

export function priceIn(d: { price_usd: number; price_eur?: number }, cur: Currency): { value: number; estimated: boolean } {
  if (cur === 'USD') return { value: d.price_usd, estimated: false };
  if (d.price_eur !== undefined) return { value: d.price_eur, estimated: false };
  return { value: Math.round(d.price_usd * EUR_PER_USD), estimated: d.price_usd > 0 };
}
