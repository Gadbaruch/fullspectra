// Workflow demos: metering, routing, stems, MIDI helpers, sequencers, toys and code.
import { type Factory, type Demo, glide, mtof, pct, clamp, clock, impulse, spectrum, db, curve } from './core';
import { drum, keyNote, bassNote, pluckNote, loop, voice, type Kit, type Source } from './sources';
import { phrase } from './inst';

function meterRow(d: Demo, label: string) {
  const r = d.row('sd-meter');
  r.innerHTML = `<span class="sd-lab">${label}</span><span class="sd-bar"><span></span></span><span class="sd-val">–∞</span>`;
  const bar = r.querySelector<HTMLElement>('.sd-bar span')!, val = r.querySelector<HTMLElement>('.sd-val')!;
  return (dbv: number) => { bar.style.width = `${clamp((dbv + 48) / 48, 0, 1) * 100}%`; val.textContent = dbv < -90 ? '–∞' : db(dbv); };
}
function rms(an: AnalyserNode, buf: Float32Array<ArrayBuffer>) { an.getFloatTimeDomainData(buf); let s = 0, p = 0; for (const x of buf) { s += x * x; p = Math.max(p, Math.abs(x)); } return { rms: 10 * Math.log10(s / buf.length + 1e-12), peak: 20 * Math.log10(p + 1e-9) }; }

export const analyzer: Factory = (d) => {
  let src: Source | 'kick' | 'hats' = 'mix';
  let restart: (() => void) | null = null;
  d.choice('Listen to', ['Kick', 'Bass', 'Voice', 'Hats', 'Full mix'], 'Full mix', (v) => { src = ({ Kick: 'kick', Bass: 'bass', Voice: 'voice', Hats: 'hats', 'Full mix': 'mix' } as any)[v]; restart?.(); });
  const viz = d.row('sd-viz');
  const peakM = meterRow(d, 'Peak'), rmsM = meterRow(d, 'Loudness (RMS)');
  let an: AnalyserNode | null = null, drawn = false;
  const buf = new Float32Array(2048);
  d.onFrame(() => { if (!an || !d.isPlaying) { peakM(-100); rmsM(-100); return; } const r = rms(an, buf); peakM(r.peak); rmsM(r.rms); });
  return {
    start(ac, out) {
      an = ac.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0.85; an.connect(out);
      if (!drawn) { spectrum(d, an, 140, viz); drawn = true; }
      let cur: { stop(): void } | null = null;
      restart = () => {
        cur?.stop();
        if (src === 'kick' || src === 'hats') {
          const k: Kit = src === 'kick' ? 'kick' : 'hat';
          const c = clock(ac, { bpm: () => 110 }, (s, t) => { if (k === 'kick' ? s % 4 === 0 : s % 2 === 0) drum(ac, an!, k, t); });
          cur = c;
        } else cur = loop(ac, an!, src as Source, 110);
      };
      restart();
      return { stop() { cur?.stop(); restart = null; } };
    },
  };
};

export const send: Factory = (d) => {
  const parts = ['Drums', 'Keys', 'Voice'] as const;
  const sends: Record<string, number> = { Drums: 0.1, Keys: 0.5, Voice: 0.7 };
  const gains: Record<string, GainNode> = {};
  let ret = 1, rg: GainNode | null = null;
  const fig = d.row('sd-route');
  fig.innerHTML = `<div class="rt-tracks">${parts.map((p) => `<span>${p}</span>`).join('')}</div><div class="rt-arrow">sends →</div><div class="rt-bus">ONE shared reverb<br><small>on an aux / return track</small></div>`;
  parts.forEach((p) => d.slider(`${p} → reverb send`, { min: 0, max: 1, value: sends[p], fmt: pct }, (v) => { sends[p] = v; if (gains[p]) glide(gains[p].gain, v, gains[p].context); }));
  d.slider('Return level', { min: 0, max: 1.5, value: ret, fmt: pct }, (v) => { ret = v; if (rg) glide(rg.gain, v, rg.context); });
  return {
    start(ac, out) {
      const rv = ac.createConvolver(); rv.buffer = impulse(ac, 2.8, 2.5); rg = ac.createGain(); rg.gain.value = ret; rv.connect(rg).connect(out);
      const loops = parts.map((p) => {
        const ch = ac.createGain(); ch.connect(out);
        gains[p] = ac.createGain(); gains[p].gain.value = sends[p]; ch.connect(gains[p]).connect(rv);
        return loop(ac, ch, ({ Drums: 'drums', Keys: 'keys', Voice: 'voice' } as const)[p], 100);
      });
      return { stop() { loops.forEach((l) => l.stop()); } };
    },
  };
};

