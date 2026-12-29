import { describe, it, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import { devSlug, tinyId, parseState, serializeState, matches, priceFor, rangeText, clickStop, colorAt, emptyState, anyActive, mergeQuery, rememberState } from '../src/lib/filter-core';

const row = { price: 49, level: 'intermediate', runs: ['macOS', 'Windows'], fmt: ['VST3', 'AU'], feels: ['warm', 'gritty', 'lush'] };
const st = (q: string) => parseState(new URLSearchParams(q), ['warm', 'gritty', 'lush', 'cold']);

describe('URL state', () => {
  it('round-trips non-default values', () => {
    const q = 'feel=warm,lush&runs=macOS&fmt=VST3&price=1-3&level=0-1&sort=newest';
    expect(serializeState(st(q))).toBe(q);
  });
  it('keeps a clean URL for the default state', () => {
    expect(serializeState(emptyState())).toBe('');
    expect(anyActive(st(''))).toBe(false);
  });
  it('drops unknown values and clamps ranges', () => {
    const s = st('feel=warm,pristine&runs=Amiga,Linux&price=9-2&level=x&sort=bogus');
    expect(s.feels).toEqual(['warm']);
    expect(s.runs).toEqual(['Linux']);
    expect(s.price).toEqual([2, 5]);
    expect(s.level).toEqual([0, 3]);
    expect(s.sort).toBe('known');
  });
});

describe('tinyId', () => {
  it('gives every listing its own six characters', () => {
    const slugs = readdirSync('data/listings').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
    const ids = new Set(slugs.map(tinyId));
    expect(ids.size).toBe(slugs.length);
    for (const id of ids) expect(id).toMatch(/^[0-9a-z]{6}$/);
  });
});

describe('matches', () => {
  it('shows everything by default', () => expect(matches(row, emptyState())).toBe(true));
  it('feels narrow (AND)', () => {
    expect(matches(row, st('feel=warm,lush'))).toBe(true);
    expect(matches(row, st('feel=warm,cold'))).toBe(false);
  });
  it('tags narrow (AND) and unknown tags are dropped', () => {
    const t = { ...row, tags: ['emulation', 'experimental'] };
    expect(matches(t, st('tag=emulation'))).toBe(true);
    expect(matches(t, st('tag=emulation,ai'))).toBe(false);
    expect(matches(row, st('tag=ai'))).toBe(false);
    expect(st('tag=ai,shiny').tags).toEqual(['ai']);
    expect(serializeState(st('feel=warm&tag=ai,emulation'))).toBe('feel=warm&tag=ai,emulation');
  });
  it('instruments widen (OR), unknown values are dropped', () => {
    const p = { ...row, inst: ['piano'] };
    expect(matches(p, st('inst=piano,organ'))).toBe(true);
    expect(matches(p, st('inst=organ'))).toBe(false);
    expect(matches(row, st('inst=piano'))).toBe(false);
    expect(st('inst=organ,kazoo').inst).toEqual(['organ']);
    expect(serializeState(st('feel=warm&inst=piano,organ'))).toBe('feel=warm&inst=piano,organ');
    expect(anyActive(st('inst=piano'))).toBe(true);
  });
  it('developers widen (OR) and need a slug', () => {
    const d = { ...row, dev: 'valhalla-dsp' };
    expect(matches(d, st('dev=u-he,valhalla-dsp'))).toBe(true);
    expect(matches(d, st('dev=u-he'))).toBe(false);
    expect(st('dev=u-he,Bad Name,valhalla-dsp').dev).toEqual(['u-he', 'valhalla-dsp']);
    expect(devSlug('Valhalla DSP')).toBe('valhalla-dsp');
    expect(devSlug('Jambl GmbH')).toBe('jambl-gmbh');
  });
  it('release year range', () => {
    const y = (year: number) => ({ ...row, year });
    expect(matches(y(2008), st('released=3-6'))).toBe(false); // since 2015
    expect(matches(y(2015), st('released=3-6'))).toBe(true);
    expect(matches(y(2019), st('released=0-3'))).toBe(false); // up to 2015
    expect(matches(y(2004), st('released=0-0'))).toBe(true); // before 2005
    expect(matches(y(2005), st('released=0-0'))).toBe(false);
    expect(matches(row, st('released=3-6'))).toBe(true); // no year: not filtered out
    expect(serializeState(st('released=3-6'))).toBe('released=3-6');
    expect(rangeText('released', [3, 6])).toBe('Since 2015');
    expect(rangeText('released', [0, 2])).toBe('Up to 2010');
    expect(rangeText('released', [0, 0])).toBe('Before 2005');
    expect(rangeText('released', [2, 4])).toBe('2010–2020');
    expect(rangeText('released', [0, 6])).toBeNull();
  });
  it('options within a group widen (OR)', () => {
    expect(matches(row, st('runs=Linux,Windows'))).toBe(true);
    expect(matches(row, st('runs=Linux'))).toBe(false);
    expect(matches(row, st('fmt=AAX'))).toBe(false);
  });
  it('price uses stop values and $500+ is open-ended', () => {
    expect(matches(row, st('price=0-2'))).toBe(true); // up to $50
    expect(matches(row, st('price=0-1'))).toBe(false); // up to $25
    expect(matches({ ...row, price: 999 }, st('price=4-5'))).toBe(true);
    expect(matches({ ...row, price: 0 }, st('price=0-0'))).toBe(true);
  });
  it('level range', () => {
    expect(matches(row, st('level=1-1'))).toBe(true);
    expect(matches(row, st('level=2-3'))).toBe(false);
  });
});

describe('slider helpers', () => {
  it('range text matches the mockup', () => {
    expect(rangeText('price', [0, 5])).toBeNull();
    expect(rangeText('price', [0, 0])).toBe('Free only');
    expect(rangeText('price', [0, 3])).toBe('Up to $100');
    expect(rangeText('price', [2, 5])).toBe('$50 and up');
    expect(rangeText('price', [1, 3])).toBe('$25–$100');
    expect(rangeText('level', [1, 2])).toBe('Intermediate–Advanced');
    expect(rangeText('level', [3, 3])).toBe('Expert');
  });
  it('clicking a stop extends or moves the nearer thumb', () => {
    expect(clickStop([2, 4], 0)).toEqual([0, 4]);
    expect(clickStop([2, 4], 5)).toEqual([2, 5]);
    expect(clickStop([0, 5], 1)).toEqual([1, 5]);
    expect(clickStop([0, 5], 4)).toEqual([0, 4]);
  });
  it('interpolates gradient colours', () => {
    expect(colorAt(['#000000', '#ffffff'], 0.5)).toBe('#808080');
    expect(colorAt(['#7EE08A', '#F2E28A', '#FF7F7F'], 1)).toBe('#ff7f7f');
  });
});

describe('fringe ↔ mainstream', () => {
  it('round-trips and filters by scene', () => {
    expect(serializeState(st('scene=0-1'))).toBe('scene=0-1');
    expect(matches({ ...row, scene: 0 }, st('scene=0-1'))).toBe(true);
    expect(matches({ ...row, scene: 4 }, st('scene=0-1'))).toBe(false);
    expect(rangeText('scene', [0, 0])).toBe('Fringe');
    expect(rangeText('scene', [3, 4])).toBe('Big company–Mainstream');
    expect(rangeText('scene', [0, 4])).toBe(null);
  });
});

describe('filters persist across pages', () => {
  it("keeps remembered filters, and the page URL's own keys win", () => {
    const q = mergeQuery('price=0-0&feel=warm', new URLSearchParams('feel=cold&tag=ai'));
    expect(q.get('price')).toBe('0-0');
    expect(q.get('feel')).toBe('cold');
    expect(q.get('tag')).toBe('ai');
  });
  it("carries filters a page can't show, until cleared", () => {
    const carried = st('feel=warm,lush&dev=xfer-records');
    const here = { feels: (v: string) => v === 'warm', dev: () => false, inst: () => false };
    const s = { ...emptyState(), price: [0, 0] as [number, number] }; // warm toggled off here, Free on
    const r = rememberState(s, carried, here);
    expect(r.feels).toEqual(['lush']);
    expect(r.dev).toEqual(['xfer-records']);
    expect(r.price).toEqual([0, 0]);
  });
});

describe('per-platform prices', () => {
  const proq = {
    price: 29.99, level: 'intermediate', runs: ['macOS', 'Windows', 'iOS'], fmt: ['VST3'], feels: [],
    opts: [{ r: ['macOS', 'Windows'], price: 199 }, { r: ['iOS'], price: 29.99 }],
  };
  it('uses the cheapest option with no platform chosen', () => {
    expect(priceFor(proq, st(''))).toBe(29.99);
    expect(matches(proq, st('price=0-2'))).toBe(true);
  });
  it('uses the chosen platform price when Runs on is set', () => {
    expect(priceFor(proq, st('runs=Windows'))).toBe(199);
    expect(matches(proq, st('runs=Windows&price=0-2'))).toBe(false);
    expect(matches(proq, st('runs=iOS&price=0-2'))).toBe(true);
    expect(priceFor(proq, st('runs=Windows,iOS'))).toBe(29.99);
  });
});
