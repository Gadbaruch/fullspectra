import { describe, it, expect } from 'vitest';
// @ts-expect-error plain JS worker module
import { normaliseLink } from '../workers/flags/src/add.js';

describe('+ Add a tool: link checks', () => {
  it('cleans tracking and accepts bare domains', () => {
    expect(normaliseLink('https://www.maker.com/synth?utm_source=ig&igsh=abc&v=2#top').link).toBe('https://www.maker.com/synth?v=2');
    expect(normaliseLink('maker.com/thing').link).toBe('https://maker.com/thing');
  });
  it('flags social posts so a name is asked for', () => {
    expect(normaliseLink('https://www.instagram.com/p/XYZ/?igsh=1').social).toBe(true);
    expect(normaliseLink('https://github.com/a/b').social).toBe(false);
  });
  it('refuses junk, private addresses, shorteners and our own site', () => {
    for (const bad of ['', 'javascript:alert(1)', 'ftp://x.com', 'http://localhost:3000', 'http://192.168.1.1/', 'http://[::1]/', 'https://user:pw@x.com', 'nodot']) {
      expect(normaliseLink(bad).error, bad).toBeTruthy();
    }
    expect(normaliseLink('https://bit.ly/abc').error).toBe('short');
    expect(normaliseLink('https://fullspectra.org/tools/x/').error).toBe('own');
    expect(normaliseLink('https://x.com/' + 'a'.repeat(600)).error).toBe('link');
  });
});