/** Four synthesised stems of one short song, with mute/solo. Used by `stems` and `tiny-daw`. */
function multitrack(d: Demo, daw: boolean) {
  const names = ['Drums', 'Bass', 'Keys', 'Vocal'];
  const state = names.map(() => ({ mute: false, solo: false, vol: 0.8 }));
  const gs: GainNode[] = [];
  const apply = () => { const anySolo = state.some((s) => s.solo); state.forEach((s, i) => gs[i] && glide(gs[i].gain, (anySolo ? s.solo : !s.mute) ? s.vol : 0, gs[i].context)); };
  const box = d.row(daw ? 'sd-daw' : 'sd-stems');
  const heads: HTMLElement[] = [];
  const lanes: HTMLElement[] = [];
  const pattern = [[1, 1, 1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 0, 1, 1, 1], [1, 1, 0, 1, 1, 1, 0, 1], [0, 0, 1, 1, 0, 0, 1, 1]];
  names.forEach((n, i) => {
    const row = document.createElement('div'); row.className = 'sd-track';
    const lab = document.createElement('span'); lab.className = 'sd-tname'; lab.textContent = n;
    const m = document.createElement('button'); m.type = 'button'; m.className = 'sd-chip sd-ms'; m.textContent = 'M'; m.setAttribute('aria-label', `Mute ${n}`); m.setAttribute('aria-pressed', 'false');
    m.addEventListener('click', () => { state[i].mute = !state[i].mute; m.setAttribute('aria-pressed', String(state[i].mute)); apply(); });
    const s = document.createElement('button'); s.type = 'button'; s.className = 'sd-chip sd-ms'; s.textContent = 'S'; s.setAttribute('aria-label', `Solo ${n}`); s.setAttribute('aria-pressed', 'false');
    s.addEventListener('click', () => { state[i].solo = !state[i].solo; s.setAttribute('aria-pressed', String(state[i].solo)); apply(); });
    row.append(lab, m, s);
    if (daw) {
      const vol = document.createElement('input'); vol.type = 'range'; vol.min = '0'; vol.max = '1'; vol.step = '0.01'; vol.value = '0.8'; vol.className = 'sd-tvol'; vol.setAttribute('aria-label', `${n} volume`);
      vol.addEventListener('input', () => { state[i].vol = Number(vol.value); apply(); });
      const lane = document.createElement('div'); lane.className = 'sd-lane';
      pattern[i].forEach((on) => { const c = document.createElement('span'); if (on) c.className = 'clip'; lane.appendChild(c); });
      const head = document.createElement('i'); lane.appendChild(head); heads.push(head); lanes.push(lane);
      row.append(vol, lane);
    }
    box.appendChild(row);
  });
  return {
    start(ac: AudioContext, out: AudioNode) {
      names.forEach((_, i) => { gs[i] = ac.createGain(); gs[i].connect(out); });
      apply();
      const v = voice(ac, gs[3], 57, 'a'); v.gain.gain.value = 0;
      const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
      const mel = [69, 67, 64, 67, 65, 64, 60, 62];
      const t0 = ac.currentTime + 0.06, barLen = (60 / 105) * 4;
      const c = clock(ac, { bpm: () => 105 }, (s, t, dur) => {
        const i = s % 16, bar = Math.floor(s / 16) % 8, cb = bar % 4;
        if (pattern[0][bar]) { if (i % 4 === 0) drum(ac, gs[0], 'kick', t); if (i === 4 || i === 12) drum(ac, gs[0], 'snare', t, 0.8); if (i % 2 === 0) drum(ac, gs[0], 'hat', t, 0.5); }
        if (pattern[1][bar] && (i % 4 === 0 || i === 6 || i === 14)) bassNote(ac, gs[1], chords[cb][0] - 24, t, dur * 1.8, 0.3);
        if (pattern[2][bar] && (i === 0 || i === 8)) chords[cb].forEach((m) => keyNote(ac, gs[2], m, t, dur * 7, 0.12));
        if (pattern[3][bar] && i % 4 === 0) { const m = mel[(i / 4 + cb * 2) % 8] - 12; v.src.frequency.setTargetAtTime(mtof(m), t, 0.02); v.vowel('aoea'[i / 4], t); v.gain.gain.setTargetAtTime(0.2, t, 0.02); v.gain.gain.setTargetAtTime(0.05, t + dur * 3.5, 0.03); }
        if (!pattern[3][bar] && i === 0) v.gain.gain.setTargetAtTime(0, t, 0.05);
      });
      const tick = () => { const pos = (((ac.currentTime - t0) / barLen) % 8) / 8; heads.forEach((h) => (h.style.left = `${clamp(pos, 0, 1) * 100}%`)); };
      d.onFrame(tick);
      return { stop() { c.stop(); v.stop(ac.currentTime); } };
    },
  };
}
export const stems: Factory = (d) => {
  const m = multitrack(d, false);
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'These four parts were made separately, the way a separator tries to give them back to you from a finished mix. Solo (S) one to hear it alone.'; d.ui.appendChild(hint);
  return m;
};
export const tinyDaw: Factory = (d) => multitrack(d, true);

