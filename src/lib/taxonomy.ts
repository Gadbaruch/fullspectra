import raw from '../../data/taxonomy.json';

export type CatKey = 'ws' | 'in' | 'fx' | 'ut' | 'ty' | 'co';

export interface SubShelf { slug: string; name: string; description: string; intro?: string }
export interface Shelf { slug: string; name: string; description: string; intro?: string; sub_shelves: SubShelf[] }
export interface Category {
  key: CatKey; slug: string; name: string; accent: string;
  card_description: string; intro: string; hint: string; shelves: Shelf[];
}

export const categories = (raw as { categories: Category[] }).categories;

/** The one shared Feels vocabulary. Any listing may use any of them; pages show the ones their tools use. */
export const FEELS: readonly string[] = (raw as { feels: string[] }).feels;

/** Top-level URL segments that a category slug must never take. */
export const RESERVED = ['tools', 'feels', 'new', 'added', 'search', 'about', 'suggest', 'report', 'developers', 'rss.xml', 'sitemap.xml', 'api', 'llms.txt', 'llms-full.txt', 'privacy', 'ai', 'interview', 'kit'];

for (const c of categories) {
  for (const s of c.shelves) if (s.sub_shelves.some((x) => x.slug === 'learn')) throw new Error(`taxonomy: "learn" is reserved for guides (${c.slug}/${s.slug})`);
  if (RESERVED.includes(c.slug)) throw new Error(`taxonomy: category slug "${c.slug}" collides with a reserved route`);
}

export interface Resolved {
  category: Category;
  shelf?: Shelf;
  sub?: SubShelf;
}

/** Resolve "cat/shelf[/sub]" to taxonomy nodes, or null if the path doesn't exist. */
export function resolvePath(path: string): Resolved | null {
  const [c, s, x, ...rest] = path.split('/');
  if (rest.length) return null;
  const category = categories.find((k) => k.slug === c);
  if (!category) return null;
  if (!s) return { category };
  const shelf = category.shelves.find((k) => k.slug === s);
  if (!shelf) return null;
  if (!x) return { category, shelf };
  const sub = shelf.sub_shelves.find((k) => k.slug === x);
  return sub ? { category, shelf, sub } : null;
}

/** A listing path is valid when it exists and is filed at the deepest level that exists. */
export function validateListingPath(path: string): string | null {
  const r = resolvePath(path);
  if (!r) return `category "${path}" is not in data/taxonomy.json`;
  if (!r.shelf) return `category "${path}" must include a shelf`;
  if (!r.sub && r.shelf.sub_shelves.length) {
    return `category "${path}" must be filed at a sub-shelf (${r.shelf.sub_shelves.map((x) => x.slug).join(', ')})`;
  }
  return null;
}

export const href = {
  home: '/',
  category: (c: Category) => `/${c.slug}/`,
  shelf: (c: Category, s: Shelf) => `/${c.slug}/${s.slug}/`,
  sub: (c: Category, s: Shelf, x: SubShelf) => `/${c.slug}/${s.slug}/${x.slug}/`,
  tool: (slug: string) => `/tools/${slug}/`,
};

export function introFor(r: Resolved): string {
  if (r.sub) return r.sub.intro ?? `${r.sub.description} Part of ${r.shelf!.name}.`;
  if (r.shelf) return r.shelf.intro ?? `${r.shelf.description} ${r.category.hint}`;
  return r.category.intro;
}
