// A/B tests. Each experiment lists its variants; a visitor gets one at random at the moment it's
// shown, and every event from that flow carries `exp` and `v` (see Analytics.astro / KitFlow.astro).
// Nothing identifies the visitor. For the popup nothing is stored to remember the variant: it shows once,
// and the variant then travels in the kit link (`v=`). Results: `npm run usage` → experiments.
// To end a test: set `winner` (everyone gets it) and say so in DECISIONS.md.
export const EXPERIMENTS = {
  // a, b: same flow, different first line on the popup (a promise of speed vs an identity hook). c: a new flow.
  'kit-popup': {
    started: '2026-12-11',
    variants: {
      a: { title: 'Find your next tool', sub: 'Four taps, and we’ll put together a small kit that fits how you make music.' },
      b: { title: 'What kind of producer are you?', sub: 'Four taps to find out, plus a kit of tools picked for you.' },
      // The popup that opens on the first question (30 Dec 2026). Its own letter, so results split old from new.
      c: { title: 'Find your next tool', sub: 'Four quick taps and we’ll pick a few that fit you. Free, no sign-up.' },
    },
    winner: 'c' as string | undefined, // a and b tied (14–29 Dec 2026: 18 of 123 vs 17 of 127 started), so the flow changed instead
  },
  // The home page's opening words: discovery, obsession and fit, or the whole service. `{n}` = tool count.
  // Kept for the tab only (sessionStorage `fs-home-v`), so going back shows the same words. `/?v=b` previews one, uncounted.
  // Events: Home view, Home act (what they did first and after). Results: `npm run usage` → home_test.
  'home-promise': {
    started: '2026-12-29',
    variants: {
      a: { title: 'Your next favourite music tool is one you’ve never heard of.', sub: 'Tell us how you make music. We’ll pick the ones that fit your sound, level and budget, out of {n} plugins, apps and instruments.' },
      b: { title: 'Find your next obsession.', sub: 'Tell us how you make music. We’ll pick the plugins, apps and instruments that fit you, out of {n}.' },
      c: { title: 'Find it. Hear it. Compare it. Keep it.', sub: '{n} music tools in one place, each with its price, what sets it apart and the alternatives. Free to use, no account.' },
    },
    winner: 'b' as string | undefined, // Gad, 29 Dec 2026: his pick and wording, not a result (too few visitors to tell)
  },
} as const;

export function pick<T extends string>(variants: readonly T[], rnd = Math.random): T {
  return variants[Math.floor(rnd() * variants.length) % variants.length];
}