export const loudness: Factory = (d) => {
  let push = 6, matched = false, on = true;
  let pre: GainNode | null = null, post: GainNode | null = null, lim: DynamicsCompressorNode | null = null, byp: GainNode | null = null;
  const apply = () => {
    if (!pre) return;
    const ac = pre.context;
    glide(pre.gain, on ? Math.pow(10, push / 20) : 1, ac);
    // Loudness-matched: turn the limited version back down by roughly what it gained, so you hear only the cost.
    glide(post!.gain, on && matched ? Math.pow(10, -push * 0.8 / 20) : 1, ac);
  };
  d.toggle('Limiter on', true, (v) => { on = v; apply(); });
  d.slider('Push into the limiter', { min: 0, max: 18, value: push, step: 0.5, fmt: (v) => `+${v.toFixed(1)} dB` }, (v) => { push = v; apply(); });
  d.toggle('Loudness-matched A/B', false, (v) => { matched = v; apply(); });
  const peakM = meterRow(d, 'Peak'), rmsM = meterRow(d, 'Loudness (RMS)');
  let an: AnalyserNode | null = null;
  const buf = new Float32Array(2048);
  d.onFrame(() => { if (!an || !d.isPlaying) { peakM(-100); rmsM(-100); return; } const r = rms(an, buf); peakM(r.peak); rmsM(r.rms); });
  void byp; void lim;
  return {
    start(ac, out) {
      const input = ac.createGain();
      pre = ac.createGain(); lim = ac.createDynamicsCompressor(); post = ac.createGain();
      lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.06;
      const clip = ac.createWaveShaper(); clip.curve = curve('hard', 1);
      an = ac.createAnalyser(); an.fftSize = 2048;
      input.connect(pre).connect(lim).connect(clip).connect(post).connect(an).connect(out);
      apply();
      return loop(ac, input, 'mix', 112);
    },
  };
};

export const editor: Factory = (d) => {
  let buf: AudioBuffer | null = null, sel: [number, number] = [0.3, 0.55];
  const viz = d.row('sd-viz');
  const cv = d.canvas(110, viz);
  const hist: AudioBuffer[] = [];
  const draw = (cursor?: number) => {
    const W = cv.w(), h = 110, col = d.colors();
    cv.g.clearRect(0, 0, W, h);
    if (!buf) return;
    cv.g.fillStyle = col.acc + '33'; cv.g.fillRect(sel[0] * W, 0, (sel[1] - sel[0]) * W, h);
    const data = buf.getChannelData(0), step = Math.ceil(data.length / W);
    cv.g.fillStyle = col.ink + 'aa';
    for (let x = 0; x < W; x++) { let mx = 0; for (let i = x * step; i < (x + 1) * step && i < data.length; i += 4) mx = Math.max(mx, Math.abs(data[i])); const y = mx * (h / 2 - 4); cv.g.fillRect(x, h / 2 - y, 1, y * 2 || 1); }
    if (cursor !== undefined) { cv.g.fillStyle = col.acc; cv.g.fillRect(cursor * W - 1, 0, 2, h); }
  };
  let drag: number | null = null;
  const pos = (e: PointerEvent) => clamp((e.clientX - cv.c.getBoundingClientRect().left) / cv.c.clientWidth, 0, 1);
  cv.c.addEventListener('pointerdown', (e) => { drag = pos(e); sel = [drag, drag]; cv.c.setPointerCapture(e.pointerId); draw(); });
  cv.c.addEventListener('pointermove', (e) => { if (drag === null) return; const p = pos(e); sel = [Math.min(drag, p), Math.max(drag, p)]; draw(); });
  cv.c.addEventListener('pointerup', () => { drag = null; if (sel[1] - sel[0] < 0.005) sel = [0, 1]; draw(); });
  cv.c.style.cursor = 'crosshair';
  const edit = (fn: (ch: Float32Array, a: number, b: number) => Float32Array | void, cut = false) => {
    if (!buf) return;
    hist.push(buf);
    const a = Math.floor(sel[0] * buf.length), b = Math.floor(sel[1] * buf.length);
    const len = cut ? buf.length - (b - a) : buf.length;
    const nb = new AudioBuffer({ length: Math.max(1, len), numberOfChannels: buf.numberOfChannels, sampleRate: buf.sampleRate });
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const src = buf.getChannelData(c).slice();
      const r = fn(src, a, b);
      nb.copyToChannel((r || src) as Float32Array<ArrayBuffer>, c);
    }
    buf = nb; if (cut) sel = [sel[0], sel[0]]; draw();
  };
  const r = d.controls();
  d.button('▶ Play selection', () => playSel(), r);
  d.button('Cut', () => edit((ch, a, b) => { const o = new Float32Array(ch.length - (b - a)); o.set(ch.subarray(0, a)); o.set(ch.subarray(b), a); return o; }, true), r);
  d.button('Fade in', () => edit((ch, a, b) => { for (let i = a; i < b; i++) ch[i] *= (i - a) / (b - a); }), r);
  d.button('Fade out', () => edit((ch, a, b) => { for (let i = a; i < b; i++) ch[i] *= 1 - (i - a) / (b - a); }), r);
  d.button('Reverse', () => edit((ch, a, b) => { ch.subarray(a, b).reverse(); }), r);
  d.button('Normalise', () => edit((ch, a, b) => { let m = 0; for (let i = a; i < b; i++) m = Math.max(m, Math.abs(ch[i])); if (m) for (let i = a; i < b; i++) ch[i] *= 0.98 / m; }), r);
  d.button('Silence', () => edit((ch, a, b) => { ch.fill(0, a, b); }), r);
  d.button('Undo', () => { const p = hist.pop(); if (p) { buf = p; draw(); } }, r);
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'Drag across the waveform to select, then edit. Press Play to hear the whole clip.'; d.ui.appendChild(hint);
  phrase(48000).then((b) => { buf = b; draw(); });
  addEventListener('resize', () => draw());
  let ctx: { ac: AudioContext; out: AudioNode } | null = null, cur: AudioBufferSourceNode | null = null;
  const playFrom = (a: number, b: number) => {
    if (!buf) return;
    if (!ctx) { d.play(); }
    if (!ctx) return;
    cur?.stop();
    const { ac, out } = ctx, s = ac.createBufferSource(); s.buffer = buf; s.connect(out);
    const st = a * buf.duration, len = Math.max(0.01, (b - a) * buf.duration), t0 = ac.currentTime;
    s.start(t0, st, len); cur = s;
    const f = () => { const p = (ac.currentTime - t0) / buf!.duration + a; if (p < b && cur === s) { draw(p); requestAnimationFrame(f); } else draw(); };
    f();
  };
  function playSel() { playFrom(sel[1] - sel[0] > 0.005 ? sel[0] : 0, sel[1] - sel[0] > 0.005 ? sel[1] : 1); }
  return {
    start(ac, out) { ctx = { ac, out }; playFrom(0, 1); return { stop() { cur?.stop(); cur = null; ctx = null; } }; },
  };
};

