// Instrument demos: playable synths and samplers, and drum machines.
import { type Factory, type Demo, glide, mtof, pct, hz, ms, clamp, clock, noise, impulse, scope } from './core';
import { drum, keyNote, voice, type Kit } from './sources';
import { ks } from './fx';

type Voice = { stop(t: number): void };
/** Keyboard-driven polyphony: `make(midi)` starts a voice; release stops it. */
function poly(d: Demo, make: (ac: AudioContext, out: AudioNode, midi: number) => Voice, base = 48) {
  let ctx: { ac: AudioContext; out: AudioNode } | null = null;
  const live = new Map<number, Voice>();
  d.keyboard((m, down) => {
    if (!ctx) return;
    if (down) { live.get(m)?.stop(ctx.ac.currentTime); live.set(m, make(ctx.ac, ctx.out, m)); }
    else { live.get(m)?.stop(ctx.ac.currentTime); live.delete(m); }
  }, base);
  return {
    start(ac: AudioContext, out: AudioNode) { ctx = { ac, out }; return { stop() { live.forEach((v) => v.stop(ac.currentTime)); live.clear(); ctx = null; } }; },
  };
}

export const synth: Factory = (d) => {
  let wave = (d.params.wave as OscillatorType) || 'sawtooth', cut = 1800, res = 6, atk = 0.01, rel = 0.3, envAmt = 0.6;
  const fs = new Set<BiquadFilterNode>();
  d.choice('Wave', ['Sine', 'Triangle', 'Square', 'Saw'], { sine: 'Sine', triangle: 'Triangle', square: 'Square', sawtooth: 'Saw', saw: 'Saw' }[wave as string] ?? 'Saw', (v) => { wave = ({ Sine: 'sine', Triangle: 'triangle', Square: 'square', Saw: 'sawtooth' } as const)[v as 'Sine']; });
  d.slider('Filter cutoff', { min: 0, max: 1, value: Math.log10(cut / 60) / Math.log10(250), step: 0.001, fmt: (v) => hz(60 * Math.pow(250, v)) }, (v) => { cut = 60 * Math.pow(250, v); fs.forEach((f) => glide(f.frequency, cut, f.context)); });
  d.slider('Resonance', { min: 0.5, max: 25, value: res, step: 0.1, fmt: (v) => v.toFixed(1) }, (v) => { res = v; fs.forEach((f) => glide(f.Q, v, f.context)); });
  d.slider('Filter envelope', { min: 0, max: 1, value: envAmt, fmt: pct }, (v) => { envAmt = v; });
  d.slider('Attack', { min: 0.002, max: 1.5, value: atk, step: 0.001, fmt: ms }, (v) => { atk = v; });
  d.slider('Release', { min: 0.02, max: 3, value: rel, step: 0.01, fmt: ms }, (v) => { rel = v; });
  const an = { node: null as AnalyserNode | null };
  const viz = d.row('sd-viz');
  const note = (ac: AudioContext, out: AudioNode, m: number, t = ac.currentTime) => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = wave; o.frequency.value = mtof(m);
    f.type = 'lowpass'; f.Q.value = res;
    f.frequency.setValueAtTime(cut, t); f.frequency.linearRampToValueAtTime(Math.min(18000, cut * (1 + envAmt * 8)), t + atk + 0.005); f.frequency.setTargetAtTime(cut, t + atk, 0.15);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3, t + atk); g.gain.setTargetAtTime(0.2, t + atk, 0.2);
    o.connect(f).connect(g).connect(out); o.start(t); fs.add(f);
    return { stop(at: number) { const s = Math.max(at, t + atk); g.gain.cancelScheduledValues(s); g.gain.setTargetAtTime(0, s, rel / 4); o.stop(s + rel * 2 + 0.1); setTimeout(() => fs.delete(f), (s - ac.currentTime + rel * 2) * 1000 + 200); } };
  };
  const kb = poly(d, note);
  let auto = true;
  d.toggle('Auto-play a phrase', true, (v) => { auto = v; });
  let drawn = false;
  return {
    start(ac, out) {
      an.node = ac.createAnalyser(); an.node.fftSize = 2048; an.node.connect(out);
      if (!drawn) { scope(d, an.node, 100, viz); drawn = true; }
      const p = kb.start(ac, an.node);
      const seq = [48, 55, 60, 63, 67, 63, 60, 55];
      const c = clock(ac, { bpm: () => 100, div: 2 }, (s, t, dur) => { if (auto) { const v = note(ac, an.node!, seq[s % 8], t); v.stop(t + dur * 0.8); } });
      return { stop() { p.stop(); c.stop(); } };
    },
  };
};

