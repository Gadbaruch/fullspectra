import { describe, expect, it } from 'vitest';
import {
  appStoreIds, parseAppStore, parseFastSpring, recordPrice, robotsAllows, saleFor, type History, type Reading,
} from '../src/lib/prices';

const now = new Date('2026-12-07T03:00:00Z');
const reading = (over: Partial<Reading> = {}): Reading => ({
  source: 'fastspring', store: 'babyaud.io', url: 'https://babyaud.io/tekno', checked: '2026-12-07',
  prices: { USD: { regular: 129, current: 59 }, EUR: { regular: 115, current: 49 } }, ...over,
});

describe('saleFor', () => {
  it('shows a sale when the store price is below its regular price', () => {
    expect(saleFor([reading()], 'EUR', now)).toMatchObject({ store: 'babyaud.io', current: 49, regular: 115 });
    expect(saleFor([reading()], 'USD', now)!.pct).toBeCloseTo(0.54, 2);
  });
  it('expires readings older than three days (the job stopped seeing the sale)', () => {
    expect(saleFor([reading({ checked: '2026-12-04' })], 'USD', now)).toBeDefined();
    expect(saleFor([reading({ checked: '2026-12-03' })], 'USD', now)).toBeUndefined();
  });
  it('ignores regular prices, tiny differences, free tools and missing currencies', () => {
    expect(saleFor([reading({ prices: { USD: { regular: 129, current: 129 } } })], 'USD', now)).toBeUndefined();
    expect(saleFor([reading({ prices: { USD: { regular: 100, current: 97 } } })], 'USD', now)).toBeUndefined();
    expect(saleFor([reading({ prices: { USD: { regular: 0, current: 0 } } })], 'USD', now)).toBeUndefined();
    expect(saleFor([reading({ prices: { USD: { regular: 129, current: 59 } } })], 'EUR', now)).toBeUndefined();
    expect(saleFor(undefined, 'USD', now)).toBeUndefined();
  });
  it('picks the deepest discount across stores', () => {
    const ios = reading({ source: 'appstore', store: 'App Store', platform: 'iOS', prices: { USD: { regular: 17.99, current: 4.99 } } });
    expect(saleFor([reading(), ios], 'USD', now)!.store).toBe('App Store');
  });
});

describe('App Store', () => {
  it('finds app ids in store links', () => {
    expect(appStoreIds(['https://apps.apple.com/app/id6569241930', 'https://apps.apple.com/us/app/jambl/id1446319034?mt=8', 'https://babyaud.io'])).toEqual(['6569241930', '1446319034']);
  });
  it('reads price and currency from an iTunes lookup response', () => {
    const json = { resultCount: 1, results: [{ price: 19.99, currency: 'EUR', formattedPrice: '19,99 €', trackViewUrl: 'https://apps.apple.com/it/app/atoms/id6569241930?uo=4' }] };
    expect(parseAppStore(json)).toEqual({ price: 19.99, currency: 'EUR', url: 'https://apps.apple.com/it/app/atoms/id6569241930' });
    expect(parseAppStore({ resultCount: 0, results: [] })).toBeUndefined();
  });
  it('treats the highest price seen in 90 days as regular, and forgets older ones', () => {
    const h: History = {};
    expect(recordPrice(h, 'a:us', 17.99, new Date('2026-09-01'))).toBe(17.99);
    expect(recordPrice(h, 'a:us', 8.99, new Date('2026-11-27'))).toBe(17.99); // Black Friday drop
    expect(recordPrice(h, 'a:us', 17.99, new Date('2026-12-02'))).toBe(17.99);
    expect(h['a:us']).toHaveLength(2);
    // A permanent cut becomes the regular price once the old price leaves the window.
    expect(recordPrice(h, 'a:us', 12.99, new Date('2027-03-15'))).toBe(12.99);
  });
});

describe('FastSpring', () => {
  it('reads regular and current prices per product path', () => {
    const data = { currency: 'EUR', groups: [{ items: [
      { path: 'Tekno', priceValue: 115, unitPriceValue: 49 },
      { path: 'atoms-exp-cinematica', priceValue: 19, unitPriceValue: 9.5 },
      { path: 'broken' },
    ] }] };
    expect(parseFastSpring(data)).toEqual({ currency: 'EUR', items: { Tekno: { regular: 115, current: 49 }, 'atoms-exp-cinematica': { regular: 19, current: 9.5 } } });
  });
});

describe('robots.txt', () => {
  it('allows everything when there are no rules', () => {
    expect(robotsAllows('Sitemap: https://babyaud.io/sitemap.xml', '/tekno')).toBe(true);
    expect(robotsAllows('', '/tekno')).toBe(true);
  });
  it('follows the * group, longest rule winning', () => {
    const txt = 'User-agent: *\nDisallow: /*/account/\nDisallow: /shop\nAllow: /shop/tekno';
    expect(robotsAllows(txt, '/en/account/x')).toBe(false);
    expect(robotsAllows(txt, '/shop/atoms')).toBe(false);
    expect(robotsAllows(txt, '/shop/tekno')).toBe(true);
    expect(robotsAllows(txt, '/tekno')).toBe(true);
  });
  it('prefers a group naming us, and honours a blanket disallow', () => {
    expect(robotsAllows('User-agent: *\nDisallow: /\n\nUser-agent: FullspectraPrices\nAllow: /', '/tekno')).toBe(true);
    expect(robotsAllows('User-agent: *\nDisallow: /', '/tekno')).toBe(false);
  });
});
