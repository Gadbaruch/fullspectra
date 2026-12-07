/** Feel keyword hues, from the approved mockup (`KC`). Unknown keywords fall back to the spectrum. */
const KC: Record<string, string> = {
  cold: '#8FD6FF', spacey: '#9FB6FF', transparent: '#D7DDE8', lush: '#D3C3FF', dark: '#A3A8FF', bright: '#F2E28A',
  warm: '#FFB98F', gritty: '#FFA38F', glitchy: '#F2E28A', 'lo-fi': '#E3C9A3', experimental: '#8EEBCB',
  'cheap-but-special': '#D7DDE8', playful: '#FFB3D1', modular: '#8EEBCB', collaborative: '#9FE3FF', immersive: '#B79CFF',
  audiovisual: '#FF8FC0', 'beginner-friendly': '#F2E28A', 'loop-based': '#FFB98F', 'scale-locked': '#8FD6FF',
  minimal: '#D7DDE8', generative: '#8EEBCB',
};
const SPEC = ['#6FD3FF', '#9FB6FF', '#B79CFF', '#FF8FC0', '#FFB98F', '#F2E28A', '#8EEBCB'];

export function keywordColor(k: string) {
  return KC[k] ?? SPEC[[...k].reduce((t, ch) => t + ch.charCodeAt(0), 0) % SPEC.length];
}

/** The tint recipe for labels and tags: text in colour, ~5% fill, ~18% inset outline.
 *  Only the hue goes inline (`--c`); base.css draws it, darker in light mode. */
export function tint(col: string) {
  return `--c:${col}`;
}

export const GROUP = { runs: '#6FD3FF', fmt: '#B79CFF', price: '#8EEBCB', lvl: '#F2E28A' } as const;