export const wavetable: Factory = (d) => {
  // 4 key waves; position morphs between neighbours (harmonic amplitudes interpolated).
  const N = 32;
  const tables = [
    (k: number) => (k === 1 ? 1 : 0), // sine
    (k: number) => (k % 2 ? 1 / (k * k) * (((k - 1) / 2) % 2 ? -1 : 1) : 0), // triangle
    (k: number) => 1 / k, // saw
    (k: number) => (k % 2 ? 1 / k : 0), // square
    (k: number) => (k === 1 ? 0.5 : k === 5 || k === 9 || k === 13 ? 0.8 / Math.sqrt(k) : 0.02), // vocal-ish formant
  ];
  let pos = 0, scan = 0.15;
  let oscs: OscillatorNode[] = [];
  let ctxRef: AudioContext | null = null;
  const harm = (p: number) => { const x = p * (tables.length - 1), i = Math.min(tables.length - 2, Math.floor(x)), f = x - i; const a = new Float32Array(N), b = new Float32Array(N); for (let k = 1; k < N; k++) b[k] = tables[i](k) * (1 - f) + tables[i + 1](k) * f; return { a, b }; };
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(110, viz);
  const draw = (p: number) => {
    const W = w(), H = 110, col = d.colors(), { b } = harm(p);
    g.clearRect(0, 0, W, H);
    // stacked "3D" frames behind
    for (let f = 4; f >= 0; f--) {
      const pp = clamp(p + (f - 2) * 0.08, 0, 1), hb = harm(pp).b;
      g.beginPath(); g.strokeStyle = f === 2 ? col.acc : col.grid; g.lineWidth = f === 2 ? 2.5 : 1;
      let mx = 0; const ys: number[] = [];
      for (let x = 0; x < 200; x++) { let y = 0; for (let k = 1; k < N; k++) y += hb[k] * Math.sin((2 * Math.PI * k * x) / 200); ys.push(y); mx = Math.max(mx, Math.abs(y)); }
      ys.forEach((y, x) => { const X = 20 + (x / 199) * (W - 80) + (f - 2) * 14, Y = H / 2 - (y / (mx || 1)) * (H / 2 - 14) - (f - 2) * 8; x ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.stroke();
    }
    void b;
  };
  draw(0);
  addEventListener('resize', () => draw(pos));
  const setWave = () => { if (!ctxRef) return; const { a, b } = harm(pos); const pw = ctxRef.createPeriodicWave(a, b); oscs.forEach((o) => o.setPeriodicWave(pw)); };
  const sl = d.slider('Wavetable position', { min: 0, max: 1, value: 0, step: 0.002, fmt: (v) => ['Sine', 'Triangle', 'Saw', 'Square', 'Vocal'][Math.round(v * 4)] + ` · ${pct(v)}` }, (v) => { pos = v; draw(v); setWave(); });
  d.slider('Auto-scan speed', { min: 0, max: 1, value: scan, fmt: (v) => (v < 0.01 ? 'Off' : pct(v)) }, (v) => { scan = v; });
  let t0 = 0;
  d.onFrame(() => { if (!d.isPlaying || scan < 0.01) return; t0 += scan * 0.01; sl.set((Math.sin(t0 * Math.PI) + 1) / 2); });
  const kb = poly(d, (ac, out, m) => {
    const o = ac.createOscillator(), g2 = ac.createGain();
    const { a, b } = harm(pos); o.setPeriodicWave(ac.createPeriodicWave(a, b)); o.frequency.value = mtof(m);
    g2.gain.setValueAtTime(0, ac.currentTime); g2.gain.linearRampToValueAtTime(0.25, ac.currentTime + 0.01);
    o.connect(g2).connect(out); o.start(); oscs.push(o);
    return { stop(t) { g2.gain.setTargetAtTime(0, t, 0.08); o.stop(t + 0.6); oscs = oscs.filter((x) => x !== o); } };
  });
  return {
    start(ac, out) {
      ctxRef = ac;
      const p = kb.start(ac, out);
      // A held drone chord so scanning is audible without playing.
      const drone = [36, 48, 55].map((m) => { const o = ac.createOscillator(), g2 = ac.createGain(); const { a, b } = harm(pos); o.setPeriodicWave(ac.createPeriodicWave(a, b)); o.frequency.value = mtof(m); g2.gain.value = 0; g2.gain.setTargetAtTime(0.12, ac.currentTime, 0.1); o.connect(g2).connect(out); o.start(); oscs.push(o); return { o, g2 }; });
      return { stop() { p.stop(); drone.forEach(({ o, g2 }) => { g2.gain.setTargetAtTime(0, ac.currentTime, 0.05); o.stop(ac.currentTime + 0.4); }); oscs = []; } };
    },
  };
};

export const analog: Factory = (d) => {
  let cut = 600, res = 12, detune = 12, envAmt = 0.7, accent = true;
  const fs = new Set<BiquadFilterNode>();
  d.slider('Cutoff', { min: 0, max: 1, value: Math.log10(cut / 60) / 2.3, step: 0.001, fmt: (v) => hz(60 * Math.pow(10, v * 2.3)) }, (v) => { cut = 60 * Math.pow(10, v * 2.3); });
  d.slider('Resonance', { min: 0.5, max: 28, value: res, step: 0.1, fmt: (v) => v.toFixed(1) }, (v) => { res = v; });
  d.slider('Envelope amount', { min: 0, max: 1, value: envAmt, fmt: pct }, (v) => { envAmt = v; });
  d.slider('Oscillator detune', { min: 0, max: 40, value: detune, step: 0.5, fmt: (v) => `${v.toFixed(1)} cents` }, (v) => { detune = v; });
  d.toggle('Accents', true, (v) => { accent = v; });
  const line = [36, 36, 48, 36, 39, 36, 43, 46, 36, 36, 48, 51, 36, 43, 41, 39];
  const slides = [3, 10];
  const viz = d.row('sd-viz');
  let drawn = false;
  return {
    start(ac, out) {
      const an = ac.createAnalyser(); an.fftSize = 2048; an.connect(out);
      if (!drawn) { scope(d, an, 90, viz); drawn = true; }
      const c = clock(ac, { bpm: () => 124 }, (s, t, dur) => {
        const i = s % 16, m = line[i];
        if (i === 7 || i === 14) return;
        const acc = accent && (i === 2 || i === 6 || i === 11);
        const o1 = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
        o1.type = o2.type = 'sawtooth'; o1.frequency.value = o2.frequency.value = mtof(m); o1.detune.value = -detune / 2; o2.detune.value = detune / 2;
        if (slides.includes(i)) { o1.frequency.setValueAtTime(mtof(line[i - 1]), t); o1.frequency.exponentialRampToValueAtTime(mtof(m), t + dur * 0.6); o2.frequency.setValueAtTime(mtof(line[i - 1]), t); o2.frequency.exponentialRampToValueAtTime(mtof(m), t + dur * 0.6); }
        f.type = 'lowpass'; f.Q.value = res;
        const peak = Math.min(16000, cut * (1 + envAmt * (acc ? 14 : 7)));
        f.frequency.setValueAtTime(peak, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, cut), t + dur * 1.6);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(acc ? 0.3 : 0.2, t + 0.004); g.gain.setTargetAtTime(0, t + dur * 0.85, 0.02);
        o1.connect(f); o2.connect(f); f.connect(g).connect(an);
        o1.start(t); o2.start(t); o1.stop(t + dur * 1.5); o2.stop(t + dur * 1.5); fs.add(f);
      });
      return { stop() { c.stop(); } };
    },
  };
};

export const fm: Factory = (d) => {
  let ratio = 3.5, index = 4, decay = 1.2;
  const presets: Record<string, [number, number, number]> = { Bell: [3.5, 6, 2.5], 'E-piano': [1, 2.5, 1.2], Bass: [0.5, 5, 0.4], Metallic: [1.41, 9, 1.5] };
  const sr = d.slider('Ratio (modulator ÷ carrier)', { min: 0.25, max: 8, value: ratio, step: 0.01, fmt: (v) => v.toFixed(2) }, (v) => { ratio = v; });
  const si = d.slider('Index (FM amount)', { min: 0, max: 12, value: index, step: 0.1, fmt: (v) => v.toFixed(1) }, (v) => { index = v; });
  const sd = d.slider('Decay', { min: 0.1, max: 4, value: decay, step: 0.05, fmt: ms }, (v) => { decay = v; });
  d.choice('Preset', Object.keys(presets), 'Bell', (v) => { const [r, i, dc] = presets[v]; sr?.set(r); si?.set(i); sd?.set(dc); });
  const play = (ac: AudioContext, out: AudioNode, m: number, t = ac.currentTime) => {
    const f = mtof(m), car = ac.createOscillator(), mod = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain();
    car.frequency.value = f; mod.frequency.value = f * ratio;
    mg.gain.setValueAtTime(f * index, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, f * index * 0.05), t + decay);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + decay * 1.5);
    mod.connect(mg).connect(car.frequency); car.connect(g).connect(out);
    car.start(t); mod.start(t); car.stop(t + decay * 1.6); mod.stop(t + decay * 1.6);
    return { stop(at: number) { g.gain.cancelScheduledValues(at); g.gain.setTargetAtTime(0, at, 0.15); } };
  };
  const kb = poly(d, play, 60);
  const viz = d.row('sd-viz');
  let drawn = false;
  return {
    start(ac, out) {
      const an = ac.createAnalyser(); an.fftSize = 8192; an.connect(out);
      if (!drawn) { import('./core').then((c) => c.spectrum(d, an, 100, viz)); drawn = true; }
      const p = kb.start(ac, an);
      const seq = [60, 67, 72, 64, 69, 76, 62, 67];
      const c = clock(ac, { bpm: () => 90, div: 1 }, (s, t) => { if (s % 2 === 0) play(ac, an, seq[(s / 2) % 8], t); });
      return { stop() { p.stop(); c.stop(); } };
    },
  };
};

