import { describe, it, expect } from 'vitest';
import { buildKit, fits, fromQuery, toQuery, producerType, why, type KitTool, type Answers } from '../src/lib/kit-core';
import { pick } from '../src/lib/experiments';

const T = (o: Partial<KitTool> & { s: string }): KitTool => ({ n: o.s, d: `dev-${o.s}`, c: 'effects/reverb', f: [], t: [], l: 'beginner', p: ['macOS', 'Windows'], free: false, eur: 40, usd: 45, img: '/x.jpg', sum: '', ...o });
const A: Answers = { g: ['lofi'], l: 'start', w: 'mix', b: '50', on: ['mac'] };

const tools: KitTool[] = [
  T({ s: 'free-comp', c: 'effects/dynamics', free: true, eur: 0, f: ['warm'] }),
  T({ s: 'free-eq', c: 'effects/eq-filter', free: true, eur: 0 }),
  T({ s: 'free-meter', c: 'utilities/metering-analysis', free: true, eur: 0 }),
  T({ s: 'paid-comp', c: 'effects/dynamics', eur: 39, f: ['vintage', 'warm'] }),
  T({ s: 'paid-tape', c: 'effects/saturation-distortion', eur: 29, f: ['lo-fi'] }),
  T({ s: 'paid-verb', c: 'effects/reverb', eur: 45 }),
  T({ s: 'pricey', c: 'effects/dynamics', eur: 299 }),
  T({ s: 'expert-thing', c: 'effects/dynamics', l: 'expert', free: true, eur: 0 }),
  T({ s: 'win-only', c: 'effects/dynamics', p: ['Windows'], free: true, eur: 0 }),
  T({ s: 'web-toy', c: 'toys/musical-toys', p: ['Web'], free: true, eur: 0, f: ['lo-fi', 'playful'] }),
  T({ s: 'lib', c: 'code/web-audio-libraries', p: ['Web'], free: true, eur: 0 }),
];

describe('Find my next tool', () => {
  it('reads answers back from a shared link and drops junk', () => {
    expect(fromQuery(new URLSearchParams(toQuery(A)))).toEqual(A);
    expect(fromQuery(new URLSearchParams('g=lofi,<x>&l=start&w=mix&b=50&on=mac'))?.g).toEqual(['lofi']);
    expect(fromQuery(new URLSearchParams('g=lofi&l=start&w=nope&b=50&on=mac'))).toBeUndefined();
  });
  it('respects device, level and budget', () => {
    const ok = (s: string) => fits(tools.find((t) => t.s === s)!, A);
    expect(ok('pricey')).toBe(false);
    expect(ok('expert-thing')).toBe(false);
    expect(ok('win-only')).toBe(false);
    expect(ok('web-toy')).toBe(true); // browser tools work anywhere
    expect(ok('lib')).toBe(false);    // code libraries only for the weird side
  });
  it('builds a kit: free picks, paid within budget, a wildcard, no repeats', () => {
    const k = buildKit(tools, A);
    expect(k.free.map((t) => t.s).sort()).toEqual(['free-comp', 'free-eq', 'free-meter']);
    expect(k.paid.every((t) => !t.free && t.eur <= 50)).toBe(true);
    expect(k.paid.map((t) => t.s)).toContain('paid-comp');
    expect(k.wild?.s).toBe('web-toy');
    const all = [...k.free, ...k.paid, k.wild!].map((t) => t.s);
    expect(new Set(all).size).toBe(all.length);
    expect(buildKit(tools, A)).toEqual(k); // same answers, same kit
  });
  it('free-only budgets get more free picks instead of paid ones', () => {
    const k = buildKit(tools, { ...A, b: 'free' });
    expect([...k.free, ...k.paid].every((t) => t.free)).toBe(true);
    expect(k.paidLabel).toBe('More free picks');
  });
  it('names the producer type and explains each pick', () => {
    expect(producerType(A)).toBe('Fresh lo-fi mix fixer');
    expect(why(tools[3], A)).toMatch(/vintage|warm/);
    expect(why(tools[9], A)).toContain('in your browser');
  });
  it('splits A/B variants roughly evenly', () => {
    const n = { a: 0, b: 0 } as Record<string, number>;
    for (let i = 0; i < 2000; i++) n[pick(['a', 'b'])]++;
    expect(Math.abs(n.a - n.b)).toBeLessThan(300);
  });
});
