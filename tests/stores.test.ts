import { describe, expect, it } from 'vitest';
import file from '../data/stores/plugin-boutique.json';
import { dearer, isCurrent, maker, nameKeys, norm, pageProblem, parseStorePage, sitemapProducts } from '../src/lib/stores';

const page = (name: string, by: string, extra = '<a data-testid="add-to-cart">Add</a>') =>
  `<a href="/manufacturers/1-Other">Other</a>${' '.repeat(1600)}<a class="x" href="/manufacturers/77-Arturia">${by}</a><div><h1 class="t">\n ${name} </h1></div>
   <div data-e="{&quot;event&quot;:&quot;view_item&quot;,&quot;ecommerce&quot;:{&quot;items&quot;:[{&quot;currency&quot;:&quot;USD&quot;,&quot;price&quot;:49.0}]}}">${extra}`;
const tool = { name: 'Bus EXCITER-104', developer: 'Arturia' };

describe('shop links', () => {
  it('reads products from the sitemap', () => {
    expect(sitemapProducts('<loc>https://www.pluginboutique.com/products/12477-Bus-EXCITER-104</loc><loc>https://www.pluginboutique.com/categories/3-Synth</loc>'))
      .toEqual([{ url: 'https://www.pluginboutique.com/products/12477-Bus-EXCITER-104', key: 'busexciter104' }]);
  });
  it('matches names with or without the maker, but never another version', () => {
    expect(nameKeys('Arturia Pigments', 'Arturia')).toContain('pigments');
    expect(nameKeys('Diva', 'u-he')).toContain('uhediva');
    expect(nameKeys('Punch 2', 'Rob Papen')).not.toContain('punch');
    expect(norm('Tape+ Machine')).toBe('tapeplusmachine');
    expect(maker('BABY Audio')).toBe(maker('Baby Audio Software'));
  });
  it('accepts the right page and says why others fail', () => {
    expect(pageProblem(parseStorePage(page('Bus EXCITER-104', 'Arturia')), tool)).toBeUndefined();
    expect(pageProblem(parseStorePage(page('Bus EXCITER-104', 'Other')), tool)).toMatch(/different maker/);
    expect(pageProblem(parseStorePage(page('Bus EXCITER-104 Upgrade', 'Arturia')), tool)).toMatch(/different product/);
    expect(pageProblem(parseStorePage(page('Bus EXCITER-104', 'Arturia', '')), tool)).toBe('not for sale');
    expect(pageProblem(parseStorePage('<p>nothing</p>'), tool)).toBe('page not understood');
  });
  it('hides a dearer shop, allowing for tax and rounding', () => {
    expect(dearer({ price: 49, currency: 'USD' }, 49, 1.16)).toBe(false);
    expect(dearer({ price: 49, currency: 'USD' }, 29, 1.16)).toBe(true);
    expect(dearer({ price: 51.85, currency: 'EUR' }, 49, 1.16)).toBe(false); // €51.85 with VAT = $49
    expect(dearer({ price: 60, currency: 'GBP' }, 49, 1.16)).toBe(true);
    expect(dearer({ price: 60, currency: 'EUR' }, undefined, 1.16)).toBe(false);
  });
  it('drops links not seen for a long time', () => {
    expect(isCurrent('2026-12-01', new Date('2026-12-29'))).toBe(true);
    expect(isCurrent('2026-10-01', new Date('2026-12-29'))).toBe(false);
  });
  it('only links shop product pages in data/stores', () => {
    for (const p of Object.values(file.products) as { url: string }[]) expect(p.url).toMatch(/^https:\/\/www\.pluginboutique\.com\/(meta_)?products\/\d+-/);
  });
});