const NOTE = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const CH: Record<string, number[]> = { 'C major': [60, 64, 67], 'A minor': [57, 60, 64], 'F major 7': [53, 57, 60, 64], 'G7': [55, 59, 62, 65], 'D minor 9': [50, 53, 57, 60, 64] };
export const arp: Factory = (d) => {
  let chord = CH['A minor'], pattern = 'Up', rate = 4, oct = 2, gate = 0.5;
  d.choice('Chord', Object.keys(CH), 'A minor', (v) => { chord = CH[v]; });
  d.choice('Pattern', ['Up', 'Down', 'Up-down', 'Random', 'As chord'], 'Up', (v) => { pattern = v; });
  d.choice('Rate', ['1/8', '1/16', '1/16 triplet'], '1/16', (v) => { rate = v === '1/8' ? 2 : v === '1/16' ? 4 : 6; });
  d.slider('Octaves', { min: 1, max: 3, value: oct, step: 1, fmt: (v) => String(v) }, (v) => { oct = v; });
  d.slider('Gate (note length)', { min: 0.1, max: 1, value: gate, fmt: pct }, (v) => { gate = v; });
  const notes = d.row('sd-notes');
  const seq = () => {
    const up: number[] = []; for (let o = 0; o < oct; o++) chord.forEach((m) => up.push(m + o * 12));
    return pattern === 'Up' ? up : pattern === 'Down' ? [...up].reverse() : pattern === 'Up-down' ? [...up, ...up.slice(1, -1).reverse()] : up;
  };
  return {
    start(ac, out) {
      const c = clock(ac, { bpm: () => 110, div: rate }, (s, t, dur) => {
        if (pattern === 'As chord') { if (s % rate === 0) chord.forEach((m) => pluckNote(ac, out, m, t, dur * rate * gate, 0.15)); return; }
        const q = seq(), m = pattern === 'Random' ? q[(Math.random() * q.length) | 0] : q[s % q.length];
        pluckNote(ac, out, m, t, dur * gate, 0.22);
        setTimeout(() => { notes.textContent = `${NOTE[m % 12]}${Math.floor(m / 12) - 1}`; }, Math.max(0, (t - ac.currentTime) * 1000));
      });
      // Changing the rate needs a new clock.
      let r = rate, cc = c;
      const id = setInterval(() => { if (r !== rate) { cc.stop(); r = rate; cc = clock(ac, { bpm: () => 110, div: r }, (s, t, dur) => { const q = seq(), m = pattern === 'Random' ? q[(Math.random() * q.length) | 0] : q[s % q.length]; if (pattern === 'As chord') { if (s % r === 0) chord.forEach((mm) => pluckNote(ac, out, mm, t, dur * r * gate, 0.15)); return; } pluckNote(ac, out, m, t, dur * gate, 0.22); setTimeout(() => { notes.textContent = `${NOTE[m % 12]}${Math.floor(m / 12) - 1}`; }, Math.max(0, (t - ac.currentTime) * 1000)); }); } }, 100);
      return { stop() { cc.stop(); clearInterval(id); notes.textContent = ''; } };
    },
  };
};

