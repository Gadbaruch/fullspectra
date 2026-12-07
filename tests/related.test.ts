import { describe, it, expect } from 'vitest';
import { alternatives, related } from '../src/lib/related';

const L = (slug: string, category: string, keywords: string[], extra: { fixture?: boolean; rank?: number } = {}) => ({ slug, name: slug, category, keywords, ...extra });
const me = L('me', 'instruments/synths/wavetable', ['warm', 'lush', 'glassy']);
const all = [
  me,
  L('a', 'instruments/synths/granular', ['warm', 'lush']),        // same shelf, 2 shared
  L('b', 'instruments/synths/wavetable', ['cold']),               // same shelf, 0 shared
  L('c', 'instruments/synths/fm-additive', ['glassy'], { rank: 1 }),
  L('d', 'instruments/sample-based/samplers', ['warm', 'lush', 'glassy']), // same category, other shelf
  L('e', 'effects/reverb', ['lush', 'warm']),
  L('f', 'effects/delay', ['dark']),
  L('g', 'toys/musical-toys', ['glassy']),
  L('fx', 'instruments/synths/wavetable', ['warm', 'lush', 'glassy'], { fixture: true }),
];

describe('alternatives', () => {
  it('stays on the shelf and ranks by shared keywords', () => {
    expect(alternatives(me, all).map((m) => m.item.slug)).toEqual(['a', 'c', 'b']);
  });
  it('never points a real listing at a fixture', () => {
    expect(alternatives(me, all, 10).some((m) => m.item.fixture)).toBe(false);
  });
});

describe('alternatives by instrument', () => {
  it('puts the same instrument first, then shared keywords', () => {
    const P = (slug: string, instrument: string[], keywords: string[]) => ({ slug, name: slug, category: 'instruments/real-instruments/keys', keywords, instrument });
    const piano = P('piano', ['piano'], ['warm', 'lush', 'vintage']);
    const pool = [piano, P('organ', ['organ'], ['warm', 'lush', 'vintage']), P('grand', ['piano'], ['cold']), P('upright', ['piano', 'other-keys'], ['warm'])];
    expect(alternatives(piano, pool).map((m) => m.item.slug)).toEqual(['upright', 'grand', 'organ']);
  });
});

describe('related', () => {
  it('only other categories with a shared keyword', () => {
    const r = related(me, all);
    expect(r.map((m) => m.item.slug)).toEqual(['e', 'g']);
    expect(r[0].shared).toEqual(['warm', 'lush']);
  });
});
