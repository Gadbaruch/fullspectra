import { getCollection, type CollectionEntry } from 'astro:content';
import type { Resolved } from './taxonomy';

export type Guide = CollectionEntry<'guides'>;

let cache: Map<string, Guide> | null = null;

/** Every guide, keyed by its taxonomy path ("effects/reverb", "instruments/synths/wavetable"). */
export async function getGuides(): Promise<Map<string, Guide>> {
  if (cache && import.meta.env.PROD) return cache;
  const m = new Map<string, Guide>();
  for (const g of await getCollection('guides')) {
    if (m.has(g.data.path)) throw new Error(`guides: two guides for "${g.data.path}" (${g.id}, ${m.get(g.data.path)!.id})`);
    m.set(g.data.path, g);
  }
  cache = m;
  return m;
}

export const pathOf = (r: Resolved) => [r.category.slug, r.shelf?.slug, r.sub?.slug].filter(Boolean).join('/');
export const learnHref = (path: string) => `/${path}/learn/`;

export async function guideFor(r: Resolved): Promise<Guide | undefined> {
  return (await getGuides()).get(pathOf(r));
}