const KEYS = ['C', 'D', 'E', 'F', 'G', 'A'];
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const ROMAN = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
const PROGS: Record<string, number[]> = { 'I – V – vi – IV': [0, 4, 5, 3], 'vi – IV – I – V': [5, 3, 0, 4], 'ii – V – I': [1, 4, 0, 0], 'I – vi – IV – V': [0, 5, 3, 4], 'I – IV – V – IV': [0, 3, 4, 3] };
export const chords: Factory = (d) => {
  let key = 0, prog = PROGS['I – V – vi – IV'];
  let box: HTMLElement | null = null;
  d.choice('Key', KEYS, 'C', (v) => { key = [0, 2, 4, 5, 7, 9][KEYS.indexOf(v)]; render(); });
  d.choice('Progression', Object.keys(PROGS), 'I – V – vi – IV', (v) => { prog = PROGS[v]; render(); });
  box = d.row('sd-chords');
  const triad = (deg: number) => [0, 2, 4].map((k) => { const i = deg + k; return 48 + key + MAJOR[i % 7] + 12 * Math.floor(i / 7); });
  const name = (deg: number) => { const r = (key + MAJOR[deg]) % 12, q = [0, 3, 4].includes(deg) ? '' : deg === 6 ? 'dim' : 'm'; return NOTE[r] + q; };
  let cur = -1;
  function render() { if (!box) return; box.innerHTML = prog.map((g, i) => `<span class="${i === cur ? 'on' : ''}"><b>${name(g)}</b><small>${ROMAN[g]}</small></span>`).join(''); }
  render();
  return {
    start(ac, out) {
      const c = clock(ac, { bpm: () => 92, div: 1 }, (s, t, dur) => {
        const i = Math.floor(s / 4) % prog.length, ch = triad(prog[i]);
        if (s % 4 === 0) { ch.forEach((m) => keyNote(ac, out, m + 12, t, dur * 3.6, 0.16)); bassNote(ac, out, ch[0] - 12, t, dur * 3.6, 0.25); setTimeout(() => { cur = i; render(); }, Math.max(0, (t - ac.currentTime) * 1000)); }
        if (s % 2 === 1) drum(ac, out, 'hat', t, 0.4);
      });
      return { stop() { c.stop(); cur = -1; render(); } };
    },
  };
};

export const tracker: Factory = (d) => {
  // Rows of text, like a tracker: note, instrument, volume, per channel. Hex row numbers.
  const L = 32;
  const lead = ['C-5', '...', 'E-5', '...', 'G-5', '...', 'E-5', '...', 'A-5', '...', 'G-5', '...', 'E-5', '...', 'D-5', '...', 'C-5', '...', 'E-5', '...', 'G-5', '...', 'C-6', '...', 'B-5', '...', 'G-5', '...', 'D-5', '...', '...', '...'];
  const bass = ['C-3', '...', 'C-4', '...', 'C-3', '...', 'C-4', '...', 'A-2', '...', 'A-3', '...', 'A-2', '...', 'A-3', '...', 'F-2', '...', 'F-3', '...', 'F-2', '...', 'F-3', '...', 'G-2', '...', 'G-3', '...', 'G-2', '...', 'G-3', '...'];
  const drm = Array.from({ length: L }, (_, i) => (i % 8 === 0 ? 'BD ' : i % 8 === 4 ? 'SN ' : i % 2 === 0 ? 'HH ' : '...'));
  const pm = (s: string) => { if (s.startsWith('.')) return -1; const n = ['C-', 'C#', 'D-', 'D#', 'E-', 'F-', 'F#', 'G-', 'G#', 'A-', 'A#', 'B-'].indexOf(s.slice(0, 2)); return 12 * (Number(s[2]) + 1) + n; };
  const box = d.row('sd-tracker');
  const hx = (i: number) => i.toString(16).toUpperCase().padStart(2, '0');
  box.innerHTML = `<div class="tr-head"><span>ROW</span><span>CH1 PULSE</span><span>CH2 TRIANGLE</span><span>CH3 NOISE</span></div>` + Array.from({ length: L }, (_, i) => `<div class="tr-row${i % 4 === 0 ? ' beat' : ''}"><span>${hx(i)}</span><span>${lead[i]} 01 ${lead[i] === '...' ? '..' : '40'}</span><span>${bass[i]} 02 ${bass[i] === '...' ? '..' : '30'}</span><span>${drm[i]} 03</span></div>`).join('');
  const rows = [...box.querySelectorAll<HTMLElement>('.tr-row')];
  let bpm = 125;
  d.slider('Speed', { min: 80, max: 180, value: bpm, step: 1, fmt: (v) => `${v} BPM` }, (v) => { bpm = v; });
  const sq = (ac: AudioContext, out: AudioNode, m: number, t: number, dur: number, type: OscillatorType, v: number) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = mtof(m); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v * 0.7, t + 0.05); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02); };
  return {
    start(ac, out) {
      const c = clock(ac, { bpm: () => bpm }, (s, t, dur) => {
        const i = s % L;
        const lm = pm(lead[i]); if (lm > 0) sq(ac, out, lm, t, dur * 1.9, 'square', 0.09);
        const bm = pm(bass[i]); if (bm > 0) sq(ac, out, bm, t, dur * 1.9, 'triangle', 0.3);
        if (drm[i] !== '...') drum(ac, out, drm[i].startsWith('BD') ? 'kick' : drm[i].startsWith('SN') ? 'snare' : 'hat', t, 0.7);
        setTimeout(() => { rows.forEach((r, k) => r.classList.toggle('now', k === i)); const r = rows[i]; box.scrollTop = r.offsetTop - box.clientHeight / 2; }, Math.max(0, (t - ac.currentTime) * 1000));
      });
      return { stop() { c.stop(); rows.forEach((r) => r.classList.remove('now')); } };
    },
  };
};

