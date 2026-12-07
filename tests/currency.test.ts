import { describe, expect, it } from 'vitest';
import { priceIn } from '../src/lib/currency';
import { rangeText } from '../src/lib/filter-core';

describe('currency', () => {
  it('uses the official euro price when there is one', () => {
    expect(priceIn({ price_usd: 129, price_eur: 115 }, 'EUR')).toEqual({ value: 115, estimated: false });
  });
  it('estimates euros from dollars otherwise, and never marks free as an estimate', () => {
    expect(priceIn({ price_usd: 100 }, 'EUR')).toEqual({ value: 86, estimated: true });
    expect(priceIn({ price_usd: 0 }, 'EUR')).toEqual({ value: 0, estimated: false });
  });
  it('labels the price slider in the chosen currency', () => {
    expect(rangeText('price', [0, 2])).toBe('Up to $50');
    expect(rangeText('price', [0, 2], '€')).toBe('Up to €50');
  });
});