export const additive: Factory = (d) => {
  const N = 16;
  const amps: number[] = Array.from({ length: N }, (_, i) => (i === 0 ? 1 : 0));
  const gains: GainNode[] = [];
  const box = d.row('sd-harm');
  const bars = amps.map((a, i) => {
    const b = document.createElement('input');
    b.type = 'range'; b.min = '0'; b.max = '1'; b.step = '0.01'; b.value = String(a);
    b.setAttribute('aria-label', `Harmonic ${i + 1}`);
    b.setAttribute('orient', 'vertical');
    b.addEventListener('input', () => { amps[i] = Number(b.value); if (gains[i]) glide(gains[i].gain, amps[i] * 0.15, gains[i].context); draw(); });
    const w = document.createElement('label'); w.className = 'sd-hbar'; w.append(b); const l = document.createElement('span'); l.textContent = String(i + 1); w.append(l);
    box.appendChild(w);
    return b;
  });
  const presets: Record<string, (k: number) => number> = { Sine: (k) => (k === 1 ? 1 : 0), Saw: (k) => 1 / k, Square: (k) => (k % 2 ? 1 / k : 0), Organ: (k) => ([1, 2, 3, 4, 6, 8].includes(k) ? 0.7 : 0), Hollow: (k) => (k % 2 ? 0.9 / Math.sqrt(k) : 0) };
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(90, viz);
  d.choice('Start from', Object.keys(presets), 'Sine', (v) => { bars.forEach((b, i) => { b.value = String(presets[v](i + 1)); b.dispatchEvent(new Event('input')); }); });
  function draw() {
    const W = w(), H = 90, col = d.colors(); g.clearRect(0, 0, W, H);
    let mx = 0; const ys: number[] = [];
    for (let x = 0; x < 300; x++) { let y = 0; for (let k = 0; k < N; k++) y += amps[k] * Math.sin((2 * Math.PI * (k + 1) * x) / 150); ys.push(y); mx = Math.max(mx, Math.abs(y)); }
    g.beginPath(); g.strokeStyle = col.acc; g.lineWidth = 2;
    ys.forEach((y, x) => { const X = (x / 299) * W, Y = H / 2 - (y / (mx || 1)) * (H / 2 - 8); x ? g.lineTo(X, Y) : g.moveTo(X, Y); });
    g.stroke();
  }
  draw();
  return {
    start(ac, out) {
      const f0 = mtof(45);
      const oscs = amps.map((a, i) => { const o = ac.createOscillator(), gg = ac.createGain(); o.frequency.value = f0 * (i + 1); gg.gain.value = a * 0.15; o.connect(gg).connect(out); o.start(); gains[i] = gg; return o; });
      return { stop() { oscs.forEach((o) => o.stop(ac.currentTime + 0.1)); gains.length = 0; } };
    },
  };
};

