// Alternatives (same shelf) and Related (other categories), both ranked by shared instrument, then shared keywords.
// Pure functions over a minimal shape so they can be unit-tested without Astro.

export interface Relatable {
  slug: string;
  category: string; // "cat/shelf[/sub]"
  keywords: string[];
  instrument?: string[]; // Instruments only: a piano's alternatives are other pianos first
  fixture?: boolean;
  rank?: number;
  name: string;
}

export interface Match<T> { item: T; shared: string[] }

const shelfOf = (path: string) => path.split('/').slice(0, 2).join('/');
const catOf = (path: string) => path.split('/')[0];

function rankBy<T extends Relatable>(me: T, pool: T[], limit: number, needShared = false): Match<T>[] {
  return pool
    .filter((x) => x.slug !== me.slug && (me.fixture || !x.fixture)) // real listings never point at fixtures
    .map((item) => ({ item, shared: me.keywords.filter((k) => item.keywords.includes(k)), inst: (me.instrument ?? []).filter((k) => (item.instrument ?? []).includes(k)).length }))
    .sort((a, b) =>
      b.inst - a.inst ||
      b.shared.length - a.shared.length ||
      (a.item.rank ?? Infinity) - (b.item.rank ?? Infinity) ||
      a.item.name.localeCompare(b.item.name))
    .filter((m) => !needShared || m.shared.length > 0)
    .slice(0, limit)
    .map(({ item, shared }) => ({ item, shared }));
}

/** Same shelf (any of its sub-shelves), most shared keywords first. Tools with no shared keyword still qualify. */
export function alternatives<T extends Relatable>(me: T, all: T[], limit = 3): Match<T>[] {
  return rankBy(me, all.filter((x) => shelfOf(x.category) === shelfOf(me.category)), limit);
}

/** Other categories, at least one shared keyword. */
export function related<T extends Relatable>(me: T, all: T[], limit = 3): Match<T>[] {
  return rankBy(me, all.filter((x) => catOf(x.category) !== catOf(me.category)), limit, true);
}
