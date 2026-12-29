import { getCollection, type CollectionEntry } from 'astro:content';
import { getListings, hasFreeVersion, type Listing } from './listings';

export type List = CollectionEntry<'lists'>;
export type ResolvedList = { slug: string; data: List['data']; sections: { heading: string; picks: { item: Listing; why: string }[] }[]; items: Listing[] };

export const LIST_GROUP_LABEL = {
  start: 'Where you are',
  fix: 'Fix a problem',
  ideas: 'Ideas and workflow',
  'sound-design': 'Sound design',
  genres: 'Genres',
  tech: 'Tech and formats',
  character: 'Sound and character',
} as const;

/** The few lists shown on the home page, in this order; the rest are one tap away on /lists/. */
export const HOME_LISTS = ['never-made-music', 'struggling-to-mix', 'creative-slump', 'learn-sound-design'];

/** Whole-library lists: every tool that matches, not a hand-picked few. Each has its own page, opens
 *  the Lists page, and is linked from the curated lists that pick from it. */
export const COLLECTIONS = [
  { url: '/free/', name: 'Free', premise: 'Everything that costs nothing, or has a free version you can keep using.', all: 'free tools', test: (e: Listing) => hasFreeVersion(e.data), lists: ['free-studio'] },
  { url: '/browser/', name: 'Browser based', premise: 'Everything that runs in a web browser, with nothing to install.', all: 'browser based tools', test: (e: Listing) => e.data.platforms.includes('Web'), lists: ['music-in-the-browser'] },
];

export const listHref = (slug: string) => `/lists/${slug}/`;

/** Approved lists (plus drafts in `astro dev`), each pick resolved to its listing. A pick whose
 *  listing doesn't exist (or isn't published) fails the build rather than leaving a dead link. */
export async function getLists(): Promise<ResolvedList[]> {
  const [lists, listings] = await Promise.all([getCollection('lists'), getListings()]);
  const bySlug = new Map(listings.map((e) => [e.data.slug, e]));
  return lists
    .filter((l) => l.data.status === 'approved' || import.meta.env.DEV)
    .map((l) => {
      const sections = l.data.sections.map((s) => ({
        heading: s.heading,
        picks: s.picks.map((p) => {
          const item = bySlug.get(p.tool);
          if (!item) throw new Error(`lists/${l.id}: no published listing "${p.tool}"`);
          return { item, why: p.why };
        }),
      }));
      return { slug: l.id, data: l.data, sections, items: sections.flatMap((s) => s.picks.map((p) => p.item)) };
    })
    .sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime() || a.data.title.localeCompare(b.data.title));
}
