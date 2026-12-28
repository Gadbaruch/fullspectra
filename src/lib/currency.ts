// Prices are shown in USD or EUR (switch in the header). Listings store `price_usd` and, when the
// developer publishes one, `price_eur`. Without it, the euro figure is an estimate marked "≈".
export const CURRENCIES = ['USD', 'EUR'] as const;
export type Currency = (typeof CURRENCIES)[number];
export const SYMBOL: Record<Currency, string> = { USD: '$', EUR: '€' };
export const money = (cur: Currency, n: number) => `${SYMBOL[cur]}${n % 1 ? n.toFixed(2) : n}`;
/** Rough rate for estimates only; official euro prices always win. Review now and then. */
export const EUR_PER_USD = 0.86;

/** `price_usd_est` / `price_eur_est` mark a figure worked out from the other currency (price rows given in one currency only). */
export function priceIn(d: { price_usd: number; price_eur?: number; price_usd_est?: boolean; price_eur_est?: boolean }, cur: Currency): { value: number; estimated: boolean } {
  if (cur === 'USD') return { value: d.price_usd, estimated: !!d.price_usd_est };
  if (d.price_eur !== undefined) return { value: d.price_eur, estimated: !!d.price_eur_est };
  return { value: Math.round(d.price_usd * EUR_PER_USD), estimated: d.price_usd > 0 };
}

/** One price row in both currencies: the official figure where given, else an estimate from the other. */
export function bothCurrencies(usd: number | undefined, eur: number | undefined) {
  return {
    usd: usd !== undefined ? { value: usd, estimated: false } : { value: Math.round(eur! / EUR_PER_USD), estimated: eur! > 0 },
    eur: eur !== undefined ? { value: eur, estimated: false } : { value: Math.round(usd! * EUR_PER_USD), estimated: usd! > 0 },
  };
}