export const pluck: Factory = (d) => {
  let damp = 0.996, bright = 0.5;
  d.slider('Damping (string length of ring)', { min: 0.97, max: 0.9995, value: damp, step: 0.0005, fmt: (v) => (v > 0.998 ? 'Long ring' : v < 0.985 ? 'Muted' : 'Medium') }, (v) => { damp = v; });
  d.slider('Brightness (pick hardness)', { min: 0.05, max: 1, value: bright, step: 0.01, fmt: pct }, (v) => { bright = v; });
  const play = (ac: AudioContext, out: AudioNode, m: number, t = ac.currentTime) => {
    const s = ac.createBufferSource(); s.buffer = ks(ac, mtof(m), damp, bright, 3); const g = ac.createGain(); g.gain.value = 0.5;
    s.connect(g).connect(out); s.start(t);
    return { stop(at: number) { g.gain.setTargetAtTime(0, at + 0.4, 0.2); } };
  };
  const kb = poly(d, play, 48);
  return {
    start(ac, out) {
      const p = kb.start(ac, out);
      const seq = [40, 47, 52, 55, 59, 55, 52, 47];
      const c = clock(ac, { bpm: () => 96, div: 2 }, (s, t) => { play(ac, out, seq[s % 8] + (Math.floor(s / 8) % 2 ? 5 : 0), t); });
      return { stop() { p.stop(); c.stop(); } };
    },
  };
};

export const modular: Factory = (d) => {
  const cables: Record<string, boolean> = { 'LFO → Pitch': false, 'LFO → Filter': true, 'Envelope → Filter': true, 'Envelope → Amp': true, 'Noise → Filter': false };
  const n: Record<string, any> = {};
  const apply = () => {
    if (!n.ac) return;
    const ac = n.ac as AudioContext;
    glide(n.lfoPitch.gain, cables['LFO → Pitch'] ? 30 : 0, ac);
    glide(n.lfoFilt.gain, cables['LFO → Filter'] ? 900 : 0, ac);
    glide(n.noiseG.gain, cables['Noise → Filter'] ? 0.25 : 0, ac);
  };
  const viz = d.row('sd-patch');
  const render = () => {
    viz.innerHTML = '';
    for (const k of Object.keys(cables)) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-cable' + (cables[k] ? ' on' : ''); b.setAttribute('aria-pressed', String(cables[k]));
      const [a, z] = k.split(' → ');
      b.innerHTML = `<span class="jack"></span><span>${a}</span><span class="wire"></span><span>${z}</span><span class="jack"></span>`;
      b.addEventListener('click', () => { cables[k] = !cables[k]; render(); apply(); });
      viz.appendChild(b);
    }
  };
  render();
  let rate = 3;
  d.slider('LFO rate', { min: 0.1, max: 12, value: rate, step: 0.1, fmt: (v) => `${v.toFixed(1)} Hz` }, (v) => { rate = v; if (n.lfo) glide(n.lfo.frequency, v, n.ac); });
  return {
    start(ac, out) {
      n.ac = ac;
      const osc = ac.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = mtof(43);
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.Q.value = 8;
      const vca = ac.createGain(); vca.gain.value = 0;
      n.lfo = ac.createOscillator(); n.lfo.frequency.value = rate; n.lfo.type = 'triangle';
      n.lfoPitch = ac.createGain(); n.lfoFilt = ac.createGain(); n.noiseG = ac.createGain();
      n.lfo.connect(n.lfoPitch).connect(osc.detune); n.lfo.connect(n.lfoFilt).connect(f.frequency);
      const nz = noise(ac); nz.connect(n.noiseG).connect(f); nz.start();
      osc.connect(f).connect(vca).connect(out); osc.start(); n.lfo.start();
      apply();
      const seq = [43, 43, 55, 46, 43, 50, 48, 46];
      const c = clock(ac, { bpm: () => 110, div: 2 }, (s, t, dur) => {
        osc.frequency.setValueAtTime(mtof(seq[s % 8]), t);
        if (cables['Envelope → Amp']) { vca.gain.setValueAtTime(0.0001, t); vca.gain.exponentialRampToValueAtTime(0.3, t + 0.005); vca.gain.exponentialRampToValueAtTime(0.02, t + dur * 0.9); }
        else vca.gain.setTargetAtTime(0.2, t, 0.01);
        if (cables['Envelope → Filter']) { f.frequency.setValueAtTime(3000, t); f.frequency.setTargetAtTime(500, t, dur * 0.25); }
        else f.frequency.setTargetAtTime(900, t, 0.01);
      });
      return { stop() { c.stop(); osc.stop(); n.lfo.stop(); nz.stop(); n.ac = null; } };
    },
  };
};

