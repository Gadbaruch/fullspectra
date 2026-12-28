import { describe, expect, it } from 'vitest';
import {
  MAX_SAVED, hasSaved, listHash, liveSale, liveWatch, markSeen, newOnSale, orderSaved, parseListHash, parseSaved, parseSeen,
  splitKnown, withSaved, withoutSaved, type SavedSale, type SavedTool,
} from '../src/lib/saved-core';

const today = '2026-12-28';
const sale = (over: Partial<SavedSale> = {}): SavedSale => ({ now: 50, was: 100, pct: 0.5, store: 'x.com', url: 'https://x.com', checked: today, until: '2026-12-31', ...over });
const tool = (s: string, over: Partial<SavedTool> = {}): SavedTool => ({ s, n: s, d: 'Dev', k: 'Synth', usd: '$100', eur: '€90', ...over });

describe('stored list', () => {
  it('survives missing, broken or tampered storage', () => {
    for (const raw of [null, undefined, '', '{', '"x"', '{"s":"vital"}', 'null', '[null, 3, "vital"]']) expect(parseSaved(raw)).toEqual([]);
    expect(parseSaved('[{"s":"vital","d":"2026-12-01"},{"s":"<img>","d":"x"},{"s":"vital","d":"2026-12-02"},{"s":"surge-xt","d":9}]'))
      .toEqual([{ s: 'vital', d: '2026-12-01' }, { s: 'surge-xt', d: '' }]);
  });
  it('adds once, keeps the first date, removes', () => {
    const a = withSaved([], ['vital'], '2026-12-01');
    const b = withSaved(a, ['vital', 'surge-xt', 'surge-xt', '../x'], today);
    expect(b).toEqual([{ s: 'vital', d: '2026-12-01' }, { s: 'surge-xt', d: today }]);
    expect(hasSaved(b, 'surge-xt')).toBe(true);
    expect(withoutSaved(b, 'vital')).toEqual([{ s: 'surge-xt', d: today }]);
    expect(parseSaved(JSON.stringify(b))).toEqual(b);
  });
  it('has a ceiling', () => {
    expect(withSaved([], Array.from({ length: MAX_SAVED + 20 }, (_, i) => `t-${i}`), today)).toHaveLength(MAX_SAVED);
  });
});

describe('list links', () => {
  it('round-trips', () => {
    expect(parseListHash(listHash(['vital', 'surge-xt']))).toEqual({ slugs: ['vital', 'surge-xt'], bad: 0 });
    expect(parseListHash('#list=vital%2Csurge-xt')).toEqual({ slugs: ['vital', 'surge-xt'], bad: 0 });
  });
  it('is undefined without a list, empty for an empty one', () => {
    expect(parseListHash('')).toBeUndefined();
    expect(parseListHash('#main')).toBeUndefined();
    expect(parseListHash('#list=')).toEqual({ slugs: [], bad: 0 });
  });
  it('drops duplicates and anything that is not a slug', () => {
    expect(parseListHash('#list=vital,%E0%A4%A')).toEqual({ slugs: ['vital'], bad: 1 }); // a broken escape loses only itself
    expect(parseListHash('#list=vital,vital,%3Cscript%3E,../../x,Vital,,a--b')).toEqual({ slugs: ['vital'], bad: 4 });
  });
  it('keeps only real listings', () => {
    expect(splitKnown(['vital', 'nope'], new Map([['vital', 1]]))).toEqual({ known: ['vital'], unknown: ['nope'] });
  });
});

describe('sales on saved tools', () => {
  it('uses the picked currency and expires with the reading', () => {
    expect(liveSale({ USD: sale() }, 'USD', today)).toBeDefined();
    expect(liveSale({ USD: sale() }, 'EUR', today)).toBeUndefined();
    expect(liveSale({ USD: sale() }, 'USD', '2026-12-31')).toBeDefined();
    expect(liveSale({ USD: sale() }, 'USD', '2027-01-01')).toBeUndefined();
    const t = tool('a', { w: { USD: { store: 'x.com', checked: today, until: '2026-12-31' } } });
    expect(liveWatch(t, 'USD', today)?.store).toBe('x.com');
    expect(liveWatch(t, 'EUR', today)).toBeUndefined();
    expect(liveWatch(t, 'USD', '2027-01-01')).toBeUndefined();
  });
  it('orders sales first, then newest saved, skipping tools no longer listed', () => {
    const tools = new Map([tool('old'), tool('small', { sale: { USD: sale({ pct: 0.1 }) } }), tool('new'), tool('big', { sale: { USD: sale() } })].map((t) => [t.s, t]));
    const list = ['old', 'big', 'gone', 'small', 'new'].map((s) => ({ s, d: today }));
    expect(orderSaved(list, tools, 'USD', today).map((t) => t.s)).toEqual(['big', 'small', 'new', 'old']);
    expect(orderSaved(list, tools, 'EUR', today).map((t) => t.s)).toEqual(['new', 'small', 'big', 'old']);
  });
  it('hints on a later day, until the sale was seen; a new price hints again', () => {
    const list = [{ s: 'a', d: '2026-12-20' }, { s: 'b', d: today }, { s: 'c', d: '2026-12-20' }];
    const sales = { a: { USD: sale() }, b: { USD: sale() } };
    expect(newOnSale(list, sales, [], 'USD', today).map((x) => x.s)).toEqual(['a']);
    const seen = parseSeen(JSON.stringify(markSeen(list, sales, 'USD', today)));
    expect(newOnSale(list, sales, seen, 'USD', '2026-12-29')).toEqual([]);
    expect(newOnSale(list, { a: { USD: sale({ now: 40 }) } }, seen, 'USD', '2026-12-29')).toHaveLength(1);
    expect(parseSeen('{')).toEqual([]);
  });
});
