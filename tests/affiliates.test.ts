import { describe, expect, it } from 'vitest';
import file from '../data/affiliates.json';
import { outLink, problems, type Program } from '../src/lib/affiliates';

const base: Program = { id: 'shop', name: 'Shop', hosts: ['shop.com'], apply: '', params: {}, deeplink: '' };
const tagged = { ...base, params: { aff: 'a b' } };
const network = { ...base, deeplink: 'https://net.example/c?id=7&to={url}' };

describe('affiliate links', () => {
  it('leaves links alone until an ID is filled in', () => {
    expect(outLink('https://shop.com/x?a=1', [base])).toEqual({ href: 'https://shop.com/x?a=1', rel: 'nofollow noopener', host: 'shop.com' });
  });
  it('adds the ID, keeps the existing query and #part, and marks the link sponsored', () => {
    const l = outLink('https://www.shop.com/x?a=1#buy', [tagged]);
    expect(l.href).toBe('https://www.shop.com/x?a=1&aff=a+b#buy');
    expect(l.rel).toBe('sponsored nofollow noopener');
  });
  it('wraps network links and still reports the real store', () => {
    const l = outLink('https://shop.com/x?a=1&b=$&', [network]);
    expect(new URL(l.href).searchParams.get('to')).toBe('https://shop.com/x?a=1&b=$&');
    expect(l.host).toBe('shop.com');
  });
  it('never matches other sites, lookalikes or support subdomains', () => {
    for (const u of ['https://other.com/', 'https://notshop.com/', 'https://shop.com.evil.com/', 'https://support.shop.com/', 'not a url'])
      expect(outLink(u, [tagged]).href).toBe(u);
  });
  it('catches broken settings', () => {
    expect(problems([{ ...base, deeplink: 'https://net.example/c' }])).toHaveLength(1);
    expect(problems([{ ...base, deeplink: 'http://net.example/{url}' }])).toHaveLength(1);
    expect(problems([{ ...base, params: { aff: '' } }])).toHaveLength(1);
    expect(problems([{ ...base, hosts: ['www.shop.com'] }])).toHaveLength(1);
    expect(problems([base, { ...base, id: 'two' }])).toHaveLength(1);
  });
  it('has a valid data/affiliates.json', () => {
    expect(problems(file.programs as Program[])).toEqual([]);
  });
});
