// Sound demos for the shelf guides: everything is synthesised live with Web Audio, no files.
// One AudioContext for the page, created on the first Play (browsers require a click). Only one demo
// plays at a time. Every demo goes through a master gain and a limiter so nothing gets painfully loud.

export type Params = Record<string, string>;
export interface Playing { stop(): void }
export interface Engine { start(ac: AudioContext, out: AudioNode): Playing | void | Promise<Playing | void>; }
export type Factory = (d: Demo) => Engine;

let ac: AudioContext | null = null;
let master: GainNode;
let current: Demo | null = null;

export function audio(): { ac: AudioContext; out: GainNode } {
  if (!ac) {
    ac = new AudioContext({ latencyHint: 'interactive' });
    master = ac.createGain();
    master.gain.value = 0.8;
    const lim = ac.createDynamicsCompressor();
    lim.threshold.value = -6; lim.knee.value = 4; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.15;
    master.connect(lim).connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return { ac, out: master };
}

/** UI + lifecycle for one demo box. Engines build their controls with these helpers. */
export class Demo {
  root: HTMLElement;
  ui: HTMLElement;
  params: Params;
  accent: string;
  playBtn: HTMLButtonElement;
  engine!: Engine;
  playing: Playing | null = null;
  out: GainNode | null = null;
  private frames: (() => void)[] = [];
  private raf = 0;

  constructor(root: HTMLElement) {
    this.root = root;
    this.ui = root.querySelector('[data-ui]')!;
    this.params = JSON.parse(root.dataset.params || '{}');
    this.accent = getComputedStyle(root).getPropertyValue('--acc').trim() || '#B79CFF';
    this.playBtn = root.querySelector('[data-play]')!;
    this.playBtn.addEventListener('click', () => (this.playing ? this.stop() : this.play()));
  }

  get isPlaying() { return !!this.playing; }

  play() {
    if (current && current !== this) current.stop();
    const { ac, out } = audio();
    this.out = ac.createGain();
    this.out.connect(out);
    const p = this.engine.start(ac, this.out);
    if (p instanceof Promise) {
      // Async engines (AudioWorklet setup): stop() before they're ready cancels them.
      let real: Playing | void, dead = false;
      this.playing = { stop() { dead = true; real?.stop(); } };
      p.then((r) => { real = r; if (dead) r?.stop(); });
    } else this.playing = p || { stop() {} };
    current = this;
    this.root.classList.add('on');
    this.playBtn.setAttribute('aria-pressed', 'true');
    this.playBtn.querySelector('[data-label]')!.textContent = 'Stop';
    this.loop();
  }

  stop() {
    if (!this.playing) return;
    const out = this.out!;
    try { this.playing.stop(); } catch {}
    this.playing = null;
    if (current === this) current = null;
    const t = ac!.currentTime;
    out.gain.setTargetAtTime(0, t, 0.03);
    setTimeout(() => out.disconnect(), 400);
    this.root.classList.remove('on');
    this.playBtn.setAttribute('aria-pressed', 'false');
    this.playBtn.querySelector('[data-label]')!.textContent = 'Play';
    cancelAnimationFrame(this.raf);
    this.frames.forEach((f) => f());
  }

  /** Called every animation frame while playing (and once after stop). */
  onFrame(f: () => void) { this.frames.push(f); }
  private loop = () => {
    this.frames.forEach((f) => f());
    if (this.playing) this.raf = requestAnimationFrame(this.loop);
  };

  // ---- controls ----
  row(cls = 'sd-row') {
    const el = document.createElement('div');
    el.className = cls;
    this.ui.appendChild(el);
    return el;
  }

  slider(label: string, o: { min: number; max: number; value: number; step?: number; fmt?: (v: number) => string; parent?: HTMLElement }, on: (v: number) => void) {
    const wrap = document.createElement('label');
    wrap.className = 'sd-slider';
    const top = document.createElement('span');
    top.className = 'sd-sl-top';
    const name = document.createElement('span');
    name.textContent = label;
    const val = document.createElement('span');
    val.className = 'sd-val';
    top.append(name, val);
    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(o.min); input.max = String(o.max); input.step = String(o.step ?? (o.max - o.min) / 100); input.value = String(o.value);
    const fmt = o.fmt ?? ((v: number) => v.toFixed(2));
    const set = () => { const v = Number(input.value); val.textContent = fmt(v); on(v); };
    input.addEventListener('input', set);
    wrap.append(top, input);
    (o.parent ?? this.controls()).appendChild(wrap);
    val.textContent = fmt(o.value);
    on(o.value);
    return { input, set: (v: number) => { input.value = String(v); set(); } };
  }

  /** A row of mutually exclusive buttons. */
  choice(label: string, options: string[], value: string, on: (v: string) => void, parent?: HTMLElement) {
    const g = document.createElement('div');
    g.className = 'sd-choice';
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', label);
    if (label) { const l = document.createElement('span'); l.className = 'sd-lab'; l.textContent = label; g.appendChild(l); }
    const btns = options.map((o) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = o; b.className = 'sd-chip';
      b.setAttribute('aria-pressed', String(o === value));
      b.addEventListener('click', () => { btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); on(o); });
      g.appendChild(b);
      return b;
    });
    (parent ?? this.controls()).appendChild(g);
    on(value);
    return g;
  }

  /** An on/off button. */
  toggle(label: string, value: boolean, on: (v: boolean) => void, parent?: HTMLElement) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sd-chip sd-toggle'; b.textContent = label;
    b.setAttribute('aria-pressed', String(value));
    b.addEventListener('click', () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); on(v); });
    (parent ?? this.controls()).appendChild(b);
    on(value);
    return b;
  }

  button(label: string, on: () => void, parent?: HTMLElement) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sd-chip'; b.textContent = label;
    b.addEventListener('click', on);
    (parent ?? this.controls()).appendChild(b);
    return b;
  }

  private ctl: HTMLElement | null = null;
  controls() {
    if (!this.ctl) this.ctl = this.row('sd-controls');
    return this.ctl;
  }

  /** A canvas that keeps its pixel size in step with its CSS size. */
  canvas(h = 140, parent?: HTMLElement) {
    const c = document.createElement('canvas');
    c.className = 'sd-canvas';
    c.style.height = `${h}px`;
    (parent ?? this.ui).insertBefore(c, parent ? null : this.ctl);
    const g = c.getContext('2d')!;
    const fit = () => {
      const r = window.devicePixelRatio || 1;
      c.width = Math.max(1, Math.round(c.clientWidth * r));
      c.height = Math.round(h * r);
      g.setTransform(r, 0, 0, r, 0, 0);
    };
    fit();
    new ResizeObserver(fit).observe(c);
    return { c, g, w: () => c.clientWidth, h: () => h };
  }

  colors() {
    const cs = getComputedStyle(this.root);
    return { acc: this.accent, ink: cs.getPropertyValue('--text').trim() || '#E6EAF2', dim: cs.getPropertyValue('--text-4').trim() || '#6B7487', grid: cs.getPropertyValue('--border-2').trim() || '#232A36' };
  }

  /** On-screen keyboard (one octave and a bit, from C3 by default). Computer keys A W S E D F T G Y H U J K play too. */
  keyboard(on: (midi: number, down: boolean) => void, base = 48, count = 13) {
    const kb = this.row('sd-keys');
    const black = [1, 3, 6, 8, 10];
    const keys = 'awsedftgyhujk';
    const held = new Set<number>();
    const press = (m: number, d: boolean, el?: HTMLElement) => {
      if (d === held.has(m)) return;
      d ? held.add(m) : held.delete(m);
      el?.classList.toggle('down', d);
      if (d && !this.playing) this.play();
      on(m, d);
    };
    const els: HTMLElement[] = [];
    for (let i = 0; i < count; i++) {
      const m = base + i;
      const k = document.createElement('button');
      k.type = 'button';
      k.className = black.includes(m % 12) ? 'k b' : 'k w';
      k.setAttribute('aria-label', `Note ${['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][m % 12]}`);
      k.addEventListener('pointerdown', (e) => { e.preventDefault(); k.setPointerCapture(e.pointerId); press(m, true, k); });
      const up = () => press(m, false, k);
      k.addEventListener('pointerup', up);
      k.addEventListener('pointercancel', up);
      k.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); press(m, true, k); } });
      k.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') press(m, false, k); });
      kb.appendChild(k);
      els.push(k);
    }
    const inView = () => { const r = kb.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
    addEventListener('keydown', (e) => {
      const i = keys.indexOf(e.key.toLowerCase());
      if (i < 0 || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !inView() || (e.target as HTMLElement).closest('input,textarea')) return;
      press(base + i, true, els[i]);
    });
    addEventListener('keyup', (e) => { const i = keys.indexOf(e.key.toLowerCase()); if (i >= 0) press(base + i, false, els[i]); });
    const hint = document.createElement('p');
    hint.className = 'sd-hint';
    hint.textContent = 'Click the keys, or type A W S E D F T G Y H U J K on a keyboard.';
    this.ui.appendChild(hint);
    return kb;
  }
}