export const looper: Factory = (d) => {
  const layers = [
    { name: 'Beat', on: false, play: (ac: AudioContext, o: AudioNode, i: number, t: number) => { if (i % 4 === 0) drum(ac, o, 'kick', t); if (i % 8 === 4) drum(ac, o, 'snare', t, 0.8); if (i % 2 === 0) drum(ac, o, 'hat', t, 0.4); } },
    { name: 'Bass', on: false, play: (ac: AudioContext, o: AudioNode, i: number, t: number, dur: number) => { if ([0, 3, 6, 10].includes(i % 16)) bassNote(ac, o, [33, 33, 36, 31][Math.floor(i / 4) % 4], t, dur * 2, 0.3); } },
    { name: 'Chords', on: false, play: (ac: AudioContext, o: AudioNode, i: number, t: number, dur: number) => { if (i % 16 === 0) [57, 60, 64].forEach((m) => keyNote(ac, o, m, t, dur * 14, 0.12)); if (i % 16 === 8) [55, 59, 62].forEach((m) => keyNote(ac, o, m, t, dur * 7, 0.1)); } },
    { name: 'Melody', on: false, play: (ac: AudioContext, o: AudioNode, i: number, t: number, dur: number) => { const m = [76, 0, 74, 72, 0, 69, 0, 72, 74, 0, 0, 72, 69, 0, 67, 0][i % 16]; if (m) pluckNote(ac, o, m, t, dur, 0.15); } },
  ];
  const queue: number[] = [];
  const box = d.row('sd-looper');
  const bar = document.createElement('div'); bar.className = 'lp-bar'; bar.innerHTML = '<i></i>';
  const render = () => {
    box.innerHTML = '';
    layers.forEach((l, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-chip lp-btn';
      const waiting = queue.includes(k);
      b.textContent = l.on ? `■ ${l.name}` : waiting ? `… ${l.name} (next bar)` : `+ ${l.name}`;
      b.setAttribute('aria-pressed', String(l.on));
      b.addEventListener('click', () => { if (!d.isPlaying) d.play(); if (l.on) l.on = false; else if (!waiting) queue.push(k); render(); });
      box.appendChild(b);
    });
    box.appendChild(bar);
  };
  render();
  d.button('Undo last layer', () => { const last = [...layers].reverse().find((l) => l.on); if (last) last.on = false; render(); });
  d.button('Clear', () => { layers.forEach((l) => (l.on = false)); queue.length = 0; render(); });
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'Add a layer and it comes in at the start of the next bar, in time: the way a looper pedal or a clip launcher works.'; d.ui.appendChild(hint);
  return {
    start(ac, out) {
      if (!layers.some((l) => l.on) && !queue.length) queue.push(0);
      render();
      const c = clock(ac, { bpm: () => 100 }, (s, t, dur) => {
        const i = s % 16;
        if (i === 0 && queue.length) { setTimeout(() => { queue.splice(0).forEach((k) => (layers[k].on = true)); render(); }, Math.max(0, (t - ac.currentTime) * 1000)); queue.forEach((k) => layers[k].play(ac, out, i, t, dur)); }
        layers.forEach((l) => l.on && l.play(ac, out, i, t, dur));
        setTimeout(() => { const el = bar.querySelector('i') as HTMLElement | null; if (el) el.style.width = `${((i + 1) / 16) * 100}%`; }, Math.max(0, (t - ac.currentTime) * 1000));
      });
      return { stop() { c.stop(); } };
    },
  };
};

export const toneGrid: Factory = (d) => {
  const W = 16, H = 8, scale = [0, 2, 4, 7, 9];
  const notes = Array.from({ length: H }, (_, r) => { const i = H - 1 - r; return 60 + scale[i % 5] + 12 * Math.floor(i / 5); });
  const on: boolean[][] = Array.from({ length: H }, () => Array(W).fill(false));
  [[7, 0], [5, 2], [4, 4], [2, 6], [3, 8], [5, 10], [6, 12], [4, 14]].forEach(([r, c]) => (on[r][c] = true));
  const box = d.row('sd-tgrid');
  const cells = on.map((row, r) => row.map((v, c) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tg'; b.setAttribute('aria-pressed', String(v)); b.setAttribute('aria-label', `Row ${r + 1}, step ${c + 1}`);
    b.addEventListener('click', () => { on[r][c] = !on[r][c]; b.setAttribute('aria-pressed', String(on[r][c])); if (!d.isPlaying) d.play(); });
    box.appendChild(b); return b;
  }));
  d.button('Clear', () => on.forEach((row, r) => row.forEach((_, c) => { on[r][c] = false; cells[r][c].setAttribute('aria-pressed', 'false'); })));
  d.button('Random', () => on.forEach((row, r) => row.forEach((_, c) => { on[r][c] = Math.random() < 0.12; cells[r][c].setAttribute('aria-pressed', String(on[r][c])); })));
  return {
    start(ac, out) {
      const rv = ac.createConvolver(); rv.buffer = impulse(ac, 2.5, 3); const wet = ac.createGain(); wet.gain.value = 0.4; rv.connect(wet).connect(out);
      const bus = ac.createGain(); bus.connect(out); bus.connect(rv);
      const c = clock(ac, { bpm: () => 120, div: 2 }, (s, t) => {
        const col = s % W;
        on.forEach((row, r) => { if (row[col]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = mtof(notes[r]); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7); o.connect(g).connect(bus); o.start(t); o.stop(t + 0.8); } });
        setTimeout(() => cells.forEach((row) => row.forEach((b, k) => b.classList.toggle('now', k === col))), Math.max(0, (t - ac.currentTime) * 1000));
      });
      return { stop() { c.stop(); cells.forEach((row) => row.forEach((b) => b.classList.remove('now'))); } };
    },
  };
};

