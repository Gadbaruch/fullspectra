// "Prints": one wide drawing per shelf showing what the tools on it DO, not what they look like.
// Effects show the sound going in (dim) and coming out (accent); other shelves show the thing you
// work with (clips, tracker columns, patch cables, note lanes…). All drawn in one 240×80 frame with
// the same four inks, computed at build time, so there is nothing to download.
//   .d  dim line (the untouched signal, guides)   .p  accent line
//   .f  accent fill                               .g  accent wash
// A new shelf without a print falls back to its small icon (see ShelfPrint.astro).
import { figure } from './figure';

export const PW = 240, PH = 80;
const M = PH / 2;
const r1 = (n: number) => Math.round(n * 10) / 10;
/** Small seeded random, so prints are identical on every build. */
const rand = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const TAU = Math.PI * 2;

const path = (d: string, c = 'p', extra = '') => `<path class="${c}" d="${d}"${extra ? ' ' + extra : ''}/>`;
const line = (f: (x: number) => number, x0 = 6, x1 = 234, step = 1.5) => {
  let d = '';
  for (let x = x0; x <= x1 + 0.01; x += step) d += `${d ? 'L' : 'M'}${r1(x)} ${r1(f(x))}`;
  return d;
};
/** Vertical strokes mirrored around a centre line: the way every audio editor draws a waveform. */
const bars = (xs: number[], h: (x: number, i: number) => number, mid = M) => xs.map((x, i) => { const v = Math.max(0.6, h(x, i)); return `M${r1(x)} ${r1(mid - v)}V${r1(mid + v)}`; }).join('');
const range = (a: number, b: number, s: number) => { const o: number[] = []; for (let x = a; x <= b; x += s) o.push(x); return o; };
const rect = (x: number, y: number, w: number, h: number, c = 'f', extra = '') => `<rect class="${c}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${extra ? ' ' + extra : ''}/>`;
const dot = (x: number, y: number, r: number, c = 'f', extra = '') => `<circle class="${c}" cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${extra ? ' ' + extra : ''}/>`;
const text = (x: number, y: number, s: string, c = 'f', size = 11) => `<text class="${c} t" x="${x}" y="${y}" font-size="${size}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
/** A believable recording: loud and quiet passages with jitter. */
const wave = (seed: number, amp = 30) => { const q = rand(seed); return (x: number) => amp * (0.25 + 0.75 * Math.abs(Math.sin(x / 23 + seed) * Math.cos(x / 61))) * (0.45 + 0.55 * q()); };

// Shared pieces
const keys = (() => {
  let s = rect(6, 10, 228, 60, 'd');
  for (let i = 1; i < 14; i++) s += path(`M${r1(6 + (i * 228) / 14)} 10V70`, 'd');
  s += rect(6 + (4 * 228) / 14, 10, 228 / 14, 60);
  for (const i of [1, 2, 4, 5, 6, 8, 9, 11, 12, 13]) s += rect(6 + (i * 228) / 14 - 5, 10, 10, 37, 'm');
  return s;
})();
const cables = (() => {
  let s = '';
  for (let i = 0; i < 8; i++) for (const y of [14, 66]) s += dot(20 + i * 28.5, y, 4.6, 'd');
  const c: [number, number, number, number][] = [[0, 14, 3, 66], [2, 14, 1, 66], [4, 14, 7, 14], [6, 66, 5, 66]];
  for (const [a, ya, b, yb] of c) {
    const x = 20 + a * 28.5, X = 20 + b * 28.5, sag = ya === yb && ya === 66 ? -34 : 30;
    s += path(`M${x} ${ya}C${x} ${ya + sag} ${X} ${ya === yb ? yb + sag : yb - 30} ${X} ${yb}`) + dot(x, ya, 2.6) + dot(X, yb, 2.6);
  }
  return s;
})();
const kit = [
  dot(120, 46, 25, 'd'), dot(120, 46, 19, 'g'), dot(120, 46, 19, 'p'), // kick
  dot(78, 52, 15, 'p'), dot(78, 52, 10, 'd'), dot(164, 52, 17, 'p'), dot(164, 52, 12, 'd'), // snare, floor tom
  dot(98, 18, 11, 'p'), dot(142, 18, 11, 'p'), // toms
  dot(44, 30, 19, 'd'), dot(44, 30, 2.4), dot(44, 30, 11, 'd'), dot(200, 28, 21, 'd'), dot(200, 28, 2.4), dot(200, 28, 13, 'd'), // cymbals
].join('');

const P: Record<string, () => string> = {
  /* ---------- Workstations ---------- */
  'full-daws': () => {
    let s = '';
    for (let i = 1; i < 4; i++) s += path(`M6 ${6 + i * 17}H234`, 'd');
    const clips: [number, number, number, string][] = [[0, 6, 54, 'f'], [0, 64, 112, 'f'], [1, 34, 84, 'g'], [1, 122, 58, 'g'], [2, 6, 112, 'f'], [2, 150, 84, 'f'], [3, 92, 88, 'g'], [3, 184, 50, 'g']];
    for (const [t, x, w, c] of clips) s += rect(x, 8 + t * 17, w, 13, c);
    return s + path('M138 4V76', 'h');
  },
  'new-experimental': () => {
    // Clips that refuse the timeline: joined by paths instead of lined up on tracks.
    const n: [number, number, number][] = [[10, 12, 38], [72, 48, 30], [96, 10, 46], [146, 34, 34], [186, 8, 44], [196, 58, 38]];
    const at = (i: number): [number, number] => [n[i][0] + n[i][2] / 2, n[i][1] + 6];
    const link = (a: number, b: number) => { const [x, y] = at(a), [X, Y] = at(b); return path(`M${x} ${y}C${(x + X) / 2} ${y} ${(x + X) / 2} ${Y} ${X} ${Y}`, 'p'); };
    return [link(0, 1), link(0, 2), link(1, 3), link(2, 3), link(2, 4), link(3, 5), link(4, 5)].join('') + n.map(([x, y, w], i) => rect(x, y, w, 13, 'k') + rect(x, y, w, 13, i % 2 ? 'f' : 'g')).join('');
  },
  'trackers': () => {
    const rows = [['C-4 01', '... ..', 'E-5 07'], ['... ..', 'G-3 02', '... ..'], ['D#4 01', '... ..', 'F-5 07'], ['... ..', 'A-3 02', 'OFF ..'], ['F-4 01', '... ..', '... ..']];
    return rect(6, 32, 228, 16, 'g') + rows.map((r, i) => text(8, 12 + i * 16, String(i * 4).padStart(2, '0'), 'm', 10.5) + r.map((c, j) => text(38 + j * 70, 12 + i * 16, c, c.startsWith('.') ? 'm' : 'f', 10.5)).join('')).join('');
  },
  'browser-daws': () => {
    let s = rect(30, 5, 180, 70, 'd') + path('M30 20H210', 'd') + [38, 45, 52].map((x) => dot(x, 12.5, 2, 'm')).join('') + rect(66, 9, 108, 7, 'g');
    for (const [x, y, w, c] of [[38, 27, 52, 'f'], [94, 27, 72, 'f'], [58, 43, 60, 'g'], [126, 43, 76, 'g'], [38, 59, 100, 'f']] as [number, number, number, string][]) s += rect(x, y, w, 10, c);
    return s + path('M150 22V74', 'h');
  },
  'plugin-hosts': () => {
    let s = path('M6 40H234', 'd');
    const b = (x: number, c: string) => rect(x, 18, 44, 44, 'k') + rect(x, 18, 44, 44, c);
    s += b(18, 'p') + dot(33, 40, 7, 'p') + dot(48, 40, 3) + b(72, 'p') + path('M78 50C86 50 88 28 94 28S102 50 110 50', 'p') + b(126, 'p') + path(bars([134, 140, 146, 152, 158, 164], (_, i) => [6, 13, 9, 15, 7, 4][i]), 'p');
    return s + rect(180, 18, 44, 44, 'k') + rect(180, 18, 44, 44, 'd', 'stroke-dasharray="3 3"') + path('M202 33V47M195 40H209', 'd');
  },
  'grooveboxes': () => {
    const on = new Set([0, 4, 6, 10, 11, 14]);
    let s = '';
    for (let i = 0; i < 16; i++) { const x = 8 + (i % 8) * 28.4, y = 7 + Math.floor(i / 8) * 35; s += rect(x, y, 25, 31, on.has(i) ? 'f' : 'd'); }
    return s;
  },
  'live-looping': () => {
    const loop = (x: number, r: number, from: number, len: number) => {
      const a = (t: number) => `${r1(x + r * Math.cos(t * TAU - Math.PI / 2))} ${r1(M + r * Math.sin(t * TAU - Math.PI / 2))}`;
      return dot(x, M, r, 'd') + path(`M${a(from)}A${r} ${r} 0 ${len > 0.5 ? 1 : 0} 1 ${a(from + len)}`, 'p b') + (([X, Y]) => dot(+X, +Y, 4.5))(a(from + len).split(' '));
    };
    return loop(44, 30, 0, 0.72) + loop(120, 30, 0, 0.34) + loop(196, 30, 0, 0.9) + dot(44, M, 14, 'g') + dot(120, M, 8, 'g') + dot(196, M, 20, 'g');
  },
  'modular-patching': () => cables,

  /* ---------- Instruments ---------- */
  'synths': () => path('M6 40H234', 'd') + path(line((x) => M - 28 * Math.sin(((x - 6) / 38) * TAU), 6, 82) + 'L82 40L101 12V68L120 40L139 12V68L158 40V12H177V68H196V12H215V68H234V40', 'p'),
  'real-instruments': () => keys,
  'sample-based': () => {
    const w = wave(7), xs = range(8, 232, 4), h = xs.map(w), at = (x: number) => h[xs.indexOf(x)];
    return rect(74, 4, 84, 72, 'g') + path(bars(xs.filter((x) => x < 74 || x > 158), at), 'd') + path(bars(xs.filter((x) => x >= 74 && x <= 158), at), 'p') + path('M74 4V76M158 4V76', 'h');
  },
  'drums-percussion': () => kit,
  'hybrid': () => { const w = wave(5, 32); return path(bars(range(8, 118, 4), (x) => w(x) * (1 - (x - 8) / 190)), 'd') + path(line((x) => M - 24 * Math.min(1, (x - 60) / 70) * Math.sin((x - 60) / 8.6), 60, 234), 'p'); },
  'experimental': () => { const [a, b, c] = figure(2, 3, 5, 1.1, 0.42, 420, 46); return `<g transform="translate(120 40) scale(1.6 .54)">${path(a, 'd')}${path(b, 'p', 'opacity=".6"')}${path(c, 'p')}</g>`; },

  /* ---------- Effects: sound in (dim), sound out (accent) ---------- */
  'reverb': () => {
    const q = rand(11);
    return path('M6 40H234', 'd') + path('M16 6V74', 'p b') + range(24, 232, 4).map((x) => path(bars([x], () => 33 * Math.exp(-(x - 16) / 72) * (0.6 + 0.4 * q())), 'p', `opacity="${r1(Math.max(0.3, 1 - (x - 16) / 240))}"`)).join('');
  },
  'delay': () => [0, 1, 2, 3, 4].map((i) => path(bars([0, 4, 8, 12, 16].map((o) => 14 + i * 48 + o), (_, j) => [33, 22, 27, 13, 7][j] * Math.pow(0.66, i)), i ? 'p' : 'p b', `opacity="${[1, 0.85, 0.65, 0.5, 0.35][i]}"`)).join('') + path('M6 40H234', 'd'),
  'saturation-distortion': () => {
    const s = (x: number) => Math.sin(((x - 6) / 76) * TAU);
    return path('M6 18H234M6 62H234', 'd', 'stroke-dasharray="2 4"') + path(line((x) => M - 36 * s(x)), 'd') + path(line((x) => M - Math.max(-22, Math.min(22, 60 * s(x)))), 'p b');
  },
  'amp-sims': () => {
    let s = rect(48, 4, 144, 72, 'd') + path('M48 24H192', 'd') + rect(48, 4, 144, 20, 'g');
    for (let i = 0; i < 6; i++) s += dot(64 + i * 16, 14, 4.4, 'p') + path(`M${64 + i * 16} 14l${[2.6, -2.6, 0, 3, -3, 2][i]} -3`, 'p');
    s += dot(176, 14, 3);
    for (const x of [86, 154]) s += dot(x, 50, 21, 'p') + dot(x, 50, 14, 'd') + dot(x, 50, 6);
    return s;
  },
  'dynamics': () => {
    const q = rand(23), xs = range(8, 232, 5), h = xs.map((x) => 9 + 29 * Math.pow(Math.abs(Math.sin(x / 17)), 3) * (0.7 + 0.3 * q()));
    return path(bars(xs, (_, i) => h[i]), 'd') + path(bars(xs, (_, i) => Math.min(20, h[i])), 'p') + path('M4 20H236M4 60H236', 'h');
  },
  'eq-filter': () => {
    const g = (x: number, c: number, w: number, a: number) => a * Math.exp(-((x - c) ** 2) / (2 * w * w));
    const f = (x: number) => 42 - g(x, 62, 15, 26) + g(x, 122, 11, 22) - g(x, 184, 22, 18) + (x < 26 ? (26 - x) * 1.5 : 0);
    const d = line(f);
    return path('M6 42H234', 'd') + path('M44 6V74M82 6V74M120 6V74M158 6V74M196 6V74', 'd', 'opacity=".5"') + path(`${d}L234 42H6Z`, 'g') + path(d, 'p b') + [62, 122, 184].map((x) => dot(x, f(x), 4.5)).join('');
  },
  'channel-strips': () => {
    const x = [10, 68, 126, 184];
    return path('M4 40H236', 'd') + x.map((v) => rect(v, 8, 46, 64, 'k') + rect(v, 8, 46, 64, 'd')).join('')
      + dot(33, 40, 14, 'p') + path('M33 40L42 30', 'p b') // preamp
      + path('M74 46C84 46 84 26 92 26S100 54 108 50', 'p b') // EQ
      + path('M132 58L148 40L166 32', 'p b') + dot(148, 40, 3.2) // compressor knee
      + path('M207 16V64', 'd') + rect(198, 28, 18, 9); // fader
  },
  'modulation': () => [0, 1, 2, 3].map((i) => path(line((x) => M - (28 - i * 3) * Math.sin(((x - 6) / 76) * TAU - i * 0.55 * (0.35 + x / 160))), i ? 'p' : 'p b', `opacity="${[1, 0.65, 0.42, 0.25][i]}"`)).join(''),
  'stereo-imaging': () => [0, 1, 2, 3, 4].map((i) => { const r = 16 + i * 22, h = 10 + i * 6.5, o = `opacity="${[1, 0.85, 0.65, 0.48, 0.32][i]}"`; return path(`M${120 - r} ${M - h}Q${120 - r - 12} ${M} ${120 - r} ${M + h}M${120 + r} ${M - h}Q${120 + r + 12} ${M} ${120 + r} ${M + h}`, 'p b', o); }).join('') + dot(120, 40, 5) + path('M120 6V24M120 56V74', 'd'),
  'pitch-vocal': () => {
    const n: [number, number, number][] = [[8, 40, 52], [50, 46, 36], [102, 38, 20], [146, 34, 28], [186, 46, 44]];
    const drift = (x: number, y: number, i: number) => y + 6 + 5 * Math.sin(x / 5.2 + i) + 3 * Math.sin(x / 2.6);
    return [14, 30, 46, 62].map((y) => path(`M6 ${y - 2}H234`, 'd', 'opacity=".5"')).join('') + n.map(([x, w, y], i) => rect(x, y, w, 10, 'g') + path(`M${x} ${y + 5}H${x + w}`, 'p b') + path(line((v) => drift(v, y, i), x, x + w), 'd')).join('');
  },
  'spectral-granular': () => {
    const q = rand(31); let s = '';
    for (let x = 12; x < 234; x += 12) for (let y = 8; y < 78; y += 10.6) { const v = Math.exp(-(((y - (40 + 22 * Math.sin(x / 34))) / 17) ** 2)) * (0.55 + 0.45 * q()); s += v > 0.14 ? dot(x, y, 0.8 + v * 4.1, 'f', v < 0.45 ? 'opacity=".5"' : '') : dot(x, y, 0.8, 'm'); }
    return s;
  },
  'multi-fx': () => {
    // One signal, changed by each box it passes through: clean, then clipped, then pulsing.
    const t = (x: number) => Math.sin(((x - 6) / 12.66) * TAU), clip = (v: number) => Math.max(-1, Math.min(1, v));
    return path('M82 6V26M82 54V74M158 6V26M158 54V74', 'd') + path(line((x) => M - 25 * t(x), 6, 82, 0.6), 'd') + path(line((x) => M - 25 * clip(2.6 * t(x)), 82, 158, 0.6), 'p') + path(line((x) => M - 30 * clip(2.6 * t(x)) * Math.abs(Math.sin(((x - 158) / 25.3) * Math.PI)), 158, 234, 0.6), 'p b') + dot(82, 40, 4.5) + dot(158, 40, 4.5);
  },
  'lo-fi-degrade': () => {
    const s = (x: number) => 30 * Math.sin(((x - 6) / 114) * TAU); let d = 'M6 40';
    for (let x = 6; x < 234; x += 9.5) { const y = r1(M - Math.round(s(x + 4.75) / 10) * 10); d += `V${y}H${r1(x + 9.5)}`; }
    return path(line((x) => M - s(x)), 'd') + path(d, 'p b');
  },

  /* ---------- Utilities ---------- */
  'metering-analysis': () => {
    const q = rand(17); let s = '';
    for (let i = 0; i < 19; i++) { const h = 8 + 56 * Math.exp(-(((i - 5) / 7.5) ** 2)) * (0.7 + 0.3 * q()) + 5 * q(), x = 8 + i * 12; s += rect(x, 76 - h, 8, h, 'f', `opacity="${r1(0.55 + h / 140)}"`) + rect(x, 70 - h, 8, 1.6); }
    return s;
  },
  'routing': () => {
    const y = [12, 40, 68], c = (a: number, b: number, k = 'p') => path(`M34 ${y[a]}C120 ${y[a]} 120 ${y[b]} 206 ${y[b]}`, k);
    return c(0, 1, 'p b') + c(1, 2, 'p b') + c(2, 0, 'p b') + c(0, 0, 'd') + y.map((v) => rect(10, v - 7, 24, 14, 'p') + rect(206, v - 7, 24, 14, 'f')).join('');
  },
  'sample-management': () => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const x = 8 + (i % 4) * 57, y = 6 + Math.floor(i / 4) * 24, on = i === 5, w = wave(i + 3, 8);
      s += rect(x, y, 52, 20, on ? 'g' : 'd') + path(bars(range(x + 6, x + 47, 4), (v, j) => w(v) * (i % 3 === 0 ? Math.exp(-j / 4) * 1.5 : 1), y + 10), on ? 'p' : 'd');
    }
    return s;
  },
  'plugin-managers': () => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const x = 12 + (i % 6) * 37, y = 8 + Math.floor(i / 6) * 34, done = i < 7;
      s += rect(x, y, 30, 28, done ? 'g' : 'd') + (done ? path(`M${x + 9} ${y + 14}l4.5 5l8 -10`, 'p b') : i === 7 ? path(`M${x + 15} ${y + 6}v12m-5 -5l5 5l5 -5M${x + 8} ${y + 22}h14`, 'p b') : '');
    }
    return s;
  },
  'stem-separation': () => {
    const w = wave(9, 30);
    const lane = (y: number, f: (x: number, i: number) => number, k: string) => path(bars(range(118, 234, 4), f, y), k) + path(`M74 40C96 40 92 ${y} 112 ${y}`, 'd');
    const q = rand(5);
    return path(bars(range(8, 72, 4), w), 'd') + lane(11, (x) => 8 * Math.abs(Math.sin(x / 13)) * (0.6 + 0.4 * q()), 'p') + lane(31, (_, i) => (i % 5 === 0 ? 9 : i % 5 === 1 ? 4 : 1), 'p') + lane(50, (x) => 4 + 3 * Math.sin(x / 20), 'p') + lane(69, (x) => 7 * Math.abs(Math.cos(x / 29)), 'p');
  },
  'audio-editors': () => {
    const w = wave(13, 33), xs = range(8, 232, 4), h = xs.map(w);
    return path(bars(xs.filter((x) => x < 96), (x) => h[xs.indexOf(x)]), 'p') + path(bars(xs.filter((x) => x > 150), (x) => h[xs.indexOf(x)]), 'p') + rect(98, 5, 50, 70, 'd', 'stroke-dasharray="3 3"') + path(bars(xs.filter((x) => x >= 102 && x <= 146), (x) => h[xs.indexOf(x)]), 'd', 'opacity=".7"') + rect(95, 2, 6, 6) + rect(145, 2, 6, 6) + rect(95, 72, 6, 6) + rect(145, 72, 6, 6);
  },
  'mastering-assistants': () => {
    const w = wave(4, 17), q = rand(8);
    return rect(128, 12, 106, 56, 'g') + path(bars(range(8, 108, 4), w), 'd') + path(bars(range(132, 232, 4), () => 21 + 6 * q()), 'p') + path('M112 40H122M118 35.5L122.5 40L118 44.5', 'p b');
  },
  'midi-tools': () => {
    let s = '';
    for (let i = 0; i < 5; i++) s += path(`M6 ${8 + i * 16}H234`, 'd', 'opacity=".5"');
    const n: [number, number, number][] = [[6, 3, 24], [34, 2, 24], [62, 1, 24], [90, 0, 24], [118, 1, 24], [146, 2, 24], [174, 0, 56], [174, 2, 56], [174, 3, 56]];
    return s + n.map(([x, r, w], i) => rect(x, 10.5 + r * 16, w, 11, i > 5 ? 'f' : 'g')).join('');
  },

  /* ---------- Toys ---------- */
  'musical-toys': () => {
    // A ball bouncing to rest, striking a note each time it lands.
    const s: string[] = [path('M6 72H234', 'd')];
    let x = 14; const w = [62, 52, 42, 32, 22], h = [58, 44, 31, 20, 11];
    w.forEach((v, i) => { s.push(path(`M${x} 70Q${x + v / 2} ${70 - h[i] * 2} ${x + v} 70`, 'p', 'stroke-dasharray="1 5"')); s.push(dot(x + v / 2, 70 - h[i], 7 - i * 0.7)); s.push(rect(x + v - 5, 71, 10, 4)); x += v; });
    return s.join('');
  },
  'music-games': () => {
    // A note highway running towards you.
    const lane = (i: number, t: number): [number, number] => [120 + (i - 2) * (12 + t * 40), 8 + t * 64];
    let s = '';
    for (let i = 0; i < 5; i++) { const [a, b] = lane(i, 0), [c, d] = lane(i, 1); s += path(`M${a} ${b}L${c} ${d}`, 'd'); }
    s += path(`M${lane(0, 0.88).join(' ')}H${lane(4, 0.88)[0]}`, 'p b');
    for (const [i, t, k] of [[0.5, 0.18, 'g'], [2.5, 0.3, 'f'], [1.5, 0.47, 'f'], [3.5, 0.6, 'g'], [0.5, 0.74, 'f'], [2.5, 0.88, 'f']] as [number, number, string][]) { const [x, y] = lane(i, t), r = 3.5 + t * 11; s += `<ellipse class="${k}" cx="${r1(x)}" cy="${r1(y)}" rx="${r1(r)}" ry="${r1(r * 0.42)}"/>`; }
    return s;
  },
  'vr-xr-worlds': () => path('M78 14H162Q176 14 176 28V52Q176 66 162 66H142Q136 66 132 59Q128 52 120 52T108 59Q104 66 98 66H78Q64 66 64 52V28Q64 14 78 14Z', 'k') + path('M78 14H162Q176 14 176 28V52Q176 66 162 66H142Q136 66 132 59Q128 52 120 52T108 59Q104 66 98 66H78Q64 66 64 52V28Q64 14 78 14Z', 'p b') + dot(92, 38, 14, 'g') + dot(148, 38, 14, 'g') + dot(92, 38, 5) + dot(148, 38, 5) + path('M64 34H20Q10 34 10 40T20 46H64M176 34H220Q230 34 230 40T220 46H176', 'd'),
  'generative-pieces': () => {
    const q = rand(41), s: string[] = [];
    const grow = (x: number, y: number, a: number, l: number, n: number) => {
      const X = x + Math.cos(a) * l, Y = Math.max(5, Math.min(75, y + Math.sin(a) * l * 0.62));
      s.push(path(`M${r1(x)} ${r1(y)}L${r1(X)} ${r1(Y)}`, n > 3 ? 'p b' : 'p', `opacity="${r1(0.35 + n * 0.13)}"`));
      if (n === 0) { s.push(dot(X, Y, 1.6 + q() * 2)); return; }
      grow(X, Y, a - 0.25 - q() * 0.35, l * 0.88, n - 1); grow(X, Y, a + 0.2 + q() * 0.4, l * 0.88, n - 1);
    };
    grow(8, 40, 0, 52, 4);
    return s.join('');
  },

  /* ---------- Code ---------- */
  'live-coding': () => text(6, 17, 'd1 $ sound "bd*2 sn"', 'f', 12) + text(6, 35, '   # speed "1 <2 3>"', 'm', 12) + rect(161, 25, 7, 13) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(6 + i * 28.8, 50, 24, 24, [0, 2, 4].includes(i % 5) ? 'f' : 'd')).join(''),
  'audio-languages': () => text(6, 44, 'sin(440*t)', 'f', 13) + path('M96 40H112M108 36L112 40L108 44', 'd') + path(line((x) => M - 26 * Math.sin(((x - 122) / 37.3) * TAU), 122, 234), 'p b'),
  'plugin-app-frameworks': () => rect(52, 8, 136, 64, 'd', 'stroke-dasharray="3 3"') + dot(84, 40, 15, 'p') + path('M84 40L94 30', 'p b') + dot(128, 40, 15, 'p') + path('M128 40V26', 'p b') + path('M166 22V58', 'd') + rect(158, 30, 16, 8) + [[52, 8], [188, 8], [52, 72], [188, 72]].map(([x, y]) => rect(x - 3, y - 3, 6, 6)).join('') + path('M36 8V72M32 8H40M32 72H40M204 40H232M218 26V54', 'd'),
  'web-audio-libraries': () => path('M46 12L14 40L46 68M194 12L226 40L194 68', 'p b') + path(line((x) => M - 22 * Math.sin(((x - 64) / 56) * TAU) * Math.sin(((x - 64) / 112) * Math.PI), 64, 176), 'p') + path('M64 40H176', 'd'),
  'audio-analysis-libraries': () => {
    const q = rand(19), on = [22, 78, 120, 176];
    return path(bars(range(8, 232, 4), (x) => { const o = on.filter((v) => v <= x).pop(); return o ? 24 * Math.exp(-(x - o) / 26) * (0.65 + 0.35 * q()) + 1 : 1; }, 48), 'd') + on.map((x, i) => path(`M${x} 18V76`, 'p b') + text(x + 5, 16, ['C', 'E', 'G', 'A'][i], 'f', 13)).join('');
  },
  'ai-music-models': () => {
    // Noise on the left becoming a clean signal on the right.
    const q = rand(29); let s = '';
    for (let i = 0; i < 190; i++) { const t = Math.pow(i / 190, 0.85), x = 8 + t * 190, n = Math.pow(1 - t, 1.3), y = M - 22 * Math.sin(x / 13.5) * (1 - n * 0.8) + (q() - 0.5) * 68 * n; s += dot(x, y, 1.3, t < 0.3 ? 'm' : 'f'); }
    return s + path(line((x) => M - 22 * Math.sin(x / 13.5), 168, 234), 'p b');
  },

  /* ---------- Sub-shelves ---------- */
  'wavetable': () => [5, 4, 3, 2, 1, 0].map((i) => { const m = i / 5, f = (x: number) => { const t = (x - 30 - i * 6) / 150; const a = Math.sin(t * TAU * 2), b = 2 * ((t * 2) % 1) - 1; return 64 - i * 8.6 - 13 * (a * (1 - m) + b * m); }; return path(line(f, 30 + i * 6, 180 + i * 6), i ? 'p' : 'p b', `opacity="${r1(1 - i * 0.14)}"`); }).join(''),
  'analog-style': () => path('M6 40H234', 'd') + path([0, 1, 2, 3].map((i) => `${i ? 'L' : 'M'}${6 + i * 57} 66C${14 + i * 57} 14 ${26 + i * 57} 10 ${34 + i * 57} 16S${58 + i * 57} 46 ${61 + i * 57} 66`).join(''), 'p b') + path([0, 1, 2, 3].map((i) => `M${6 + i * 57} 68V10L${63 + i * 57} 68`).join(''), 'd'),
  'fm-additive': () => path(line((x) => M - 30 * Math.sin((x - 6) / 5.2 + 4.4 * Math.sin((x - 6) / 18.2)), 6, 234, 0.8), 'p') + path(line((x) => M - 30 * Math.cos((x - 6) / 18.2)), 'd'),
  'physical-modelling': () => [1, 0.6, 0.2, -0.2, -0.6, -1].map((k) => path(line((x) => M - 30 * k * Math.sin(((x - 16) / 208) * Math.PI * 2), 16, 224, 3), Math.abs(k) === 1 ? 'p b' : 'p', Math.abs(k) === 1 ? '' : 'opacity=".4"')).join('') + rect(11, 24, 5, 32) + rect(224, 24, 5, 32),
  'modular-synths': () => cables,
  'keys': () => keys,
  'strings': () => [0, 1, 2, 3].map((i) => path(`M6 ${16 + i * 16}H234`, i === 1 ? 'p b' : 'd')).join('') + path('M60 78L176 2', 'p b') + path('M66 80L182 4', 'd') + rect(52, 72, 12, 8),
  'winds': () => rect(8, 28, 224, 20, 'p') + path('M30 28V48M196 28V48', 'p') + dot(52, 38, 4.5, 'p') + [84, 102, 120, 142, 160, 178].map((x, i) => dot(x, 38, 5.5, i < 4 ? 'f' : 'p')).join('') + path('M34 14Q44 22 52 24M52 10V22M70 14Q62 22 54 24', 'd'),
  'percussion': () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => rect(10 + i * 22.4, 6 + i * 2.2, 18, 68 - i * 4.4, i === 3 ? 'f' : i === 6 ? 'g' : 'd')).join('') + path('M4 24L236 30M4 58L236 52', 'd', 'opacity=".6"'),
  'voices': () => {
    const g = (x: number, c: number, w: number, a: number) => a * Math.exp(-((x - c) ** 2) / (2 * w * w));
    const f = (x: number) => 72 - g(x, 48, 13, 60) - g(x, 104, 15, 42) - g(x, 168, 17, 28);
    const d = line(f);
    return path(range(12, 232, 8).map((x) => `M${x} 72V${r1(Math.min(71, f(x) + 2))}`).join(''), 'd') + path(`${d}L234 74H6Z`, 'g') + path(d, 'p b');
  },
  'samplers': () => { const w = wave(21, 15); return path(bars(range(8, 232, 4), w, 20), 'd') + rect(64, 3, 58, 34, 'g') + path('M64 3V37M122 3V37', 'h') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rect(8 + i * 28.4, 46, 25, 28, i === 2 || i === 5 ? 'f' : 'd')).join(''); },
  'granular': () => { const q = rand(37); let s = ''; for (let i = 0; i < 26; i++) { const x = 8 + i * 8.8, k = Math.min(1, i / 16), y = M + (q() - 0.5) * 46 * k, h = (8 + 22 * Math.abs(Math.sin(i / 3.1))) * (1 - k * 0.6); s += rect(x, y - h / 2, 4.4, h, i % 4 === 3 ? 'g' : 'f'); } return s; },
  'drum-kits': () => kit,
  'drum-samplers': () => { const q = rand(43); return [0, 1, 2, 3].map((i) => rect(8 + i * 57, 8, 52, 64, i === 1 ? 'g' : 'd') + path(bars(range(15 + i * 57, 55 + i * 57, 4), (_, j) => 25 * Math.exp(-j / [5, 2.4, 1.2, 8][i]) * (0.7 + 0.3 * q())), i === 1 ? 'p b' : 'p')).join(''); },
  'drum-synths': () => path('M6 40H234', 'd') + path(line((x) => { const t = (x - 6) / 228; return M - 34 * Math.exp(-t * 2.6) * Math.sin(44 * (1 - Math.exp(-t * 2.4)) ); }, 6, 234, 0.8), 'p b'),
};

/** SVG body for a shelf or sub-shelf, or undefined when it has no print yet. */
export const printFor = (slug: string): string | undefined => P[slug]?.();