export const velocity: Factory = (d) => {
  let layers = true, rr = true;
  d.toggle('Velocity layers', true, (v) => { layers = v; });
  d.toggle('Round-robin', true, (v) => { rr = v; });
  const viz = d.row('sd-vel');
  viz.innerHTML = Array.from({ length: 8 }, (_, i) => `<span style="height:${20 + i * 10}%"></span>`).join('');
  const marks = [...viz.children] as HTMLElement[];
  const hit = (ac: AudioContext, out: AudioNode, vel: number, t: number, variant: number) => {
    // A snare-like hit: soft hits are darker and shorter, not just quieter (that's what layers give you).
    const n = noise(ac), bp = ac.createBiquadFilter(), g = ac.createGain();
    const bright = layers ? 900 + vel * 5000 : 3500;
    bp.type = 'bandpass'; bp.frequency.value = bright * (rr ? 1 + (variant - 1.5) * 0.08 : 1); bp.Q.value = 0.8;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9 * vel, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + (layers ? 0.08 + vel * 0.15 : 0.18) * (rr ? 1 + (variant - 1.5) * 0.06 : 1));
    n.connect(bp).connect(g).connect(out); n.start(t, rr ? variant * 0.37 : 0); n.stop(t + 0.4);
    const o = ac.createOscillator(), og = ac.createGain(); o.frequency.setValueAtTime(layers ? 170 + vel * 60 : 200, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.05);
    og.gain.setValueAtTime(0.5 * vel, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(og).connect(out); o.start(t); o.stop(t + 0.15);
  };
  return {
    start(ac, out) {
      let v = 0;
      const c = clock(ac, { bpm: () => 100, div: 2 }, (s, t) => {
        const i = s % 8, vel = 0.12 + (i / 7) * 0.88;
        hit(ac, out, vel, t, v++ % 4);
        setTimeout(() => marks.forEach((m, k) => m.classList.toggle('on', k === i)), Math.max(0, (t - ac.currentTime) * 1000));
      });
      return { stop() { c.stop(); marks.forEach((m) => m.classList.remove('on')); } };
    },
  };
};

export const vowel: Factory = (d) => {
  let cur = 'a', auto = true, pitch = 57;
  let v: ReturnType<typeof voice> | null = null;
  let autoBtn: HTMLButtonElement | null = null, ready = false;
  d.choice('Vowel', ['a', 'e', 'i', 'o', 'u'], 'a', (x) => { cur = x; if (!ready) return; auto = false; autoBtn?.setAttribute('aria-pressed', 'false'); v?.vowel(x, v.src.context.currentTime, 0.05); });
  autoBtn = d.toggle('Sing them in turn', true, (x) => { auto = x; });
  ready = true;
  d.slider('Pitch', { min: 45, max: 69, value: pitch, step: 1, fmt: (x) => ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][x % 12] + Math.floor(x / 12 - 1) }, (x) => { pitch = x; v && glide(v.src.frequency, mtof(x), v.src.context, 0.05); });
  return {
    start(ac, out) {
      v = voice(ac, out, pitch, cur); v.gain.gain.setTargetAtTime(0.25, ac.currentTime, 0.05);
      const vs = ['a', 'e', 'i', 'o', 'u'];
      const c = clock(ac, { bpm: () => 70, div: 1 }, (s, t) => { if (auto) v!.vowel(vs[s % 5], t, 0.06); });
      return { stop() { c.stop(); v!.stop(ac.currentTime); v = null; } };
    },
  };
};

/** A short sung-and-played phrase rendered offline, for the sampler and granular demos. */
let phraseP: Promise<AudioBuffer> | null = null;
export function phrase(sr: number) {
  if (!phraseP) {
    const oc = new OfflineAudioContext(2, Math.floor(sr * 4.8), sr);
    const bus = oc.createGain(); bus.connect(oc.destination);
    const notes = [[57, 'a'], [60, 'o'], [64, 'e'], [62, 'a'], [60, 'i'], [59, 'o'], [57, 'u'], [55, 'a']] as const;
    const v = voice(oc, bus, 57, 'a');
    notes.forEach(([m, vw], i) => { const t = 0.1 + i * 0.55; v.src.frequency.setTargetAtTime(mtof(m), t, 0.03); v.vowel(vw, t); v.gain.gain.setTargetAtTime(0.35, t, 0.02); v.gain.gain.setTargetAtTime(0.05, t + 0.45, 0.03); });
    v.stop(4.6);
    [[45, 48, 52], [41, 45, 48], [43, 47, 50]].forEach((ch, i) => ch.forEach((m) => keyNote(oc, bus, m, 0.1 + i * 1.5, 1.3, 0.12)));
    const rv = oc.createConvolver(); rv.buffer = impulse(oc, 1.5, 3); const rg = oc.createGain(); rg.gain.value = 0.3; bus.connect(rv).connect(rg).connect(oc.destination);
    phraseP = oc.startRendering();
  }
  return phraseP;
}

function waveform(d: Demo, buf: AudioBuffer, h: number, parent: HTMLElement) {
  const cv = d.canvas(h, parent);
  const draw = (marks: { x0: number; x1: number; on?: boolean }[] = [], cursor?: number) => {
    const W = cv.w(), col = d.colors(), data = buf.getChannelData(0);
    cv.g.clearRect(0, 0, W, h);
    marks.forEach((m) => { cv.g.fillStyle = m.on ? col.acc + '55' : col.acc + '1a'; cv.g.fillRect(m.x0 * W, 0, (m.x1 - m.x0) * W, h); });
    cv.g.fillStyle = col.ink + 'aa';
    const step = Math.ceil(data.length / W);
    for (let x = 0; x < W; x++) { let mx = 0; for (let i = x * step; i < (x + 1) * step && i < data.length; i += 8) mx = Math.max(mx, Math.abs(data[i])); const y = mx * (h / 2 - 4); cv.g.fillRect(x, h / 2 - y, 1, y * 2 || 1); }
    if (cursor !== undefined) { cv.g.fillStyle = col.acc; cv.g.fillRect(cursor * W - 1, 0, 2, h); }
  };
  return { draw, c: cv.c };
}