export const generative: Factory = (d) => {
  // Eno-style: several short phrases, each looping at a different length, so they line up differently every time.
  const loops = [
    { m: 69, len: 17.8, at: 2 }, { m: 72, len: 21.3, at: 5 }, { m: 76, len: 19.6, at: 9.5 }, { m: 64, len: 23.1, at: 0.5 }, { m: 74, len: 25.7, at: 13 }, { m: 57, len: 29.3, at: 7 },
  ];
  let speed = 1;
  d.slider('Speed', { min: 0.5, max: 4, value: speed, step: 0.1, fmt: (v) => `${v.toFixed(1)}×` }, (v) => { speed = v; });
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(150, viz);
  let t0 = 0, now = 0;
  const flashes = new Map<number, number>();
  const draw = () => {
    const W = w(), H = 150, col = d.colors(), cx = W / 2, cy = H / 2;
    g.clearRect(0, 0, W, H);
    loops.forEach((l, i) => {
      const r = 18 + i * 10, a = ((now - l.at) / l.len) * Math.PI * 2 - Math.PI / 2;
      g.strokeStyle = col.grid; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      const f = flashes.get(i) ?? -9, lit = now - f < 1.2;
      g.fillStyle = lit ? col.acc : col.dim; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, lit ? 5 : 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = col.acc; g.beginPath(); g.arc(cx, cy - r, 1.5, 0, Math.PI * 2); g.fill();
    });
  };
  d.onFrame(draw); draw();
  return {
    start(ac, out) {
      const rv = ac.createConvolver(); rv.buffer = impulse(ac, 5, 2); const wet = ac.createGain(); wet.gain.value = 0.7; rv.connect(wet).connect(out);
      const bus = ac.createGain(); bus.gain.value = 0.8; bus.connect(out); bus.connect(rv);
      const next = loops.map((l) => l.at);
      t0 = ac.currentTime; let virt = 0, last = ac.currentTime;
      const id = setInterval(() => {
        const dt = ac.currentTime - last; last = ac.currentTime; virt += dt * speed * 2.5; now = virt;
        loops.forEach((l, i) => {
          if (virt >= next[i]) {
            next[i] += l.len; flashes.set(i, virt);
            const t = ac.currentTime + 0.02, o = ac.createOscillator(), o2 = ac.createOscillator(), gg = ac.createGain();
            o.frequency.value = mtof(l.m); o2.frequency.value = mtof(l.m) * 2.001; o2.type = 'sine';
            gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(0.12, t + 0.08); gg.gain.exponentialRampToValueAtTime(0.0001, t + 4);
            const g2 = ac.createGain(); g2.gain.value = 0.15; o2.connect(g2).connect(gg);
            o.connect(gg).connect(bus); o.start(t); o2.start(t); o.stop(t + 4.2); o2.stop(t + 4.2);
          }
        });
      }, 30);
      void t0;
      return { stop() { clearInterval(id); } };
    },
  };
};

/** A tiny pattern language: words are sounds, [ ] squeezes several into one step, ~ is a rest, *n repeats. */
const SOUNDS: Record<string, Kit | number> = { bd: 'kick', sd: 'snare', hh: 'hat', oh: 'openhat', cp: 'clap', lt: 'tom', c: 60, d: 62, e: 64, f: 65, g: 67, a: 69, b: 71 };
function parse(src: string): { ev: { s: string; at: number; len: number }[]; err?: string } {
  const toks = src.replace(/\[/g, ' [ ').replace(/\]/g, ' ] ').trim().split(/\s+/).filter(Boolean);
  let i = 0;
  const seq = (): any[] => { const out: any[] = []; while (i < toks.length && toks[i] !== ']') { const t = toks[i++]; if (t === '[') { out.push(seq()); i++; } else { const m = t.match(/^([a-z~]+\d?)(?:\*(\d))?$/); if (!m) throw new Error(`"${t}" isn't a sound I know`); const n = Number(m[2] || 1); out.push(n > 1 ? Array(n).fill(m[1]) : m[1]); } } return out; };
  try {
    const tree = seq();
    const ev: { s: string; at: number; len: number }[] = [];
    const walk = (n: any, at: number, len: number) => { if (Array.isArray(n)) n.forEach((k, j) => walk(k, at + (j * len) / n.length, len / n.length)); else if (n !== '~') { const base = n.replace(/\d$/, ''); if (!(base in SOUNDS)) throw new Error(`"${n}" isn't a sound I know`); ev.push({ s: n, at, len }); } };
    walk(tree, 0, 1);
    return { ev };
  } catch (e) { return { ev: [], err: (e as Error).message }; }
}
export const liveCode: Factory = (d) => {
  const wrap = d.row('sd-code');
  const ta = document.createElement('textarea');
  ta.value = 'bd [~ bd] sd [hh hh]'; ta.rows = 2; ta.spellcheck = false; ta.setAttribute('aria-label', 'Pattern code');
  const st = document.createElement('div'); st.className = 'sd-hint';
  const ex = document.createElement('div'); ex.className = 'sd-examples';
  ['bd sd bd sd', 'bd*2 [~ cp] bd [sd hh]', '[bd bd] [hh oh] [sd ~] hh*4', 'c e g [b c5]', 'bd [c e] sd [g ~ e]'].forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-chip mono'; b.textContent = x; b.addEventListener('click', () => { ta.value = x; update(); if (!d.isPlaying) d.play(); }); ex.appendChild(b); });
  wrap.append(ta, st);
  d.ui.appendChild(ex);
  let pat = parse(ta.value).ev;
  const update = () => { const r = parse(ta.value); if (r.err) { st.textContent = `Keeps playing the last pattern that worked: ${r.err}.`; st.classList.add('err'); } else { pat = r.ev; st.textContent = `${r.ev.length} events per cycle. Sounds: bd sd hh oh cp lt and notes c d e f g a b (c5 = an octave up). [ ] fits several into one step, ~ is a rest, *2 repeats.`; st.classList.remove('err'); } };
  ta.addEventListener('input', update); update();
  return {
    start(ac, out) {
      const cyc = 2; // seconds per cycle
      let n = Math.ceil(ac.currentTime / cyc);
      const id = setInterval(() => {
        while (n * cyc < ac.currentTime + 0.2) {
          const t0 = n * cyc;
          if (t0 >= ac.currentTime - 0.01) for (const e of pat) {
            const base = e.s.replace(/\d$/, ''), oct = /\d$/.test(e.s) ? Number(e.s.slice(-1)) - 4 : 0, s = SOUNDS[base];
            const t = t0 + e.at * cyc;
            if (typeof s === 'number') pluckNote(ac, out, s + oct * 12, t, e.len * cyc * 0.9, 0.25); else drum(ac, out, s, t);
          }
          n++;
        }
      }, 40);
      return { stop() { clearInterval(id); } };
    },
  };
};

