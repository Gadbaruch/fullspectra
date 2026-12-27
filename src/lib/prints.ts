// "Prints": one wide drawing per shelf showing what the tools on it DO, not what they look like.
// Effects show the sound going in (dim) and coming out (accent); other shelves show the thing you
// work with (clips, tracker columns, patch cables, note lanes…). All drawn in one 240×80 frame with
// the same four inks, computed at build time, so there is nothing to download.
//   .d  dim line (the untouched signal, guides)   .p  accent line
//   .f  accent fill                               .g  accent wash
// Each drawing also has its own short motion for hover: pieces are wrapped with mv(), the moves are the
// .a-* classes in src/styles/prints.css. Every move starts and ends on the resting drawing, so nothing
// disappears or redraws. `t` = when a piece starts (s), `s` = how long it takes (s).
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
type V = Record<string, string | number>;
/** Wrap a piece so it moves on hover. Vars: s (length), x/y (px), r (deg), k (scale), o (origin, in drawing units). */
const mv = (name: string, t: number, svg: string, v: V = {}) => `<g class="a-${name}" style="--t:${Math.round(t * 100) / 100}s${Object.entries(v).map(([k, x]) => `;--${k}:${typeof x !== 'number' ? x : k === 's' ? `${x}s` : 'xy'.includes(k) ? `${r1(x)}px` : k === 'r' ? `${x}deg` : x}`).join('')}">${svg}</g>`;
/** A pulse of light travelling along a path. Invisible at rest. */
const run = (d: string, t = 0, s = 1) => `<path class="a-run" pathLength="100" d="${d}" style="--t:${t}s;--s:${s}s"/>`;
/** Something only seen while moving (a struck key, a playhead). Invisible at rest. */
const ghost = (name: string, t: number, svg: string, v: V = {}) => mv(name, t, svg, v).replace('class="', 'class="a-ghost ');
/** Split strokes into pieces that start one after the other, left to right. */
const each = (xs: number[], f: (x: number, i: number) => string, name: string, t0: number, dt: number, v: V = {}) => xs.map((x, i) => mv(name, t0 + i * dt, f(x, i), v)).join('');
const text = (x: number, y: number, s: string, c = 'f', size = 11) => `<text class="${c} t" x="${x}" y="${y}" font-size="${size}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
/** A believable recording: loud and quiet passages with jitter. */
const wave = (seed: number, amp = 30) => { const q = rand(seed); return (x: number) => amp * (0.25 + 0.75 * Math.abs(Math.sin(x / 23 + seed) * Math.cos(x / 61))) * (0.45 + 0.55 * q()); };

// Shared pieces
/** The keyboard, striking white keys by index. */
const keys = (hits: [number, number][]) => {
  let s = rect(6, 10, 228, 60, 'd');
  for (let i = 1; i < 14; i++) s += path(`M${r1(6 + (i * 228) / 14)} 10V70`, 'd');
  s += rect(6 + (4 * 228) / 14, 10, 228 / 14, 60);
  s += hits.map(([k, t]) => ghost('hit', t, rect(6 + (k * 228) / 14, 10, 228 / 14, 60))).join('');
  for (const i of [1, 2, 4, 5, 6, 8, 9, 11, 12, 13]) s += rect(6 + (i * 228) / 14 - 5, 10, 10, 37, 'm');
  return s;
};
/** Patch cables; signal runs down each in `order`. */
const cables = (order: number[]) => {
  let s = '';
  for (let i = 0; i < 8; i++) for (const y of [14, 66]) s += dot(20 + i * 28.5, y, 4.6, 'd');
  const c: [number, number, number, number][] = [[0, 14, 3, 66], [2, 14, 1, 66], [4, 14, 7, 14], [6, 66, 5, 66]];
  c.forEach(([a, ya, b, yb], i) => {
    const x = 20 + a * 28.5, X = 20 + b * 28.5, sag = ya === yb && ya === 66 ? -34 : 30;
    const d = `M${x} ${ya}C${x} ${ya + sag} ${X} ${ya === yb ? yb + sag : yb - 30} ${X} ${yb}`, t = order[i] * 0.3;
    s += path(d) + run(d, t, 0.7) + mv('pop', t, dot(x, ya, 2.6), { k: 1.7 }) + mv('pop', t + 0.5, dot(X, yb, 2.6), { k: 1.7 });
  });
  return s;
};
const kit = [
  ...[0, 0.75].map((t) => ghost('ring', t, dot(120, 46, 19, 'p'), { k: 1.5 })),
  dot(120, 46, 25, 'd'), mv('kick', 0, dot(120, 46, 19, 'g') + dot(120, 46, 19, 'p')), // kick
  mv('pop', 0.38, dot(78, 52, 15, 'p') + dot(78, 52, 10, 'd'), { k: 1.12 }), mv('pop', 1.05, dot(164, 52, 17, 'p') + dot(164, 52, 12, 'd'), { k: 1.12 }), // snare, floor tom
  mv('pop', 0.8, dot(98, 18, 11, 'p'), { k: 1.15 }), mv('pop', 0.92, dot(142, 18, 11, 'p'), { k: 1.15 }), // toms
  mv('tilt', 0.19, dot(44, 30, 19, 'd') + dot(44, 30, 2.4) + dot(44, 30, 11, 'd'), { r: 14 }), mv('tilt', 1.15, dot(200, 28, 21, 'd') + dot(200, 28, 2.4) + dot(200, 28, 13, 'd'), { r: -16 }), // cymbals
].join('');

const P: Record<string, () => string> = {
  /* ---------- Workstations ---------- */
  'full-daws': () => {
    let s = '';
    for (let i = 1; i < 4; i++) s += path(`M6 ${6 + i * 17}H234`, 'd');
    const clips: [number, number, number, string][] = [[0, 6, 54, 'f'], [0, 64, 112, 'f'], [1, 34, 84, 'g'], [1, 122, 58, 'g'], [2, 6, 112, 'f'], [2, 150, 84, 'f'], [3, 92, 88, 'g'], [3, 184, 50, 'g']];
    for (const [t, x, w, c] of clips) s += mv('flash', 0.2 + (((x - 138 + 228) % 228) / 228) * 1.6, rect(x, 8 + t * 17, w, 13, c));
    return s + mv('lap', 0, path('M138 4V76', 'h'), { x: 96, y: -132, s: 1.9 });
  },
  'notation': () => path([0, 1, 2, 3, 4].map((i) => `M6 ${16 + i * 12}H234`).join(''), 'd') + [[30, 58], [62, 46], [94, 52], [126, 34], [158, 40], [190, 28], [218, 46]].map(([x, y], i) => mv('drop', i * 0.13, `<ellipse class="f" cx="${x}" cy="${y}" rx="7" ry="5"/>` + path(`M${x + 7} ${y}V${y - 24}`, 'p b'))).join(''),
  'new-experimental': () => {
    // Clips that refuse the timeline: joined by paths instead of lined up on tracks.
    const n: [number, number, number][] = [[10, 12, 38], [72, 48, 30], [96, 10, 46], [146, 34, 34], [186, 8, 44], [196, 58, 38]];
    const at = (i: number): [number, number] => [n[i][0] + n[i][2] / 2, n[i][1] + 6];
    const link = (a: number, b: number) => { const [x, y] = at(a), [X, Y] = at(b); const d = `M${x} ${y}C${(x + X) / 2} ${y} ${(x + X) / 2} ${Y} ${X} ${Y}`; return path(d) + run(d, a * 0.28, 0.6); };
    return [link(0, 1), link(0, 2), link(1, 3), link(2, 3), link(2, 4), link(3, 5), link(4, 5)].join('') + n.map(([x, y, w], i) => mv('shift', i * 0.22, rect(x, y, w, 13, 'k') + rect(x, y, w, 13, i % 2 ? 'f' : 'g'), { x: i % 2 ? 4 : -3, y: i % 2 ? -4 : 4, s: 0.8 })).join('');
  },
  'trackers': () => {
    const rows = [['C-4 01', '... ..', 'E-5 07'], ['... ..', 'G-3 02', '... ..'], ['D#4 01', '... ..', 'F-5 07'], ['... ..', 'A-3 02', 'OFF ..'], ['F-4 01', '... ..', '... ..']];
    return mv('rows', 0, rect(6, 32, 228, 16, 'g'), { s: 1.5 }) + rows.map((r, i) => mv('flash', [0.9, 1.15, 0, 0.3, 0.6][i], text(8, 12 + i * 16, String(i * 4).padStart(2, '0'), 'm', 10.5) + r.map((c, j) => text(38 + j * 70, 12 + i * 16, c, c.startsWith('.') ? 'm' : 'f', 10.5)).join(''), { s: 0.4 })).join('');
  },
  'browser-daws': () => {
    let s = rect(30, 5, 180, 70, 'd') + path('M30 20H210', 'd') + [38, 45, 52].map((x) => dot(x, 12.5, 2, 'm')).join('') + mv('load', 0, rect(66, 9, 108, 7, 'g'));
    for (const [x, y, w, c] of [[38, 27, 52, 'f'], [94, 27, 72, 'f'], [58, 43, 60, 'g'], [126, 43, 76, 'g'], [38, 59, 100, 'f']] as [number, number, number, string][]) s += mv('drop', 0.45 + x / 260 + y / 400, rect(x, y, w, 10, c), { y: -4 });
    return s + path('M150 22V74', 'h');
  },
  'plugin-hosts': () => {
    let s = path('M6 40H234', 'd');
    const b = (x: number, t: number, inner: string) => mv('drop', t, rect(x, 18, 44, 44, 'k') + rect(x, 18, 44, 44, 'p') + inner, { y: -5 });
    s += b(18, 0, dot(33, 40, 7, 'p') + dot(48, 40, 3)) + b(72, 0.22, path('M78 50C86 50 88 28 94 28S102 50 110 50', 'p')) + b(126, 0.44, path(bars([134, 140, 146, 152, 158, 164], (_, i) => [6, 13, 9, 15, 7, 4][i]), 'p'));
    return s + rect(180, 18, 44, 44, 'k') + rect(180, 18, 44, 44, 'd', 'stroke-dasharray="3 3"') + mv('spin', 0.7, mv('flash', 0.7, path('M202 33V47M195 40H209', 'd')), { r: 180, s: 0.8 });
  },
  'grooveboxes': () => {
    const on = new Set([0, 4, 6, 10, 11, 14]);
    let s = '';
    for (let i = 0; i < 16; i++) { const x = 8 + (i % 8) * 28.4, y = 7 + Math.floor(i / 8) * 35; s += on.has(i) ? mv('pop', i * 0.1, mv('flash', i * 0.1, rect(x, y, 25, 31)), { k: 0.86 }) : mv('flash', i * 0.1, rect(x, y, 25, 31, 'd')); }
    return s;
  },
  'live-looping': () => {
    const loop = (x: number, r: number, from: number, len: number) => {
      const a = (t: number) => `${r1(x + r * Math.cos(t * TAU - Math.PI / 2))} ${r1(M + r * Math.sin(t * TAU - Math.PI / 2))}`;
      return dot(x, M, r, 'd') + mv('spin', 0, path(`M${a(from)}A${r} ${r} 0 ${len > 0.5 ? 1 : 0} 1 ${a(from + len)}`, 'p b') + (([X, Y]) => dot(+X, +Y, 4.5))(a(from + len).split(' ')), { r: 360, o: `${x}px ${M}px`, s: { 44: 1.4, 120: 1.1, 196: 1.9 }[x]! });
    };
    return loop(44, 30, 0, 0.72) + loop(120, 30, 0, 0.34) + loop(196, 30, 0, 0.9) + mv('pop', 1.1, dot(44, M, 14, 'g'), { k: 1.25 }) + mv('pop', 0.85, dot(120, M, 8, 'g'), { k: 1.4 }) + mv('pop', 1.5, dot(196, M, 20, 'g'), { k: 1.15 });
  },
  'modular-patching': () => cables([0, 2, 1, 3]),

  /* ---------- Instruments ---------- */
  'synths': () => path('M6 40H234', 'd') + [line((x) => M - 28 * Math.sin(((x - 6) / 38) * TAU), 6, 82), 'M82 40L101 12V68L120 40L139 12V68L158 40', 'M158 40V12H177V68H196V12H215V68H234V40'].map((d, i) => mv('note', i * 0.4, path(d), { s: 1, o: '120px 40px' })).join(''), // three notes, one per wave
  'real-instruments': () => keys([[0, 0], [2, 0.04], [4, 0.08], [7, 0.12], [1, 0.7], [3, 0.74], [5, 0.78], [8, 0.82]]), // two chords
  'sample-based': () => {
    const w = wave(7), xs = range(8, 232, 4), h = xs.map(w), at = (x: number) => h[xs.indexOf(x)];
    return rect(74, 4, 84, 72, 'g') + path(bars(xs.filter((x) => x < 74 || x > 158), at), 'd') + each(xs.filter((x) => x >= 74 && x <= 158), (x) => path(bars([x], at), 'p'), 'flash', 0.05, 0.055, { s: 0.35 }) + path('M74 4V76M158 4V76', 'h') + ghost('sweep', 0, path('M74 6V74', 'h'), { x: 84, s: 1.3 });
  },
  'drums-percussion': () => kit,
  'hybrid': () => { const w = wave(5, 32); return mv('beat', 0, path(bars(range(8, 118, 4), (x) => w(x) * (1 - (x - 8) / 190)), 'd'), { k: 0.7 }) + mv('note', 0.35, path(line((x) => M - 24 * Math.min(1, (x - 60) / 70) * Math.sin((x - 60) / 8.6), 60, 234), 'p'), { s: 1.2 }); },
  'experimental': () => { const [a, b, c] = figure(2, 3, 5, 1.1, 0.42, 420, 46); return `<g transform="translate(120 40) scale(1.6 .54)">${[path(a, 'd'), path(b, 'p', 'opacity=".6"'), path(c, 'p')].map((p, i) => mv('turn', i * 0.1, p, { r: [-14, 12, 26][i], o: '0px 0px', s: 1.7 })).join('')}</g>`; },

  /* ---------- Effects: sound in (dim), sound out (accent) ---------- */
  'reverb': () => {
    const q = rand(11);
    return path('M6 40H234', 'd') + mv('beat', 0, path('M16 6V74', 'p b'), { k: 0.5 }) + range(24, 232, 4).map((x, i) => mv('bloom', 0.12 + i * 0.022, path(bars([x], () => 33 * Math.exp(-(x - 16) / 72) * (0.6 + 0.4 * q())), 'p', `opacity="${r1(Math.max(0.3, 1 - (x - 16) / 240))}"`), { s: 0.9 })).join('');
  },
  'delay': () => [0, 1, 2, 3, 4].map((i) => mv('echo', i * 0.28, path(bars([0, 4, 8, 12, 16].map((o) => 14 + i * 48 + o), (_, j) => [33, 22, 27, 13, 7][j] * Math.pow(0.66, i)), i ? 'p' : 'p b', `opacity="${[1, 0.85, 0.65, 0.5, 0.35][i]}"`), { s: 0.55, k: 1.3 - i * 0.05 })).join('') + path('M6 40H234', 'd'),
  'saturation-distortion': () => {
    const s = (x: number) => Math.sin(((x - 6) / 76) * TAU);
    return path('M6 18H234M6 62H234', 'd', 'stroke-dasharray="2 4"') + mv('drive', 0, path(line((x) => M - 36 * s(x)), 'd'), { k: 0.55, s: 1.5 }) + mv('drive', 0.1, path(line((x) => M - Math.max(-22, Math.min(22, 60 * s(x)))), 'p b'), { k: 0.8, s: 1.5 });
  },
  'amp-sims': () => {
    let s = rect(48, 4, 144, 72, 'd') + path('M48 24H192', 'd') + rect(48, 4, 144, 20, 'g');
    for (let i = 0; i < 6; i++) s += dot(64 + i * 16, 14, 4.4, 'p') + mv('turn', i * 0.07, path(`M${64 + i * 16} 14l${[2.6, -2.6, 0, 3, -3, 2][i]} -3`, 'p'), { r: i % 2 ? 110 : -110, o: `${64 + i * 16}px 14px`, s: 1 });
    s += mv('pop', 0.5, mv('flash', 0.5, dot(176, 14, 3)), { k: 1.5 });
    for (const x of [86, 154]) s += dot(x, 50, 21, 'p') + mv('thump', 0.5, dot(x, 50, 14, 'd'), { k: 1.14, s: 1 }) + mv('thump', 0.5, dot(x, 50, 6), { k: 1.4, s: 1 });
    return s;
  },
  'dynamics': () => {
    const q = rand(23), xs = range(8, 232, 5), h = xs.map((x) => 9 + 29 * Math.pow(Math.abs(Math.sin(x / 17)), 3) * (0.7 + 0.3 * q()));
    return path(bars(xs, (_, i) => h[i]), 'd') + mv('dip', 0, path(bars(xs, (_, i) => Math.min(20, h[i])), 'p'), { k: 0.65, s: 1.5 }) + mv('shift', 0, path('M4 20H236', 'h'), { y: 7, s: 1.5 }) + mv('shift', 0, path('M4 60H236', 'h'), { y: -7, s: 1.5 });
  },
  'eq-filter': () => {
    const g = (x: number, c: number, w: number, a: number) => a * Math.exp(-((x - c) ** 2) / (2 * w * w));
    const f = (x: number) => 42 - g(x, 62, 15, 26) + g(x, 122, 11, 22) - g(x, 184, 22, 18) + (x < 26 ? (26 - x) * 1.5 : 0);
    const d = line(f);
    return path('M6 42H234', 'd') + path('M44 6V74M82 6V74M120 6V74M158 6V74M196 6V74', 'd', 'opacity=".5"') + mv('dip', 0, path(`${d}L234 42H6Z`, 'g') + path(d, 'p b'), { k: 0.25, o: '120px 42px', s: 1.5 }) + [62, 122, 184].map((x) => mv('shift', 0, dot(x, f(x), 4.5), { y: (42 - f(x)) * 0.75, s: 1.5 })).join('');
  },
  'channel-strips': () => {
    const x = [10, 68, 126, 184];
    return path('M4 40H236', 'd') + x.map((v) => rect(v, 8, 46, 64, 'k') + rect(v, 8, 46, 64, 'd')).join('')
      + dot(33, 40, 14, 'p') + mv('turn', 0, path('M33 40L42 30', 'p b'), { r: -120, o: '33px 40px', s: 0.8 }) // preamp
      + mv('drive', 0.3, path('M74 46C84 46 84 26 92 26S100 54 108 50', 'p b'), { k: 0.3, s: 0.8 }) // EQ
      + path('M132 58L148 40L166 32', 'p b') + mv('knee', 0.6, dot(148, 40, 3.2), { s: 0.9 }) // compressor knee
      + path('M207 16V64', 'd') + mv('shift', 0.9, rect(198, 28, 18, 9), { y: 18, s: 0.9 }); // fader
  },
  'modulation': () => [0, 1, 2, 3].map((i) => mv('sway', 0, path(line((x) => M - (28 - i * 3) * Math.sin(((x - 6) / 76) * TAU - i * 0.55 * (0.35 + x / 160))), i ? 'p' : 'p b', `opacity="${[1, 0.65, 0.42, 0.25][i]}"`), { x: [0, 5, 10, 15][i], s: 2 })).join(''),
  'stereo-imaging': () => [0, 1, 2, 3, 4].map((i) => { const r = 16 + i * 22, h = 10 + i * 6.5, o = `opacity="${[1, 0.85, 0.65, 0.48, 0.32][i]}"`; return mv('wide', 0.1 + i * 0.13, path(`M${120 - r} ${M - h}Q${120 - r - 12} ${M} ${120 - r} ${M + h}M${120 + r} ${M - h}Q${120 + r + 12} ${M} ${120 + r} ${M + h}`, 'p b', o)); }).join('') + mv('pop', 0, dot(120, 40, 5), { k: 1.6 }) + path('M120 6V24M120 56V74', 'd'),
  'pitch-vocal': () => {
    const n: [number, number, number][] = [[8, 40, 52], [50, 46, 36], [102, 38, 20], [146, 34, 28], [186, 46, 44]];
    const drift = (x: number, y: number, i: number) => y + 6 + 5 * Math.sin(x / 5.2 + i) + 3 * Math.sin(x / 2.6);
    return [14, 30, 46, 62].map((y) => path(`M6 ${y - 2}H234`, 'd', 'opacity=".5"')).join('') + n.map(([x, w, y], i) => mv('tune', i * 0.24, rect(x, y, w, 10, 'g') + path(`M${x} ${y + 5}H${x + w}`, 'p b'), { y: [7, -6, 8, -7, 6][i] }) + path(line((v) => drift(v, y, i), x, x + w), 'd')).join('');
  },
  'spectral-granular': () => {
    const q = rand(31); let s = '';
    for (let x = 12; x < 234; x += 12) { let col = ''; for (let y = 8; y < 78; y += 10.6) { const v = Math.exp(-(((y - (40 + 22 * Math.sin(x / 34))) / 17) ** 2)) * (0.55 + 0.45 * q()); col += v > 0.14 ? dot(x, y, 0.8 + v * 4.1, 'f', v < 0.45 ? 'opacity=".5"' : '') : dot(x, y, 0.8, 'm'); } s += mv('swell', x / 230, col, { y: 5 * Math.sin(x / 34) || 1, s: 0.8 }); }
    return s;
  },
  'multi-fx': () => {
    // One signal, changed by each box it passes through: clean, then clipped, then pulsing.
    const t = (x: number) => Math.sin(((x - 6) / 12.66) * TAU), clip = (v: number) => Math.max(-1, Math.min(1, v));
    return path('M82 6V26M82 54V74M158 6V26M158 54V74', 'd') + [path(line((x) => M - 25 * t(x), 6, 82, 0.6), 'd'), path(line((x) => M - 25 * clip(2.6 * t(x)), 82, 158, 0.6), 'p'), path(line((x) => M - 30 * clip(2.6 * t(x)) * Math.abs(Math.sin(((x - 158) / 25.3) * Math.PI)), 158, 234, 0.6), 'p b')].map((p, i) => mv('beat', i * 0.45, p, { k: 1.25, s: 0.7 })).join('') + mv('pop', 0.35, dot(82, 40, 4.5), { k: 1.6 }) + mv('pop', 0.8, dot(158, 40, 4.5), { k: 1.6 });
  },
  'lo-fi-degrade': () => {
    const s = (x: number) => 30 * Math.sin(((x - 6) / 114) * TAU); let d = 'M6 40';
    for (let x = 6; x < 234; x += 9.5) { const y = r1(M - Math.round(s(x + 4.75) / 10) * 10); d += `V${y}H${r1(x + 9.5)}`; }
    return mv('drive', 0, path(line((x) => M - s(x)), 'd'), { k: 0.6, s: 1.5 }) + mv('crush', 0, path(d, 'p b'), { s: 1.5 });
  },

  /* ---------- Utilities ---------- */
  'metering-analysis': () => {
    const q = rand(17); let s = '';
    for (let i = 0; i < 19; i++) { const h = 8 + 56 * Math.exp(-(((i - 5) / 7.5) ** 2)) * (0.7 + 0.3 * q()) + 5 * q(), x = 8 + i * 12; const t = q() * 0.25; s += mv('meter', t, rect(x, 76 - h, 8, h, 'f', `opacity="${r1(0.55 + h / 140)}"`), { k: 0.35 + q() * 0.4, s: 1.4 }) + mv('shift', t + 0.15, rect(x, 70 - h, 8, 1.6), { y: h * 0.22, s: 1.4 }); }
    return s;
  },
  'routing': () => {
    const y = [12, 40, 68], c = (a: number, b: number, k = 'p') => { const d = `M34 ${y[a]}C120 ${y[a]} 120 ${y[b]} 206 ${y[b]}`; return path(d, k) + (k === 'd' ? '' : run(d, a * 0.35, 0.8)); };
    return c(0, 1, 'p b') + c(1, 2, 'p b') + c(2, 0, 'p b') + c(0, 0, 'd') + y.map((v, i) => rect(10, v - 7, 24, 14, 'p') + mv('flash', [1.25, 0.55, 0.9][i], rect(206, v - 7, 24, 14, 'f'))).join('');
  },
  'sample-management': () => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const x = 8 + (i % 4) * 57, y = 6 + Math.floor(i / 4) * 24, on = i === 5, w = wave(i + 3, 8);
      s += rect(x, y, 52, 20, on ? 'g' : 'd') + path(bars(range(x + 6, x + 47, 4), (v, j) => w(v) * (i % 3 === 0 ? Math.exp(-j / 4) * 1.5 : 1), y + 10), on ? 'p' : 'd');
      // Searching: every sample gets a look, then the match lights up.
      s += ghost('hit', on ? 1 : (i > 5 ? i - 1 : i) * 0.08, rect(x, y, 52, 20, on ? 'f' : 'g'), { s: on ? 0.9 : 0.35, k: on ? 0.45 : 1 });
    }
    return s;
  },
  'plugin-managers': () => {
    let s = '';
    for (let i = 0; i < 12; i++) {
      const x = 12 + (i % 6) * 37, y = 8 + Math.floor(i / 6) * 34, done = i < 7;
      s += rect(x, y, 30, 28, done ? 'g' : 'd') + (done ? mv('pop', i * 0.12, path(`M${x + 9} ${y + 14}l4.5 5l8 -10`, 'p b'), { k: 1.45 }) : i === 7 ? mv('drop', 0.85, path(`M${x + 15} ${y + 6}v12m-5 -5l5 5l5 -5`, 'p b'), { y: -5 }) + path(`M${x + 8} ${y + 22}h14`, 'p b') : '');
    }
    return s;
  },
  'stem-separation': () => {
    const w = wave(9, 30);
    const lane = (y: number, f: (x: number, i: number) => number, k: string) => mv('from', 0.25 + y / 140, path(bars(range(118, 234, 4), f, y), k), { x: -14, y: (40 - y) * 0.45, s: 0.9 }) + path(`M74 40C96 40 92 ${y} 112 ${y}`, 'd');
    const q = rand(5);
    return mv('beat', 0, path(bars(range(8, 72, 4), w), 'd'), { k: 0.7 }) + lane(11, (x) => 8 * Math.abs(Math.sin(x / 13)) * (0.6 + 0.4 * q()), 'p') + lane(31, (_, i) => (i % 5 === 0 ? 9 : i % 5 === 1 ? 4 : 1), 'p') + lane(50, (x) => 4 + 3 * Math.sin(x / 20), 'p') + lane(69, (x) => 7 * Math.abs(Math.cos(x / 29)), 'p');
  },
  'audio-editors': () => {
    const w = wave(13, 33), xs = range(8, 232, 4), h = xs.map(w);
    return path(bars(xs.filter((x) => x < 96), (x) => h[xs.indexOf(x)]), 'p') + path(bars(xs.filter((x) => x > 150), (x) => h[xs.indexOf(x)]), 'p') + mv('lift', 0, rect(98, 5, 50, 70, 'd', 'stroke-dasharray="3 3"') + path(bars(xs.filter((x) => x >= 102 && x <= 146), (x) => h[xs.indexOf(x)]), 'd', 'opacity=".7"') + rect(95, 2, 6, 6) + rect(145, 2, 6, 6) + rect(95, 72, 6, 6) + rect(145, 72, 6, 6), { x: 10, y: -6, s: 1.5 });
  },
  'mastering-assistants': () => {
    const w = wave(4, 17), q = rand(8);
    return rect(128, 12, 106, 56, 'g') + mv('beat', 0, path(bars(range(8, 108, 4), w), 'd'), { k: 0.75 }) + mv('drive', 0.5, path(bars(range(132, 232, 4), () => 21 + 6 * q()), 'p'), { k: 0.55, s: 1.1 }) + mv('shift', 0.3, path('M112 40H122M118 35.5L122.5 40L118 44.5', 'p b'), { x: 4, s: 0.6 });
  },
  'midi-tools': () => {
    let s = '';
    for (let i = 0; i < 5; i++) s += path(`M6 ${8 + i * 16}H234`, 'd', 'opacity=".5"');
    const n: [number, number, number][] = [[6, 3, 24], [34, 2, 24], [62, 1, 24], [90, 0, 24], [118, 1, 24], [146, 2, 24], [174, 0, 56], [174, 2, 56], [174, 3, 56]];
    return s + n.map(([x, r, w], i) => mv('flash', Math.min(i, 6) * 0.17, mv('drop', Math.min(i, 6) * 0.17, rect(x, 10.5 + r * 16, w, 11, i > 5 ? 'f' : 'g'), { y: -2.5 }))).join('');
  },

  /* ---------- Toys ---------- */
  'musical-toys': () => {
    // A ball bouncing to rest, striking a note each time it lands.
    const s: string[] = [path('M6 72H234', 'd')];
    let x = 14; const w = [62, 52, 42, 32, 22], h = [58, 44, 31, 20, 11];
    w.forEach((v, i) => { s.push(path(`M${x} 70Q${x + v / 2} ${70 - h[i] * 2} ${x + v} 70`, 'p', 'stroke-dasharray="1 5"')); const r = 7 - i * 0.7; s.push(mv('bounce', i * 0.26, dot(x + v / 2, 70 - h[i], r), { y: h[i] - r, s: 0.34 + h[i] / 160 })); s.push(mv('flash', i * 0.26 + 0.12, rect(x + v - 5, 71, 10, 4))); x += v; });
    return s.join('');
  },
  'music-games': () => {
    // A note highway running towards you.
    const lane = (i: number, t: number): [number, number] => [120 + (i - 2) * (12 + t * 40), 8 + t * 64];
    let s = '';
    for (let i = 0; i < 5; i++) { const [a, b] = lane(i, 0), [c, d] = lane(i, 1); s += path(`M${a} ${b}L${c} ${d}`, 'd'); }
    s += mv('flash', 0.5, path(`M${lane(0, 0.88).join(' ')}H${lane(4, 0.88)[0]}`, 'p b'));
    for (const [i, t, k] of [[0.5, 0.18, 'g'], [2.5, 0.3, 'f'], [1.5, 0.47, 'f'], [3.5, 0.6, 'g'], [0.5, 0.74, 'f'], [2.5, 0.88, 'f']] as [number, number, string][]) { const [x, y] = lane(i, t), r = 3.5 + t * 11; const [x2, y2] = lane(i, t + 0.2); s += mv('near', 0, `<ellipse class="${k}" cx="${r1(x)}" cy="${r1(y)}" rx="${r1(r)}" ry="${r1(r * 0.42)}"/>`, { x: x2 - x, y: y2 - y, s: 1.5 }); }
    return s;
  },
  'vr-xr-worlds': () => path('M78 14H162Q176 14 176 28V52Q176 66 162 66H142Q136 66 132 59Q128 52 120 52T108 59Q104 66 98 66H78Q64 66 64 52V28Q64 14 78 14Z', 'k') + path('M78 14H162Q176 14 176 28V52Q176 66 162 66H142Q136 66 132 59Q128 52 120 52T108 59Q104 66 98 66H78Q64 66 64 52V28Q64 14 78 14Z', 'p b') + mv('flash', 0.1, dot(92, 38, 14, 'g') + dot(148, 38, 14, 'g'), { s: 1.2 }) + mv('look', 0, dot(92, 38, 5) + dot(148, 38, 5), { x: 6, s: 1.7 }) + path('M64 34H20Q10 34 10 40T20 46H64M176 34H220Q230 34 230 40T220 46H176', 'd'),
  'generative-pieces': () => {
    const q = rand(41), s: string[] = [];
    const grow = (x: number, y: number, a: number, l: number, n: number) => {
      const X = x + Math.cos(a) * l, Y = Math.max(5, Math.min(75, y + Math.sin(a) * l * 0.62));
      const t = (4 - n) * 0.2;
      s.push(mv('flash', t, path(`M${r1(x)} ${r1(y)}L${r1(X)} ${r1(Y)}`, n > 3 ? 'p b' : 'p', `opacity="${r1(0.35 + n * 0.13)}"`)));
      if (n === 0) { s.push(mv('pop', t + 0.2 + Y / 200, dot(X, Y, 1.6 + q() * 2), { k: 2 })); return; }
      grow(X, Y, a - 0.25 - q() * 0.35, l * 0.88, n - 1); grow(X, Y, a + 0.2 + q() * 0.4, l * 0.88, n - 1);
    };
    grow(8, 40, 0, 52, 4);
    return s.join('');
  },

  /* ---------- Code ---------- */
  'live-coding': () => text(6, 17, 'd1 $ sound "bd*2 sn"', 'f', 12) + text(6, 35, '   # speed "1 <2 3>"', 'm', 12) + mv('blink', 0, rect(161, 25, 7, 13), { s: 1.6 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => mv('flash', i * 0.18, [0, 2, 4].includes(i % 5) ? mv('pop', i * 0.18, rect(6 + i * 28.8, 50, 24, 24), { k: 0.82 }) : rect(6 + i * 28.8, 50, 24, 24, 'd'))).join(''),
  'audio-languages': () => mv('flash', 0, text(6, 44, 'sin(440*t)', 'f', 13)) + path('M96 40H112M108 36L112 40L108 44', 'd') + `<svg x="122" y="0" width="112" height="80" viewBox="122 0 112 80">${mv('slide', 0.2, path(line((x) => M - 26 * Math.sin(((x - 122) / 37.3) * TAU), 84, 236), 'p b'), { x: 37.3, s: 1.5 })}</svg>`,
  'plugin-app-frameworks': () => rect(52, 8, 136, 64, 'd', 'stroke-dasharray="3 3"') + dot(84, 40, 15, 'p') + mv('turn', 0, path('M84 40L94 30', 'p b'), { r: 80, o: '84px 40px', s: 1.1 }) + dot(128, 40, 15, 'p') + mv('turn', 0.2, path('M128 40V26', 'p b'), { r: -100, o: '128px 40px', s: 1.1 }) + path('M166 22V58', 'd') + mv('shift', 0.4, rect(158, 30, 16, 8), { y: 14, s: 1 }) + [[52, 8], [188, 8], [52, 72], [188, 72]].map(([x, y]) => mv('shift', 0, rect(x - 3, y - 3, 6, 6), { x: x < 120 ? -4 : 4, y: y < 40 ? -4 : 4, s: 1.4 })).join('') + path('M36 8V72M32 8H40M32 72H40M204 40H232M218 26V54', 'd'),
  'web-audio-libraries': () => mv('shift', 0, path('M46 12L14 40L46 68', 'p b'), { x: -7, s: 1.3 }) + mv('shift', 0, path('M194 12L226 40L194 68', 'p b'), { x: 7, s: 1.3 }) + mv('vibe', 0.1, path(line((x) => M - 22 * Math.sin(((x - 64) / 56) * TAU) * Math.sin(((x - 64) / 112) * Math.PI), 64, 176), 'p'), { s: 1.4 }) + path('M64 40H176', 'd'),
  'audio-analysis-libraries': () => {
    const q = rand(19), on = [22, 78, 120, 176];
    return path(bars(range(8, 232, 4), (x) => { const o = on.filter((v) => v <= x).pop(); return o ? 24 * Math.exp(-(x - o) / 26) * (0.65 + 0.35 * q()) + 1 : 1; }, 48), 'd') + on.map((x, i) => mv('flash', (x - 22) / 130, path(`M${x} 18V76`, 'p b')) + mv('drop', (x - 22) / 130, text(x + 5, 16, ['C', 'E', 'G', 'A'][i], 'f', 13), { y: -5 })).join('');
  },
  'ai-music-models': () => {
    // Noise on the left becoming a clean signal on the right.
    const q = rand(29), g = Array.from({ length: 12 }, () => '');
    for (let i = 0; i < 190; i++) { const t = Math.pow(i / 190, 0.85), x = 8 + t * 190, n = Math.pow(1 - t, 1.3), y = M - 22 * Math.sin(x / 13.5) * (1 - n * 0.8) + (q() - 0.5) * 68 * n; g[(i % 4) + 4 * Math.min(2, Math.floor(t * 3))] += dot(x, y, 1.3, t < 0.3 ? 'm' : 'f'); }
    // The dots scatter again and settle, less the closer they are to the result.
    return g.map((d, i) => mv('settle', Math.floor(i / 4) * 0.12, d, { x: [5, -6, 4, -4][i % 4] * (1 - Math.floor(i / 4) * 0.3), y: [-7, 5, 8, -5][i % 4] * (1 - Math.floor(i / 4) * 0.3), s: 1.3 })).join('') + mv('flash', 1, path(line((x) => M - 22 * Math.sin(x / 13.5), 168, 234), 'p b'));
  },

  /* ---------- Sub-shelves ---------- */
  'wavetable': () => [5, 4, 3, 2, 1, 0].map((i) => { const m = i / 5, f = (x: number) => { const t = (x - 30 - i * 6) / 150; const a = Math.sin(t * TAU * 2), b = 2 * ((t * 2) % 1) - 1; return 64 - i * 8.6 - 13 * (a * (1 - m) + b * m); }; return mv('flash', i * 0.17, mv('drop', i * 0.17, path(line(f, 30 + i * 6, 180 + i * 6), i ? 'p' : 'p b', `opacity="${r1(1 - i * 0.14)}"`), { y: -5 })); }).join(''),
  'analog-style': () => path('M6 40H234', 'd') + mv('filter', 0, path([0, 1, 2, 3].map((i) => `${i ? 'L' : 'M'}${6 + i * 57} 66C${14 + i * 57} 14 ${26 + i * 57} 10 ${34 + i * 57} 16S${58 + i * 57} 46 ${61 + i * 57} 66`).join(''), 'p b'), { o: '120px 66px', s: 1.7 }) + path([0, 1, 2, 3].map((i) => `M${6 + i * 57} 68V10L${63 + i * 57} 68`).join(''), 'd'),
  'fm-additive': () => mv('squeeze', 0.1, path(line((x) => M - 30 * Math.sin((x - 6) / 5.2 + 4.4 * Math.sin((x - 6) / 18.2)), 6, 234, 0.8), 'p'), { s: 1.7 }) + mv('vibe', 0, path(line((x) => M - 30 * Math.cos((x - 6) / 18.2)), 'd'), { s: 1.7 }),
  'physical-modelling': () => [1, 0.6, 0.2, -0.2, -0.6, -1].map((k) => mv('vibe', 0, path(line((x) => M - 30 * k * Math.sin(((x - 16) / 208) * Math.PI * 2), 16, 224, 3), Math.abs(k) === 1 ? 'p b' : 'p', Math.abs(k) === 1 ? '' : 'opacity=".4"'), { s: 1.4, o: '120px 40px' })).join('') + rect(11, 24, 5, 32) + rect(224, 24, 5, 32),
  'modular-synths': () => cables([3, 0, 2, 1]),
  'keys': () => keys([0, 2, 4, 7, 9, 11, 9, 7].map((k, i) => [k, i * 0.16])), // a run up and back
  'strings': () => [0, 1, 2, 3].map((i) => mv('buzz', 0.1, path(`M6 ${16 + i * 16}H234`, i === 1 ? 'p b' : 'd'), { y: i === 1 ? 2 : 0.4, s: 1.5 })).join('') + mv('bow', 0, path('M60 78L176 2', 'p b') + path('M66 80L182 4', 'd') + rect(52, 72, 12, 8), { x: 23, y: -15, s: 1.7 }),
  'winds': () => rect(8, 28, 224, 20, 'p') + path('M30 28V48M196 28V48', 'p') + dot(52, 38, 4.5, 'p') + [84, 102, 120, 142, 160, 178].map((x, i) => i < 4 ? dot(x, 38, 5.5, 'p') + mv('open', (3 - i) * 0.2, dot(x, 38, 5.5), { s: 1.3 }) : dot(x, 38, 5.5, 'p')).join('') + mv('drop', 0, path('M34 14Q44 22 52 24M52 10V22M70 14Q62 22 54 24', 'd'), { y: -4, s: 0.8 }),
  'percussion': () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const t = [2, 9, 0, 3, 9, 1, 4, 5, 9, 6][i]; const b = rect(10 + i * 22.4, 6 + i * 2.2, 18, 68 - i * 4.4, i === 3 ? 'f' : i === 6 ? 'g' : 'd'); return t > 8 ? b : mv('drop', t * 0.18, b + ghost('hit', t * 0.18, rect(10 + i * 22.4, 6 + i * 2.2, 18, 68 - i * 4.4), { s: 0.6 }), { y: 3.5 }); }).join('') + path('M4 24L236 30M4 58L236 52', 'd', 'opacity=".6"'),
  'voices': () => {
    const g = (x: number, c: number, w: number, a: number) => a * Math.exp(-((x - c) ** 2) / (2 * w * w));
    const f = (x: number) => 72 - g(x, 48, 13, 60) - g(x, 104, 15, 42) - g(x, 168, 17, 28);
    const d = line(f);
    return mv('vowel', 0, each(range(12, 232, 8), (x) => path(`M${x} 72V${r1(Math.min(71, f(x) + 2))}`, 'd'), 'flash', 0, 0.04) + path(`${d}L234 74H6Z`, 'g') + path(d, 'p b'), { o: '120px 72px', s: 1.7 });
  },
  'samplers': () => { const w = wave(21, 15); return path(bars(range(8, 232, 4), w, 20), 'd') + rect(64, 3, 58, 34, 'g') + path('M64 3V37M122 3V37', 'h') + ghost('sweep', 0.1, path('M64 4V36', 'h'), { x: 58, s: 0.7 }) + ghost('sweep', 0.85, path('M64 4V36', 'h'), { x: 58, s: 0.7 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => i === 2 || i === 5 ? mv('pop', i === 2 ? 0 : 0.75, mv('flash', i === 2 ? 0 : 0.75, rect(8 + i * 28.4, 46, 25, 28)), { k: 0.82 }) : rect(8 + i * 28.4, 46, 25, 28, 'd')).join(''); },
  'granular': () => { const q = rand(37); let s = ''; for (let i = 0; i < 26; i++) { const x = 8 + i * 8.8, k = Math.min(1, i / 16), y = M + (q() - 0.5) * 46 * k, h = (8 + 22 * Math.abs(Math.sin(i / 3.1))) * (1 - k * 0.6); s += mv('settle', i * 0.02, rect(x, y - h / 2, 4.4, h, i % 4 === 3 ? 'g' : 'f'), { x: (q() - 0.5) * 18 * (0.2 + k), y: (q() - 0.5) * 34 * (0.2 + k), s: 1.2 }); } return s; },
  'compressors': () => { const xs = range(8, 232, 6), h = xs.map((x) => 6 + 30 * Math.pow(Math.abs(Math.sin(x / 26)), 2)); return path(bars(xs, (_, i) => h[i]), 'd') + mv('dip', 0, path(bars(xs, (_, i) => h[i] > 16 ? 16 + (h[i] - 16) / 4 : h[i]), 'p b'), { k: 0.75, s: 1.5 }) + path('M4 24H236M4 56H236', 'h', 'stroke-dasharray="3 5"'); },
  'limiters-clippers': () => { const q = rand(29), xs = range(8, 232, 5), h = xs.map(() => 14 + 24 * q()); return path(bars(xs, (_, i) => h[i]), 'd') + path(bars(xs, (_, i) => Math.min(24, h[i])), 'p') + mv('shift', 0, path('M4 16H236', 'h'), { y: 4, s: 1.4 }) + mv('shift', 0, path('M4 64H236', 'h'), { y: -4, s: 1.4 }); },
  'multiband': () => [0, 1, 2, 3].map((i) => rect(8 + i * 57, 8, 52, 64, 'd') + mv('shift', i * 0.15, rect(8 + i * 57, [40, 24, 34, 48][i], 52, 72 - [40, 24, 34, 48][i], 'g') + path(`M${8 + i * 57} ${[40, 24, 34, 48][i]}h52`, 'p b'), { y: 0, s: 1 })).join(''),
  'gates-de-essers-shapers': () => { const xs = range(8, 232, 5), h = xs.map((x) => 4 + 32 * Math.exp(-((x - 8) % 56) / 14)); return path(bars(xs, (_, i) => h[i]), 'd') + mv('dip', 0, path(bars(xs, (_, i) => h[i] > 11 ? h[i] : 0), 'p b'), { k: 0.8, s: 1.4 }); },
  'drum-kits': () => kit,
  'drum-samplers': () => { const q = rand(43); return [0, 1, 2, 3].map((i) => rect(8 + i * 57, 8, 52, 64, i === 1 ? 'g' : 'd') + mv('beat', [0, 0.35, 0.7, 1.05][i], path(bars(range(15 + i * 57, 55 + i * 57, 4), (_, j) => 25 * Math.exp(-j / [5, 2.4, 1.2, 8][i]) * (0.7 + 0.3 * q())), i === 1 ? 'p b' : 'p'), { k: 1.25, s: 0.6 })).join(''); },
  'drum-synths': () => { const d = line((x) => { const t = (x - 6) / 228; return M - 34 * Math.exp(-t * 2.6) * Math.sin(44 * (1 - Math.exp(-t * 2.4))); }, 6, 234, 0.8); return path('M6 40H234', 'd') + mv('beat', 0, path(d, 'p b') + run(d, 0, 1.3), { k: 1.15, s: 0.8, o: '120px 40px' }); },
};

/** SVG body for a shelf or sub-shelf, or undefined when it has no print yet. */
export const printFor = (slug: string): string | undefined => P[slug]?.();