export const sampler: Factory = (d) => {
  let rate = 1, rev = false;
  const viz = d.row('sd-viz');
  const pads = d.row('sd-pads');
  d.slider('Pitch / speed', { min: -12, max: 12, value: 0, step: 1, fmt: (v) => `${v > 0 ? '+' : ''}${v} semitones` }, (v) => { rate = Math.pow(2, v / 12); });
  d.toggle('Reverse', false, (v) => { rev = v; });
  let buf: AudioBuffer | null = null, rbuf: AudioBuffer | null = null, wf: ReturnType<typeof waveform> | null = null, ctx: { ac: AudioContext; out: AudioNode } | null = null;
  const N = 8;
  let lit = -1;
  const redraw = () => wf?.draw(Array.from({ length: N }, (_, i) => ({ x0: i / N, x1: (i + 1) / N, on: i === lit })));
  const fire = (i: number) => {
    if (!d.isPlaying) d.play();
    if (!ctx || !buf) return;
    const { ac, out } = ctx, len = buf.duration / N;
    const s = ac.createBufferSource(); s.buffer = rev ? rbuf : buf; s.playbackRate.value = rate;
    const g = ac.createGain(); g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(0.9, ac.currentTime + 0.005); g.gain.setValueAtTime(0.9, ac.currentTime + len / rate - 0.02); g.gain.linearRampToValueAtTime(0, ac.currentTime + len / rate);
    s.connect(g).connect(out); s.start(ac.currentTime, rev ? buf.duration - (i + 1) * len : i * len, len);
    lit = i; redraw(); setTimeout(() => { if (lit === i) { lit = -1; redraw(); } }, (len / rate) * 1000);
  };
  for (let i = 0; i < N; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-pad'; b.textContent = String(i + 1); b.setAttribute('aria-label', `Play slice ${i + 1}`); b.addEventListener('pointerdown', (e) => { e.preventDefault(); fire(i); }); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(i); } }); pads.appendChild(b); }
  let seqOn = true;
  d.toggle('Play a pattern', true, (v) => { seqOn = v; });
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'The phrase is cut into 8 slices. Tap the pads to play them in any order.'; d.ui.appendChild(hint);
  phrase(48000).then((b) => { buf = b; rbuf = reverse(b); wf = waveform(d, b, 80, viz); redraw(); });
  return {
    start(ac, out) {
      ctx = { ac, out };
      const pat = [0, 1, 1, 4, 0, 6, 3, 7];
      const c = clock(ac, { bpm: () => 100, div: 2 }, (s, t) => { if (seqOn) setTimeout(() => fire(pat[s % 8]), Math.max(0, (t - ac.currentTime) * 1000)); });
      return { stop() { c.stop(); ctx = null; } };
    },
  };
};

function reverse(b: AudioBuffer) {
  const r = new AudioBuffer({ length: b.length, numberOfChannels: b.numberOfChannels, sampleRate: b.sampleRate });
  for (let c = 0; c < b.numberOfChannels; c++) { const s = b.getChannelData(c), dd = r.getChannelData(c); for (let i = 0; i < s.length; i++) dd[i] = s[s.length - 1 - i]; }
  return r;
}

/** Granular engine, shared by `granular` and `freeze`. */
function grains(d: Demo, freezeMode: boolean) {
  let size = freezeMode ? 0.12 : 0.08, dens = freezeMode ? 30 : 18, pos = 0.3, spray = freezeMode ? 0.04 : 0.1, pitchJ = 0, frozen = false, moving = !freezeMode;
  const viz = d.row('sd-viz');
  let buf: AudioBuffer | null = null, wf: ReturnType<typeof waveform> | null = null;
  const posSl = d.slider('Position in the sound', { min: 0, max: 1, value: pos, step: 0.001, fmt: pct }, (v) => { pos = v; });
  d.slider('Grain size', { min: 0.01, max: 0.4, value: size, step: 0.005, fmt: ms }, (v) => { size = v; });
  d.slider('Density', { min: 2, max: 60, value: dens, step: 1, fmt: (v) => `${v} grains/s` }, (v) => { dens = v; });
  d.slider(freezeMode ? 'Smear' : 'Spray (randomness)', { min: 0, max: 0.4, value: spray, step: 0.005, fmt: pct }, (v) => { spray = v; });
  if (!freezeMode) d.slider('Pitch scatter', { min: 0, max: 12, value: 0, step: 1, fmt: (v) => `±${v} st` }, (v) => { pitchJ = v; });
  if (freezeMode) {
    d.toggle('Freeze', false, (v) => { frozen = v; });
  } else d.toggle('Move through the sound', true, (v) => { moving = v; });
  let at = pos;
  phrase(48000).then((b) => { buf = b; wf = waveform(d, b, 70, viz); wf.draw(); });
  d.onFrame(() => wf?.draw([{ x0: clamp(at - spray, 0, 1), x1: clamp(at + spray + size / 4.8, 0, 1) }], at));
  return {
    start(ac: AudioContext, out: AudioNode) {
      const bus = ac.createGain(); bus.gain.value = 0.7; bus.connect(out);
      // In freeze mode the phrase plays normally until frozen.
      let src: AudioBufferSourceNode | null = null, srcG: GainNode | null = null, t0 = ac.currentTime;
      if (freezeMode && buf) { src = ac.createBufferSource(); src.buffer = buf; src.loop = true; srcG = ac.createGain(); src.connect(srcG).connect(out); src.start(); }
      let next = ac.currentTime;
      const id = setInterval(() => {
        if (!buf) return;
        if (freezeMode) {
          if (!frozen) { at = ((ac.currentTime - t0) % buf.duration) / buf.duration; srcG && glide(srcG.gain, 1, ac); }
          else srcG && glide(srcG.gain, 0, ac);
          if (!frozen) { next = ac.currentTime + 0.05; return; }
        } else if (moving) { pos = (pos + 0.0016) % 1; at = pos; posSl.input.value = String(pos); } else at = pos;
        while (next < ac.currentTime + 0.1) {
          const s = ac.createBufferSource(); s.buffer = buf;
          const st = pitchJ ? Math.round((Math.random() * 2 - 1) * pitchJ) : 0;
          s.playbackRate.value = Math.pow(2, st / 12);
          const g = ac.createGain();
          const off = clamp(at + (Math.random() * 2 - 1) * spray, 0, 0.98) * buf.duration;
          g.gain.setValueAtTime(0, next); g.gain.linearRampToValueAtTime(0.35, next + size / 2); g.gain.linearRampToValueAtTime(0, next + size);
          const p = ac.createStereoPanner(); p.pan.value = Math.random() * 1.2 - 0.6;
          s.connect(g).connect(p).connect(bus); s.start(next, off, size + 0.01);
          next += 1 / dens;
        }
      }, 20);
      return { stop() { clearInterval(id); src?.stop(); } };
    },
  };
}
export const granular: Factory = (d) => grains(d, false);
export const freeze: Factory = (d) => grains(d, true);

const PRESETS: Record<string, Record<Kit, number[]>> = {
  house: { kick: [0, 4, 8, 12], snare: [], clap: [4, 12], hat: [2, 6, 10, 14], openhat: [], tom: [] },
  hiphop: { kick: [0, 7, 10], snare: [4, 12], clap: [], hat: [0, 2, 4, 6, 8, 10, 12, 14], openhat: [], tom: [] },
  breakbeat: { kick: [0, 10], snare: [4, 12, 15], clap: [], hat: [0, 2, 4, 6, 8, 10, 12, 14], openhat: [7], tom: [] },
  techno: { kick: [0, 4, 8, 12], snare: [], clap: [], hat: [2, 6, 10, 14], openhat: [2, 10], tom: [7, 15] },
};
export const drumMachine: Factory = (d) => {
  const rows: Kit[] = ['kick', 'snare', 'clap', 'hat', 'openhat', 'tom'];
  const names: Record<Kit, string> = { kick: 'Kick', snare: 'Snare', clap: 'Clap', hat: 'Hat', openhat: 'Open hat', tom: 'Tom' };
  const grid: Record<Kit, boolean[]> = Object.fromEntries(rows.map((r) => [r, Array(16).fill(false)])) as any;
  let bpm = 110, swing = 0;
  const box = d.row('sd-grid');
  const cells: HTMLButtonElement[][] = rows.map((r) => {
    const l = document.createElement('span'); l.className = 'sd-glab'; l.textContent = names[r]; box.appendChild(l);
    return Array.from({ length: 16 }, (_, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-cell' + (i % 4 === 0 ? ' beat' : '');
      b.setAttribute('aria-label', `${names[r]}, step ${i + 1}`);
      b.addEventListener('click', () => { grid[r][i] = !grid[r][i]; b.setAttribute('aria-pressed', String(grid[r][i])); });
      box.appendChild(b); return b;
    });
  });
  const load = (p: string) => rows.forEach((r, k) => grid[r].forEach((_, i) => { grid[r][i] = PRESETS[p][r].includes(i); cells[k][i].setAttribute('aria-pressed', String(grid[r][i])); }));
  const pname = (d.params.preset && PRESETS[d.params.preset]) ? d.params.preset : 'house';
  d.choice('Pattern', ['House', 'Hip-hop', 'Breakbeat', 'Techno', 'Clear'], { house: 'House', hiphop: 'Hip-hop', breakbeat: 'Breakbeat', techno: 'Techno' }[pname]!, (v) => { if (v === 'Clear') rows.forEach((r, k) => grid[r].forEach((_, i) => { grid[r][i] = false; cells[k][i].setAttribute('aria-pressed', 'false'); })); else load({ House: 'house', 'Hip-hop': 'hiphop', Breakbeat: 'breakbeat', Techno: 'techno' }[v]!); });
  d.slider('Tempo', { min: 70, max: 160, value: bpm, step: 1, fmt: (v) => `${v} BPM` }, (v) => { bpm = v; });
  d.slider('Swing', { min: 0, max: 0.6, value: swing, step: 0.01, fmt: pct }, (v) => { swing = v; });
  let col = -1;
  const mark = (i: number) => { cells.forEach((row) => row.forEach((c, k) => c.classList.toggle('now', k === i))); col = i; };
  return {
    start(ac, out) {
      const c = clock(ac, { bpm: () => bpm, swing: () => swing }, (s, t) => {
        const i = s % 16;
        rows.forEach((r) => grid[r][i] && drum(ac, out, r, t, i % 4 === 0 ? 1 : 0.8));
        setTimeout(() => mark(i), Math.max(0, (t - ac.currentTime) * 1000));
      });
      return { stop() { c.stop(); mark(-1); void col; } };
    },
  };
};

export const kickSynth: Factory = (d) => {
  let start = 160, end = 48, drop = 0.06, decay = 0.5, click = 0.4, drive = 1;
  d.slider('Start pitch', { min: 60, max: 400, value: start, step: 1, fmt: hz }, (v) => { start = v; });
  d.slider('End pitch (body)', { min: 30, max: 200, value: end, step: 1, fmt: hz }, (v) => { end = v; });
  d.slider('Pitch drop time', { min: 0.005, max: 0.3, value: drop, step: 0.001, fmt: ms }, (v) => { drop = v; });
  d.slider('Decay (length)', { min: 0.05, max: 2.5, value: decay, step: 0.01, fmt: ms }, (v) => { decay = v; });
  d.slider('Click', { min: 0, max: 1, value: click, fmt: pct }, (v) => { click = v; });
  d.slider('Drive', { min: 1, max: 10, value: drive, step: 0.1, fmt: (v) => `${v.toFixed(1)}×` }, (v) => { drive = v; });
  d.choice('Try', ['Tight', '808 boom', 'Tom', 'Zap'], 'Tight', (v) => {
    const p = { Tight: [160, 48, 0.06, 0.5, 0.4, 1], '808 boom': [120, 42, 0.12, 1.8, 0.1, 1.4], Tom: [260, 140, 0.15, 0.45, 0.2, 1], Zap: [1200, 60, 0.03, 0.3, 0, 2] }[v]!;
    [start, end, drop, decay, click, drive] = p;
    d.ui.querySelectorAll<HTMLInputElement>('input[type=range]').forEach((inp, i) => { if (i < 6) { inp.value = String(p[i]); inp.dispatchEvent(new Event('input')); } });
  });
  const viz = d.row('sd-viz');
  let drawn = false;
  return {
    start(ac, out) {
      const an = ac.createAnalyser(); an.fftSize = 2048; an.connect(out);
      if (!drawn) { scope(d, an, 90, viz); drawn = true; }
      const c = clock(ac, { bpm: () => 100, div: 1 }, (_, t) => {
        const o = ac.createOscillator(), g = ac.createGain(), ws = ac.createWaveShaper(), pre = ac.createGain();
        o.frequency.setValueAtTime(start, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + drop);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        pre.gain.value = drive; ws.curve = new Float32Array(Array.from({ length: 1024 }, (_, i) => Math.tanh(((i / 1023) * 2 - 1) * 1.2)));
        o.connect(g).connect(pre).connect(ws).connect(an); o.start(t); o.stop(t + decay + 0.05);
        if (click > 0) { const n = noise(ac), hp = ac.createBiquadFilter(), cg = ac.createGain(); hp.type = 'highpass'; hp.frequency.value = 2500; cg.gain.setValueAtTime(click * 0.6, t); cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.012); n.connect(hp).connect(cg).connect(an); n.start(t); n.stop(t + 0.03); }
      });
      return { stop() { c.stop(); } };
    },
  };
};