export const webAudioCode: Factory = (d) => {
  const code = `const ac = new AudioContext();
const osc = ac.createOscillator();      // a sound source
const filter = ac.createBiquadFilter(); // a low-pass filter
const amp = ac.createGain();            // a volume control

osc.type = 'sawtooth';
osc.frequency.value = 110;              // A2
filter.frequency.value = 400;
amp.gain.value = 0.2;

// Wobble the filter with a slow oscillator (an LFO)
const lfo = ac.createOscillator();
const depth = ac.createGain();
lfo.frequency.value = 2;                // twice a second
depth.gain.value = 300;
lfo.connect(depth).connect(filter.frequency);

osc.connect(filter).connect(amp).connect(ac.destination);
osc.start(); lfo.start();`;
  const pre = document.createElement('pre'); pre.className = 'sd-pre'; pre.textContent = code; d.ui.insertBefore(pre, d.ui.firstChild);
  let lfoF = 2, cut = 400;
  let lfo: OscillatorNode | null = null, f: BiquadFilterNode | null = null;
  d.slider('lfo.frequency.value', { min: 0.1, max: 12, value: lfoF, step: 0.1, fmt: (v) => v.toFixed(1) }, (v) => { lfoF = v; if (lfo) glide(lfo.frequency, v, lfo.context); });
  d.slider('filter.frequency.value', { min: 100, max: 3000, value: cut, step: 10, fmt: (v) => String(Math.round(v)) }, (v) => { cut = v; if (f) glide(f.frequency, v, f.context); });
  return {
    start(ac, out) {
      const osc = ac.createOscillator(); f = ac.createBiquadFilter(); const amp = ac.createGain();
      osc.type = 'sawtooth'; osc.frequency.value = 110; f.frequency.value = cut; amp.gain.value = 0.2;
      lfo = ac.createOscillator(); const depth = ac.createGain(); lfo.frequency.value = lfoF; depth.gain.value = 300;
      lfo.connect(depth).connect(f.frequency);
      osc.connect(f).connect(amp).connect(out);
      osc.start(); lfo.start();
      return { stop() { osc.stop(); lfo!.stop(); lfo = null; f = null; } };
    },
  };
};

export const aiPipeline: Factory = (d) => {
  d.playBtn.hidden = true;
  const steps = [
    ['1 · Training', 'The model studies a very large collection of audio (and often text describing it). Who made that audio, and whether they agreed, is the big open question.'],
    ['2 · Your input', 'You give it a prompt ("warm lo-fi piano, rain"), a melody, a recording to transform, or a voice to convert.'],
    ['3 · Tokens or noise', 'The audio is turned into numbers the model can work with: compressed "audio tokens", or a noisy picture it learns to clean up (diffusion).'],
    ['4 · Generation', 'Step by step, the model predicts the next tokens, or removes the noise, guided by your input.'],
    ['5 · Back to sound', 'A decoder turns those numbers back into a waveform you can hear, edit and use (check the licence first).'],
  ];
  const box = d.row('sd-steps');
  let i = 0;
  const render = () => { box.innerHTML = steps.map(([t, x], k) => `<div class="st${k === i ? ' on' : ''}${k < i ? ' done' : ''}"><b>${t}</b>${k === i ? `<p>${x}</p>` : ''}</div>`).join(''); };
  render();
  const r = d.controls();
  d.button('← Back', () => { i = Math.max(0, i - 1); render(); }, r);
  d.button('Next step →', () => { i = Math.min(steps.length - 1, i + 1); render(); }, r);
  return { start() {} };
};

export { pct };
