// Builds the public feed from the content collection (build time only).
import { getListings, summaryOf, priceLabel, priceOptions, tagsOf, type Listing } from './listings';
import { priceIn } from './currency';
import { resolvePath, href } from './taxonomy';
import { alternatives } from './related';
import { salesOf } from './sales';
import type { PublicListing, PublicSale } from './agent-feed';

export const SITE = 'https://fullspectra.org';
const abs = (path: string) => new URL(path, SITE).toString();

export function categoryName(path: string): string {
  const r = resolvePath(path);
  return r ? [r.category.name, r.shelf?.name, r.sub?.name].filter(Boolean).join(' › ') : path;
}

/** Real, approved listings only (never fixtures or drafts), most known first. */
export async function publicListings(): Promise<PublicListing[]> {
  const all = (await getListings()).filter((e) => !e.data.fixture && e.data.status === 'approved');
  const pool = all.map((e) => ({ slug: e.data.slug, name: e.data.name, category: e.data.category, keywords: e.data.keywords.map((k) => k.k), instrument: e.data.instrument, rank: e.data.rank }));
  return all.map((e, i) => toPublic(e, alternatives(pool[i], pool).map((m) => m.item.slug)));
}

function toPublic(e: Listing, alts: string[]): PublicListing {
  const d = e.data;
  const eur = priceIn(d, 'EUR');
  const sales = salesOf(d.slug);
  const sale: PublicSale[] = (['USD', 'EUR'] as const).flatMap((c) => {
    const s = sales[c];
    return s ? [{ currency: c, current: s.current, regular: s.regular, percent_off: Math.round(s.pct * 100), store: s.store, url: s.url, checked: s.checked }] : [];
  });
  return {
    slug: d.slug,
    name: d.name,
    page: abs(href.tool(d.slug)),
    developer: d.developer,
    website: d.url,
    category: categoryName(d.category),
    category_path: d.category,
    summary: summaryOf(e),
    sets_it_apart: d.differentiators.map((x) => x.text),
    feels: d.keywords.map((k) => k.k),
    tags: tagsOf(d),
    runs_on: d.platforms,
    formats: d.formats,
    price: { model: d.price_model, usd: d.price_usd, ...(d.price_usd_est && { usd_estimated: true }), eur: eur.value, eur_estimated: eur.estimated, label: priceLabel(d, 'USD'), ...(d.price_note && { note: d.price_note }), ...(d.prices && { options: priceOptions(d).map((o) => ({ label: o.label, platforms: o.runs, usd: o.usd.value, usd_estimated: o.usd.estimated, eur: o.eur.value, eur_estimated: o.eur.estimated, ...(o.note && { note: o.note }) })) }) },
    sale,
    level: d.difficulty,
    level_reason: d.difficulty_reason,
    first_release: d.first_release,
    last_update: d.last_update,
    ...(d.licence && { licence: d.licence }),
    stores: d.stores.map((s) => ({ label: s.label, url: s.url })),
    alternatives: alts,
    used_by: d.used_by.map((u) => ({ who: u.who, what: u.what, source: u.source_url })),
    demos: d.demos.map((v) => `https://www.youtube.com/watch?v=${v.youtube_id}`),
    ...(d.images[0] && { image: abs(d.images[0].src) }),
    added: d.added.toISOString().slice(0, 10),
  };
}
