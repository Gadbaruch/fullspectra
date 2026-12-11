// A/B tests. Each experiment lists its variants; a visitor gets one at random at the moment it's
// shown, and every event from that flow carries `exp` and `v` (see Analytics.astro / KitFlow.astro).
// Nothing identifies the visitor and nothing is stored to remember the variant: the popup shows once,
// and the variant then travels in the kit link (`v=`). Results: `npm run usage` → experiments.
// To end a test: set `winner` (everyone gets it) and say so in DECISIONS.md.
export const EXPERIMENTS = {
  // Same flow, different first line on the popup: a promise of speed vs an identity hook.
  'kit-popup': {
    started: '2026-12-11',
    variants: {
      a: { title: 'Find your next tool', sub: 'Four taps, and we’ll put together a small kit that fits how you make music.' },
      b: { title: 'What kind of producer are you?', sub: 'Four taps to find out, plus a kit of tools picked for you.' },
    },
    winner: undefined as string | undefined,
  },
} as const;

export function pick<T extends string>(variants: readonly T[], rnd = Math.random): T {
  return variants[Math.floor(rnd() * variants.length) % variants.length];
}
