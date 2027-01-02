import { describe, expect, it } from 'vitest';
import { lintListing } from '../src/lib/listing-lint';
import { delayFor, mayRead } from '../scripts/agent/get';

describe('research fetches', () => {
  it('stay out when a site keeps Claude’s crawlers out', () => {
    expect(mayRead('User-agent: ClaudeBot\nDisallow: /\n\nUser-agent: *\nAllow: /', '/x')).toBe(false);
    expect(mayRead('User-agent: *\nDisallow: /private', '/private/a')).toBe(false);
    expect(mayRead('User-agent: *\nDisallow: /private', '/x')).toBe(true);
    expect(mayRead('', '/x')).toBe(true);
  });
  it('keep the site’s own crawl delay, never under 3 s', () => {
    expect(delayFor('User-agent: *\nCrawl-delay: 30')).toBe(30_000);
    expect(delayFor('Crawl-delay: 1')).toBe(3000);
    expect(delayFor('')).toBe(3000);
  });
});

describe('listing lint', () => {
  const base = { added: new Date('2027-01-03'), platforms: ['macOS'], platforms_note: 'macOS 11 or later' };
  it('passes a clean listing', () => {
    expect(lintListing(base)).toEqual([]);
    expect(lintListing({ ...base, platforms_note: 'System requirements not stated' })).toEqual([]);
    expect(lintListing({ ...base, platforms: ['Web'], platforms_note: undefined })).toEqual([]);
    expect(lintListing({ ...base, price_note: 'Includes a search tool for presets' })).toEqual([]);
  });
  it('flags research remarks and missing system versions', () => {
    expect(lintListing({ ...base, price_note: '$149 at Plugin Boutique (search results)' })).toHaveLength(1);
    expect(lintListing({ ...base, community: { sentiment: 'Reddit not reachable from this session.' } })).toHaveLength(1);
    expect(lintListing({ ...base, platforms_note: 'Windows, macOS' })).toHaveLength(1);
  });
  it('leaves older listings alone', () => {
    expect(lintListing({ ...base, added: new Date('2027-01-02'), platforms_note: undefined })).toEqual([]);
  });
});