export const layers: Factory = (d) => {
  const on = { Attack: true, Body: true, Air: true, Sub: false };
  (Object.keys(on) as (keyof typeof on)[]).forEach((k) => d.toggle(k === 'Attack' ? 'Attack (sampled-style transient)' : k === 'Body' ? 'Body (synth pad)' : k === 'Air' ? 'Air (filtered noise)' : 'Sub (sine)', on[k], (v) => { on[k] = v; }));
  const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  return {
    start(ac, out) {
      const c = clock(ac, { bpm: () => 90, div: 1 }, (s, t, dur) => {
        if (s % 2) return;
        const ch = chords[(s / 2) % 4], len = dur * 2;
        ch.forEach((m) => {
          if (on.Attack) { const b = ks(ac, mtof(m + 12), 0.99, 0.9, 0.6); const bs = ac.createBufferSource(); bs.buffer = b; const g = ac.createGain(); g.gain.value = 0.35; bs.connect(g).connect(out); bs.start(t); }
          if (on.Body) { const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = o2.type = 'sawtooth'; o.frequency.value = o2.frequency.value = mtof(m); o2.detune.value = 9; f.type = 'lowpass'; f.frequency.value = 1400; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.3); g.gain.setTargetAtTime(0, t + len * 0.9, 0.15); o.connect(f); o2.connect(f); f.connect(g).connect(out); o.start(t); o2.start(t); o.stop(t + len + 0.8); o2.stop(t + len + 0.8); }
        });
        if (on.Air) { const n = noise(ac), bp = ac.createBiquadFilter(), g = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 6000; bp.Q.value = 0.7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.08, t + 0.5); g.gain.setTargetAtTime(0, t + len * 0.9, 0.2); n.connect(bp).connect(g).connect(out); n.start(t); n.stop(t + len + 1); }
        if (on.Sub) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = mtof(ch[0] - 24); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3, t + 0.02); g.gain.setTargetAtTime(0, t + len * 0.9, 0.1); o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.5); }
      });
      return { stop() { c.stop(); } };
    },
  };
};