// ---- small DSP helpers shared by engines ----
export const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const pct = (v: number) => `${Math.round(v * 100)}%`;
export const hz = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)} kHz` : `${Math.round(v)} Hz`);
export const ms = (v: number) => (v >= 1 ? `${v.toFixed(2)} s` : `${Math.round(v * 1000)} ms`);
export const db = (v: number) => `${v > 0 ? '+' : ''}${v.toFixed(1)} dB`;

/** Smoothly set an AudioParam. */
export function glide(p: AudioParam, v: number, ac: BaseAudioContext, t = 0.02) {
  p.cancelScheduledValues(ac.currentTime);
  p.setTargetAtTime(v, ac.currentTime, t);
}

/** A steady step clock with look-ahead scheduling. `tick(step, time)` fires once per step. */
export function clock(ac: AudioContext, o: { bpm: () => number; div?: number; swing?: () => number }, tick: (step: number, t: number, dur: number) => void) {
  let step = 0;
  let next = ac.currentTime + 0.06;
  const div = o.div ?? 4; // steps per beat
  const id = setInterval(() => {
    while (next < ac.currentTime + 0.12) {
      const dur = 60 / o.bpm() / div;
      const sw = o.swing ? o.swing() : 0;
      const t = next + (step % 2 === 1 ? sw * dur * 0.5 : 0);
      tick(step, t, dur);
      next += dur;
      step++;
    }
  }, 25);
  return { stop: () => clearInterval(id), get step() { return step; } };
}

let noiseBuf: AudioBuffer | null = null;
export function noise(ac: BaseAudioContext) {
  if (!noiseBuf || noiseBuf.sampleRate !== ac.sampleRate) {
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ac.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  return s;
}

/** A reverb impulse response: decaying stereo noise. */
export function impulse(ac: BaseAudioContext, seconds: number, decay = 3, pre = 0) {
  const len = Math.max(1, Math.floor(ac.sampleRate * (seconds + pre)));
  const b = ac.createBuffer(2, len, ac.sampleRate);
  const p = Math.floor(pre * ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = p; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - (i - p) / (len - p), decay);
  }
  return b;
}

/** Waveshaper curves. */
export function curve(kind: 'soft' | 'hard' | 'fold' | 'tube', drive: number) {
  const n = 2048;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    const y = x * drive;
    c[i] = kind === 'soft' ? Math.tanh(y) / Math.tanh(Math.max(1, drive))
      : kind === 'hard' ? clamp(y, -1, 1)
      : kind === 'fold' ? Math.sin(y * Math.PI / 2)
      : (y >= 0 ? Math.tanh(y) : Math.tanh(y * 0.6) / 0.8) / Math.tanh(Math.max(1, drive));
  }
  return c;
}

/** Draws a time-domain scope from an analyser. */
export function scope(d: Demo, an: AnalyserNode, h = 120, parent?: HTMLElement) {
  const { g, w } = d.canvas(h, parent);
  const buf = new Float32Array(an.fftSize);
  const draw = () => {
    const W = w(), col = d.colors();
    g.clearRect(0, 0, W, h);
    g.strokeStyle = col.grid; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, h / 2); g.lineTo(W, h / 2); g.stroke();
    if (!d.isPlaying) return;
    an.getFloatTimeDomainData(buf);
    // Trigger on a rising zero crossing so the wave stands still.
    let s = 0;
    for (let i = 1; i < buf.length / 2; i++) if (buf[i - 1] < 0 && buf[i] >= 0) { s = i; break; }
    const n = Math.min(buf.length - s, 1024);
    g.strokeStyle = col.acc; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * W, y = h / 2 - buf[s + i] * (h / 2 - 6);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  };
  d.onFrame(draw);
  draw();
}

/** Draws a log-frequency spectrum from an analyser. */
export function spectrum(d: Demo, an: AnalyserNode, h = 130, parent?: HTMLElement) {
  const { g, w } = d.canvas(h, parent);
  const buf = new Float32Array(an.frequencyBinCount);
  const sr = an.context.sampleRate;
  const fx = (f: number, W: number) => (Math.log10(f / 20) / Math.log10(20000 / 20)) * W;
  const draw = () => {
    const W = w(), col = d.colors();
    g.clearRect(0, 0, W, h);
    g.fillStyle = col.dim; g.font = '11px ui-monospace, monospace';
    g.strokeStyle = col.grid; g.lineWidth = 1;
    for (const f of [50, 100, 200, 500, 1000, 2000, 5000, 10000]) {
      const x = fx(f, W);
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h - 14); g.stroke();
      g.fillText(f >= 1000 ? `${f / 1000}k` : String(f), x + 2, h - 3);
    }
    if (!d.isPlaying) return;
    an.getFloatFrequencyData(buf);
    g.beginPath();
    g.moveTo(0, h - 14);
    for (let i = 1; i < buf.length; i++) {
      const f = (i * sr) / an.fftSize;
      if (f < 20) continue;
      if (f > 20000) break;
      const y = (h - 14) * (1 - clamp((buf[i] + 100) / 90, 0, 1));
      g.lineTo(fx(f, W), y);
    }
    g.lineTo(W, h - 14);
    g.closePath();
    g.fillStyle = col.acc + '40';
    g.fill();
    g.strokeStyle = col.acc; g.lineWidth = 1.5; g.stroke();
  };
  d.onFrame(draw);
  draw();
}
