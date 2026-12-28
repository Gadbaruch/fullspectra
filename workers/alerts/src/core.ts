// Sale emails: what to send and how it reads. Pure, no network or database (tests/alerts.test.ts).
// Whether something is on sale is NOT decided here: the site's saleFor() rule does that at build time
// and /saved/watched.json carries the result.
import { money, type Currency } from '../../../src/lib/currency';
import { MIN_DISCOUNT } from '../../../src/lib/prices';
import { liveSale, type SavedSale, type WatchedFile } from '../../../src/lib/saved-core';

/** { slug: [lowest price we told them, last day we saw it on sale] } */
export type Seen = Record<string, [number, string]>;
export interface Due { slug: string; name: string; dev: string; sale: SavedSale }
export interface Mail { subject: string; html: string; text: string }

/** A sale that vanishes for less than this and comes back is the same sale, not news. */
export const GAP_DAYS = 7;
const daysBetween = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 86_400_000;

/** Which sales are news for this person, and what to remember once they've been told. */
export function dueSales(slugs: string[], cur: Currency, seen: Seen, file: WatchedFile, today: string): { due: Due[]; next: Seen } {
  const due: Due[] = [], next: Seen = {};
  for (const slug of slugs) {
    const prev = seen[slug], t = file[slug], sale = liveSale(t?.sale, cur, today);
    if (!sale) {
      if (prev && daysBetween(prev[1], today) <= GAP_DAYS) next[slug] = prev;
      continue;
    }
    if (!prev || sale.now <= prev[0] * (1 - MIN_DISCOUNT)) due.push({ slug, name: t.n, dev: t.d, sale });
    next[slug] = [prev ? Math.min(prev[0], sale.now) : sale.now, today];
  }
  due.sort((a, b) => b.sale.pct - a.sale.pct);
  return { due, next };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const day = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const some = (names: string[], max: number) => (names.length <= max ? names.join(', ') : `${names.slice(0, max).join(', ')} and ${names.length - max} more`);
const P = 'margin:0 0 16px;font-size:16px;line-height:1.5;color:#20242c';
const SMALL = 'margin:0 0 8px;font-size:13px;line-height:1.5;color:#5b6270';
const button = (href: string, label: string) => `<p style="margin:24px 0"><a href="${esc(href)}" style="display:inline-block;padding:12px 22px;border-radius:9px;background:#c6b2ff;color:#0c0f14;font-size:16px;font-weight:600;text-decoration:none">${esc(label)}</a></p>`;
const page = (body: string, foot: string) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;padding:24px 16px;background:#ffffff;font-family:-apple-system,'Segoe UI',Roboto,Arial,sans-serif"><div style="max-width:560px;margin:0 auto">${body}<div style="margin-top:32px;padding-top:16px;border-top:1px solid #e3e6eb">${foot}</div></div></body></html>`;

export function confirmMail(site: string, token: string, names: string[]): Mail {
  const link = `${site}/saved/alerts/#confirm=${token}`;
  const what = names.length === 1 ? names[0] : `${names.length} tools`;
  const list = some(names, 12);
  return {
    subject: 'Confirm your sale emails',
    html: page(
      `<p style="${P}">You asked us to email you when ${esc(what)} ${names.length === 1 ? 'is' : 'are'} discounted.</p>${button(link, 'Yes, email me')}${names.length > 1 ? `<p style="${SMALL}">${esc(list)}</p>` : ''}`,
      `<p style="${SMALL}">Didn't ask for this? Ignore it: you won't hear from us, and your address is deleted within three days.</p><p style="${SMALL}">If you already get these emails, this list replaces the old one.</p><p style="${SMALL}">Fullspectra, a guide to music software. Milan, Italy.</p>`),
    text: `You asked us to email you when ${what} ${names.length === 1 ? 'is' : 'are'} discounted.\n\nConfirm: ${link}\n${names.length > 1 ? `\n${list}\n` : ''}\nDidn't ask for this? Ignore it: you won't hear from us, and your address is deleted within three days.\nIf you already get these emails, this list replaces the old one.\n\nFullspectra, a guide to music software. Milan, Italy.\n`,
  };
}

export function saleMail(site: string, key: string, cur: Currency, due: Due[]): Mail {
  const stop = `${site}/saved/alerts/#stop=${key}`;
  const page1 = (d: Due) => `${site}/tools/${d.slug}/?utm_source=sale-email`;
  const [a] = due;
  const on = (d: Due) => (d.sale.on ? ` for ${d.sale.on}` : '');
  const off = (d: Due) => `${Math.round(d.sale.pct * 100)}% off`;
  return {
    subject: due.length === 1 ? `${a.name} is ${money(cur, a.sale.now)} (was ${money(cur, a.sale.was)})` : `On sale now: ${some(due.map((d) => d.name), 2)}`,
    html: page(
      `<p style="${P}">${due.length === 1 ? 'A tool' : `${due.length} tools`} on your list just went on sale.</p>` + due.map((d) => `<div style="padding:16px 0;border-top:1px solid #e3e6eb"><p style="margin:0;font-size:18px;font-weight:600"><a href="${esc(page1(d))}" style="color:#20242c">${esc(d.name)}</a></p><p style="${SMALL}">${esc(d.dev)}</p><p style="margin:0;font-size:16px;line-height:1.5;color:#20242c"><strong>${money(cur, d.sale.now)}</strong> <s style="color:#5b6270">${money(cur, d.sale.was)}</s> ${off(d)}${esc(on(d))} at <a href="${esc(d.sale.url)}" style="color:#20242c">${esc(d.sale.store)}</a></p><p style="margin:2px 0 0;font-size:13px;color:#5b6270">Price checked ${day(d.sale.checked)}</p></div>`).join(''),
      `<p style="${SMALL}">Prices are read from the official store and can change at any time. Nobody pays to be in these emails.</p><p style="${SMALL}">You get this because you asked for sale emails on Fullspectra. <a href="${esc(stop)}" style="color:#5b6270">Unsubscribe</a>. To change the tools, open your <a href="${esc(site)}/saved/" style="color:#5b6270">saved tools</a> in the browser you saved them in.</p><p style="${SMALL}">Fullspectra, a guide to music software. Milan, Italy.</p>`),
    text: `${due.length === 1 ? 'A tool' : `${due.length} tools`} on your list just went on sale.\n\n${due.map((d) => `${d.name} (${d.dev})\n${money(cur, d.sale.now)}, was ${money(cur, d.sale.was)}, ${off(d)}${on(d)} at ${d.sale.store}. Checked ${day(d.sale.checked)}.\n${page1(d)}`).join('\n\n')}\n\nPrices are read from the official store and can change at any time. Nobody pays to be in these emails.\n\nUnsubscribe: ${stop}\n\nFullspectra, a guide to music software. Milan, Italy.\n`,
  };
}