export const chaos: Factory = (d) => {
  let amt = 0.4, fbAmt = 0.6;
  d.slider('Chaos', { min: 0, max: 1, value: amt, fmt: pct }, (v) => { amt = v; });
  d.slider('Feedback', { min: 0, max: 0.95, value: fbAmt, fmt: pct }, (v) => { fbAmt = v; });
  const viz = d.row('sd-viz');
  let drawn = false;
  return {
    start(ac, out) {
      const an = ac.createAnalyser(); an.fftSize = 2048; an.connect(out);
      if (!drawn) { scope(d, an, 90, viz); drawn = true; }
      // Two oscillators cross-modulating each other through a feedback delay, nudged by a logistic map.
      const a = ac.createOscillator(), b = ac.createOscillator(), ag = ac.createGain(), bg = ac.createGain();
      a.frequency.value = 110; b.frequency.value = 173;
      a.connect(ag).connect(b.frequency); b.connect(bg).connect(a.frequency);
      const dl = ac.createDelay(1), fb = ac.createGain(), f = ac.createBiquadFilter(), o = ac.createGain();
      f.type = 'bandpass'; f.Q.value = 4; o.gain.value = 0.18;
      a.connect(f); f.connect(dl).connect(fb).connect(f); f.connect(o).connect(an);
      a.start(); b.start();
      let x = 0.4;
      const id = setInterval(() => {
        const r = 3.5 + amt * 0.5; x = r * x * (1 - x);
        const t = ac.currentTime;
        ag.gain.setTargetAtTime(amt * 400 * x, t, 0.05); bg.gain.setTargetAtTime(amt * 300 * (1 - x), t, 0.05);
        f.frequency.setTargetAtTime(200 + x * 3000, t, 0.08);
        dl.delayTime.setTargetAtTime(0.02 + x * 0.25 * amt, t, 0.1);
        fb.gain.setTargetAtTime(fbAmt, t, 0.05);
        if (Math.random() < amt * 0.3) b.frequency.setTargetAtTime(60 + Math.random() * 600, t, 0.02);
      }, 120);
      return { stop() { clearInterval(id); a.stop(); b.stop(); } };
    },
  };
};
