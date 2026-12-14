import { describe, expect, it } from 'vitest';
import { parseShopify, parseSteam, parseWoo, steamIds } from '../src/lib/prices';

// Trimmed from real responses read on 14 Dec 2026.
describe('parseShopify (/products/<handle>.js)', () => {
  const ua = { handle: 'beachcomber', variants: [{ id: 41, title: 'Default Title', price: 1500, compare_at_price: 2500 }] };
  it('reads the sale price and the compare-at (regular) price, in cents', () => {
    expect(parseShopify(ua)).toEqual({ regular: 25, current: 15 });
  });
  it('treats a missing or lower compare-at price as no sale', () => {
    expect(parseShopify({ variants: [{ id: 1, price: 9900, compare_at_price: null }] })).toEqual({ regular: 99, current: 99 });
    expect(parseShopify({ variants: [{ id: 1, price: 9900, compare_at_price: 0 }] })).toEqual({ regular: 99, current: 99 });
  });
  it('picks the variant named in sources.json, and skips free products', () => {
    const iz = { variants: [{ id: 7, price: 299900, compare_at_price: 299900 }, { id: 8, price: 139900, compare_at_price: 139900 }] };
    expect(parseShopify(iz, 8)).toEqual({ regular: 1399, current: 1399 });
    expect(parseShopify(iz, 9)).toBeUndefined();
    expect(parseShopify({ variants: [{ id: 1, price: 0 }] })).toBeUndefined();
  });
});

describe('parseWoo (Store API)', () => {
  const prices = (price: string, regular: string) => ({ price, regular_price: regular, currency_code: 'USD', currency_minor_unit: 2, price_range: null });
  it('reads a simple product, regular and current', () => {
    expect(parseWoo([{ slug: 'valhalla-room', type: 'simple', prices: prices('3500', '5000') }], 'valhalla-room'))
      .toEqual({ currency: 'USD', amounts: { regular: 50, current: 35 } });
  });
  it('ignores other slugs, variable products and free products', () => {
    expect(parseWoo([{ slug: 'a', type: 'simple', prices: prices('5000', '5000') }], 'b')).toBeUndefined();
    expect(parseWoo([{ slug: 'a', type: 'variable', prices: { ...prices('5000', '5000'), price_range: { min_amount: '1' } } }], 'a')).toBeUndefined();
    expect(parseWoo([{ slug: 'a', type: 'simple', prices: prices('0', '0') }], 'a')).toBeUndefined();
  });
});

describe('Steam', () => {
  it('finds app ids in store links', () => {
    expect(steamIds(['https://store.steampowered.com/app/1035180/Name/', 'https://store.steampowered.com/app/1035180'])).toEqual(['1035180']);
  });
  it('reads initial (regular) and final (current) prices, leaving out free apps', () => {
    expect(parseSteam({
      '1035180': { success: true, data: { price_overview: { currency: 'USD', initial: 7999, final: 3999 } } },
      '1046610': { success: true, data: [] },
      '9': { success: false },
    })).toEqual({ '1035180': { currency: 'USD', amounts: { regular: 79.99, current: 39.99 } } });
  });
});
