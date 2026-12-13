// Each category and subcategory gets its own colour, kept in its top-level family: the hue is spread
// across a window around the family accent (categories ±26°, subcategories ±9° around their parent, so no colour crosses into a neighbouring family),
// with the accent's saturation and lightness. Deterministic from the taxonomy order.
import type { Category, Shelf, SubShelf } from './taxonomy';

const hexToHsl = (hex: string) => {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s * 100, l * 100];
};
const hslToHex = (h: number, s: number, l: number) => {
  s /= 100; l /= 100;
  const f = (n: number) => { const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0'); };
  return `#${f(0)}${f(8)}${f(4)}`;
};
const spread = (i: number, n: number, w: number) => (n < 2 ? 0 : -w + (2 * w * i) / (n - 1));

export function nodeColor(c: Category, s?: Shelf | null, x?: SubShelf | null): string {
  if (!s) return c.accent;
  const [h, sat, l] = hexToHsl(c.accent);
  const si = c.shelves.findIndex((k) => k.slug === s.slug);
  let hue = h + spread(si, c.shelves.length, 26);
  let light = l + (si % 2 ? -4 : 3);
  if (x) {
    const xi = s.sub_shelves.findIndex((k) => k.slug === x.slug);
    hue += spread(xi, s.sub_shelves.length, 9);
    light += xi % 2 ? -3 : 2;
  }
  return hslToHex((hue + 360) % 360, Math.min(100, sat), Math.max(58, Math.min(80, light)));
}
