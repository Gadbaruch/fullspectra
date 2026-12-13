// Effect demos: a loop goes through the effect; "Effect" switches it in and out to compare.
import { type Factory, type Demo, glide, impulse, curve, scope, spectrum, pct, hz, ms, db, clamp, noise, mtof } from './core';
import { sourcePicker, voice } from './sources';

/** input → (dry | effect) → out, with an on/off switch that crossfades. */
function bypass(d: Demo, label = 'Effect on') {
  let on = true;
  let nodes: { ac: BaseAudioContext; dry: GainNode; wet: GainNode } | null = null;
  const apply = () => { if (nodes) { glide(nodes.dry.gain, on ? 0 : 1, nodes.ac); glide(nodes.wet.gain, on ? 1 : 0, nodes.ac); } };
  d.toggle(label, true, (v) => { on = v; apply(); });
  return {
    build(ac: BaseAudioContext, input: AudioNode, fx: (into: AudioNode) => AudioNode, out: AudioNode) {
      const dry = ac.createGain(), wet = ac.createGain();
      input.connect(dry).connect(out);
      fx(input).connect(wet).connect(out);
      nodes = { ac, dry, wet };
      dry.gain.value = on ? 0 : 1; wet.gain.value = on ? 1 : 0;
    },
  };
}

export const reverb: Factory = (d) => {
  const src = sourcePicker(d, ['drums', 'keys', 'voice'], 'drums');
  const by = bypass(d, 'Reverb on');
  let size = 2.2, pre = 0.02, mix = 0.45;
  let conv: ConvolverNode | null = null, wet: GainNode | null = null, dry: GainNode | null = null, delay: DelayNode | null = null;
  let t: ReturnType<typeof setTimeout>;
  const rebuild = () => { clearTimeout(t); t = setTimeout(() => { if (conv) conv.buffer = impulse(conv.context, size, 2.5); }, 120); };
  d.slider('Size / decay', { min: 0.2, max: 6, value: size, step: 0.1, fmt: (v) => `${v.toFixed(1)} s` }, (v) => { size = v; rebuild(); });
  d.slider('Pre-delay', { min: 0, max: 0.15, value: pre, step: 0.005, fmt: ms }, (v) => { pre = v; if (delay) glide(delay.delayTime, v, delay.context); });
  d.slider('Mix', { min: 0, max: 1, value: mix, fmt: pct }, (v) => { mix = v; if (wet && dry) { glide(wet.gain, v * 1.6, wet.context); glide(dry.gain, 1 - v * 0.6, dry.context); } });
  return {
    start(ac, out) {
      const input = ac.createGain();
      by.build(ac, input, (i) => {
        const o = ac.createGain();
        dry = ac.createGain(); wet = ac.createGain(); delay = ac.createDelay(1); conv = ac.createConvolver();
        dry.gain.value = 1 - mix * 0.6; wet.gain.value = mix * 1.6; delay.delayTime.value = pre;
        conv.buffer = impulse(ac, size, 2.5);
        i.connect(dry).connect(o);
        i.connect(delay).connect(conv).connect(wet).connect(o);
        return o;
      }, out);
      return src.start(input);
    },
  };
};

export const delay: Factory = (d) => {
  const src = sourcePicker(d, ['drums', 'keys', 'voice'], 'keys', 100);
  const by = bypass(d, 'Delay on');
  const beat = 60 / 100;
  const times: Record<string, number> = { '1/16': beat / 4, '1/8': beat / 2, 'Dotted 1/8': beat * 0.75, '1/4': beat, 'Slapback': 0.09 };
  let time = times['Dotted 1/8'], fb = 0.45, mix = 0.5, tone = 3500;
  let dl: DelayNode | null = null, fbg: GainNode | null = null, wet: GainNode | null = null, lp: BiquadFilterNode | null = null;
  d.choice('Time', Object.keys(times), 'Dotted 1/8', (v) => { time = times[v]; if (dl) glide(dl.delayTime, time, dl.context, 0.05); });
  d.slider('Feedback (repeats)', { min: 0, max: 0.9, value: fb, fmt: pct }, (v) => { fb = v; if (fbg) glide(fbg.gain, v, fbg.context); });
  d.slider('Tone (tape-dark ↔ bright)', { min: 600, max: 12000, value: tone, step: 50, fmt: hz }, (v) => { tone = v; if (lp) glide(lp.frequency, v, lp.context); });
  d.slider('Mix', { min: 0, max: 1, value: mix, fmt: pct }, (v) => { mix = v; if (wet) glide(wet.gain, v, wet.context); });
  return {
    start(ac, out) {
      const input = ac.createGain();
      by.build(ac, input, (i) => {
        const o = ac.createGain();
        dl = ac.createDelay(2); fbg = ac.createGain(); wet = ac.createGain(); lp = ac.createBiquadFilter();
        dl.delayTime.value = time; fbg.gain.value = fb; wet.gain.value = mix; lp.type = 'lowpass'; lp.frequency.value = tone;
        i.connect(o);
        i.connect(dl); dl.connect(lp).connect(fbg).connect(dl); lp.connect(wet).connect(o);
        return o;
      }, out);
      return src.start(input);
    },
  };
};

export const distortion: Factory = (d) => {
  const src = sourcePicker(d, ['bass', 'keys', 'drums'], 'bass');
  const by = bypass(d, 'Distortion on');
  let kind: 'soft' | 'hard' | 'fold' = 'soft', drive = 4, tone = 5000;
  let ws: WaveShaperNode | null = null, pre: GainNode | null = null, lp: BiquadFilterNode | null = null, comp: GainNode | null = null;
  const set = () => { if (ws) ws.curve = curve(kind, 1); if (pre) glide(pre.gain, drive, pre.context); if (comp) glide(comp.gain, 0.9 / Math.pow(drive, 0.45), comp.context); };
  d.choice('Type', ['Soft clip', 'Hard clip', 'Wavefold'], 'Soft clip', (v) => { kind = v === 'Soft clip' ? 'soft' : v === 'Hard clip' ? 'hard' : 'fold'; set(); });
  d.slider('Drive', { min: 1, max: 30, value: drive, step: 0.1, fmt: (v) => `${v.toFixed(1)}×` }, (v) => { drive = v; set(); });
  d.slider('Tone', { min: 500, max: 12000, value: tone, step: 50, fmt: hz }, (v) => { tone = v; if (lp) glide(lp.frequency, v, lp.context); });
  let an: AnalyserNode | null = null;
  const holder = d.row('sd-viz');
  let drawn = false;
  return {
    start(ac, out) {
      const input = ac.createGain();
      an = ac.createAnalyser(); an.fftSize = 2048;
      if (!drawn) { scope(d, an, 110, holder); drawn = true; }
      by.build(ac, input, (i) => {
        pre = ac.createGain(); ws = ac.createWaveShaper(); ws.oversample = '4x'; lp = ac.createBiquadFilter(); comp = ac.createGain();
        lp.type = 'lowpass'; lp.frequency.value = tone; set();
        return i.connect(pre).connect(ws).connect(lp).connect(comp);
      }, an);
      an.connect(out);
      return src.start(input);
    },
  };
};

export const amp: Factory = (d) => {
  let gain = 8, bass = 0, mid = 2, treble = 3, cab = true, cabNode: { on: (v: boolean) => void } | null = null;
  let pre: GainNode | null = null, b: BiquadFilterNode | null = null, m: BiquadFilterNode | null = null, tr: BiquadFilterNode | null = null, lvl: GainNode | null = null;
  d.slider('Gain', { min: 1, max: 40, value: gain, step: 0.5, fmt: (v) => v < 4 ? `${v.toFixed(1)} · clean` : v < 14 ? `${v.toFixed(1)} · crunch` : `${v.toFixed(1)} · high gain` }, (v) => { gain = v; if (pre) glide(pre.gain, v, pre.context); if (lvl) glide(lvl.gain, 0.6 / Math.pow(v, 0.4), lvl.context); });
  d.slider('Bass', { min: -12, max: 12, value: bass, step: 0.5, fmt: db }, (v) => { bass = v; if (b) glide(b.gain, v, b.context); });
  d.slider('Mid', { min: -12, max: 12, value: mid, step: 0.5, fmt: db }, (v) => { mid = v; if (m) glide(m.gain, v, m.context); });
  d.slider('Treble', { min: -12, max: 12, value: treble, step: 0.5, fmt: db }, (v) => { treble = v; if (tr) glide(tr.gain, v, tr.context); });
  d.toggle('Speaker cabinet', true, (v) => { cab = v; cabNode?.on(v); });
  const riff = [40, 40, 47, 40, 52, 40, 50, 47, 40, 40, 47, 40, 45, 43, 42, 43];
  return {
    start(ac, out) {
      pre = ac.createGain(); pre.gain.value = gain;
      const ws = ac.createWaveShaper(); ws.curve = curve('tube', 1); ws.oversample = '4x';
      b = ac.createBiquadFilter(); b.type = 'lowshelf'; b.frequency.value = 120; b.gain.value = bass;
      m = ac.createBiquadFilter(); m.type = 'peaking'; m.frequency.value = 800; m.Q.value = 0.8; m.gain.value = mid;
      tr = ac.createBiquadFilter(); tr.type = 'highshelf'; tr.frequency.value = 3000; tr.gain.value = treble;
      lvl = ac.createGain(); lvl.gain.value = 0.6 / Math.pow(gain, 0.4);
      // Cabinet: a 4×12-ish band-limit with a resonance; bypassing it shows why amp sims need one (fizz).
      const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 80;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cab ? 4200 : 20000; lp.Q.value = 1.2;
      const res = ac.createBiquadFilter(); res.type = 'peaking'; res.frequency.value = 110; res.gain.value = cab ? 4 : 0;
      cabNode = { on: (v) => { glide(lp.frequency, v ? 4200 : 20000, ac); glide(res.gain, v ? 4 : 0, ac); } };
      const tone = ac.createBiquadFilter(); tone.type = 'highpass'; tone.frequency.value = 90; // pre-drive tightening
      const input = ac.createGain();
      input.connect(tone).connect(pre).connect(ws).connect(b).connect(m).connect(tr).connect(hp).connect(lp).connect(res).connect(lvl).connect(out);
      let s = 0;
      const id = setInterval(() => {}, 1000);
      // Guitar-ish pluck: Karplus-Strong buffer per note, cached.
      const cache = new Map<number, AudioBuffer>();
      const string = (midi: number) => {
        if (!cache.has(midi)) cache.set(midi, ks(ac, mtof(midi), 0.996, 0.5, 1.2));
        return cache.get(midi)!;
      };
      const beat = 60 / 120 / 2;
      let next = ac.currentTime + 0.05;
      const tick = setInterval(() => {
        while (next < ac.currentTime + 0.12) {
          const n = riff[s % 16];
          const pc = (s % 16 === 0 || s % 16 === 8);
          for (const iv of pc ? [0, 7, 12] : [0]) {
            const bs = ac.createBufferSource(); bs.buffer = string(n + iv);
            const g = ac.createGain(); g.gain.setValueAtTime(0.5, next); g.gain.setTargetAtTime(0, next + beat * (pc ? 3.5 : 0.9), 0.03);
            bs.connect(g).connect(input); bs.start(next + iv * 0.002); bs.stop(next + 2);
          }
          next += beat; s++;
        }
      }, 25);
      return { stop() { clearInterval(tick); clearInterval(id); } };
    },
  };
};

/** Karplus-Strong plucked string rendered into a buffer. */
export function ks(ac: BaseAudioContext, f: number, damp = 0.996, bright = 0.5, secs = 1.5) {
  const sr = ac.sampleRate, len = Math.floor(sr * secs), b = ac.createBuffer(1, len, sr), out = b.getChannelData(0);
  const N = Math.max(2, Math.round(sr / f));
  const line = new Float32Array(N);
  let prevN = 0;
  for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; prevN = prevN + bright * (r - prevN); line[i] = prevN; }
  let p = 0, last = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[p];
    const avg = damp * (bright * cur + (1 - bright) * 0.5 * (cur + last));
    out[i] = cur;
    line[p] = avg;
    last = cur;
    p = (p + 1) % N;
  }
  return b;
}

export const compressor: Factory = (d) => {
  const src = sourcePicker(d, ['drums', 'voice', 'bass'], 'drums');
  const by = bypass(d, 'Compressor on');
  let th = -28, ratio = 6, atk = 0.01, rel = 0.15, make = 8;
  let c: DynamicsCompressorNode | null = null, mg: GainNode | null = null;
  d.slider('Threshold', { min: -60, max: 0, value: th, step: 0.5, fmt: db }, (v) => { th = v; if (c) glide(c.threshold, v, c.context); });
  d.slider('Ratio', { min: 1, max: 20, value: ratio, step: 0.5, fmt: (v) => `${v.toFixed(1)} : 1` }, (v) => { ratio = v; if (c) glide(c.ratio, v, c.context); });
  d.slider('Attack', { min: 0.001, max: 0.1, value: atk, step: 0.001, fmt: ms }, (v) => { atk = v; if (c) c.attack.value = v; });
  d.slider('Release', { min: 0.02, max: 0.8, value: rel, step: 0.01, fmt: ms }, (v) => { rel = v; if (c) c.release.value = v; });
  d.slider('Make-up gain', { min: 0, max: 24, value: make, step: 0.5, fmt: db }, (v) => { make = v; if (mg) glide(mg.gain, Math.pow(10, v / 20), mg.context); });
  const meter = d.row('sd-meter');
  meter.innerHTML = '<span class="sd-lab">Gain reduction</span><span class="sd-bar"><span data-gr></span></span><span class="sd-val" data-grv>0.0 dB</span>';
  const bar = meter.querySelector<HTMLElement>('[data-gr]')!, val = meter.querySelector<HTMLElement>('[data-grv]')!;
  d.onFrame(() => { const r = c && d.isPlaying ? c.reduction : 0; bar.style.width = `${clamp(-r / 24, 0, 1) * 100}%`; val.textContent = `${r.toFixed(1)} dB`; });
  return {
    start(ac, out) {
      const input = ac.createGain();
      by.build(ac, input, (i) => {
        c = ac.createDynamicsCompressor(); mg = ac.createGain();
        c.threshold.value = th; c.ratio.value = ratio; c.attack.value = atk; c.release.value = rel; c.knee.value = 3;
        mg.gain.value = Math.pow(10, make / 20);
        return i.connect(c).connect(mg);
      }, out);
      return src.start(input);
    },
  };
};

export const eq: Factory = (d) => {
  const src = sourcePicker(d, ['drums', 'keys', 'noise', 'mix'], 'mix');
  const by = bypass(d, 'EQ on');
  const types: Record<string, BiquadFilterType> = { 'Low-pass': 'lowpass', 'High-pass': 'highpass', 'Band-pass': 'bandpass', Bell: 'peaking', 'Low shelf': 'lowshelf', 'High shelf': 'highshelf', Notch: 'notch' };
  let type: BiquadFilterType = 'lowpass', f = 900, q = 2, gain = 9;
  let bq: BiquadFilterNode | null = null;
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(130, viz);
  const draw = () => {
    const W = w(), H = 130, col = d.colors();
    g.clearRect(0, 0, W, H);
    const fx = (x: number) => 20 * Math.pow(1000, x / W);
    g.strokeStyle = col.grid; g.lineWidth = 1; g.fillStyle = col.dim; g.font = '11px ui-monospace, monospace';
    for (const fr of [50, 100, 200, 500, 1000, 2000, 5000, 10000]) { const x = (Math.log10(fr / 20) / 3) * W; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H - 14); g.stroke(); g.fillText(fr >= 1000 ? `${fr / 1000}k` : String(fr), x + 2, H - 3); }
    const mid = (H - 14) / 2; g.beginPath(); g.moveTo(0, mid); g.lineTo(W, mid); g.stroke();
    const tmp = new BiquadFilterNode(new OfflineAudioContext(1, 1, 44100), { type, frequency: f, Q: q, gain });
    const n = Math.max(2, Math.floor(W)), fr = new Float32Array(n), mag = new Float32Array(n), ph = new Float32Array(n);
    for (let i = 0; i < n; i++) fr[i] = fx(i);
    tmp.getFrequencyResponse(fr, mag, ph);
    g.beginPath();
    for (let i = 0; i < n; i++) { const dbv = 20 * Math.log10(Math.max(mag[i], 1e-4)); const y = mid - clamp(dbv, -24, 24) * (mid / 24); i ? g.lineTo(i, y) : g.moveTo(i, y); }
    g.strokeStyle = col.acc; g.lineWidth = 2.5; g.stroke();
  };
  draw();
  addEventListener('resize', draw);
  const set = () => { if (bq) { bq.type = type; glide(bq.frequency, f, bq.context); glide(bq.Q, q, bq.context); glide(bq.gain, gain, bq.context); } draw(); };
  d.choice('Type', Object.keys(types), 'Low-pass', (v) => { type = types[v]; set(); });
  d.slider('Frequency', { min: 0, max: 1, value: Math.log10(f / 20) / 3, step: 0.001, fmt: (v) => hz(20 * Math.pow(1000, v)) }, (v) => { f = 20 * Math.pow(1000, v); set(); });
  d.slider('Q (width / resonance)', { min: 0.3, max: 15, value: q, step: 0.1, fmt: (v) => v.toFixed(1) }, (v) => { q = v; set(); });
  d.slider('Gain (bell & shelves)', { min: -18, max: 18, value: gain, step: 0.5, fmt: db }, (v) => { gain = v; set(); });
  let an: AnalyserNode | null = null, sp = false;
  return {
    start(ac, out) {
      const input = ac.createGain();
      an = ac.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = 0.8;
      if (!sp) { spectrum(d, an, 90, viz); sp = true; }
      by.build(ac, input, (i) => { bq = ac.createBiquadFilter(); bq.type = type; bq.frequency.value = f; bq.Q.value = q; bq.gain.value = gain; return i.connect(bq); }, an);
      an.connect(out);
      return src.start(input);
    },
  };
};

export const modulation: Factory = (d) => {
  const src = sourcePicker(d, ['keys', 'pluck', 'drums', 'voice'], 'keys');
  let mode = 'Chorus', rate = 0.8, depth = 0.6;
  let rebuild: (() => void) | null = null;
  d.choice('Effect', ['Off', 'Chorus', 'Flanger', 'Phaser', 'Tremolo', 'Vibrato'], mode, (v) => { mode = v; rebuild?.(); });
  let lfo: OscillatorNode | null = null, lg: GainNode | null = null, base = 0;
  d.slider('Rate', { min: 0.05, max: 8, value: rate, step: 0.05, fmt: (v) => `${v.toFixed(2)} Hz` }, (v) => { rate = v; if (lfo) glide(lfo.frequency, v, lfo.context); });
  d.slider('Depth', { min: 0, max: 1, value: depth, fmt: pct }, (v) => { depth = v; if (lg) glide(lg.gain, base * v, lg.context); });
  return {
    start(ac, out) {
      const input = ac.createGain();
      let parts: AudioNode[] = [];
      rebuild = () => {
        parts.forEach((p) => { try { p.disconnect(); } catch {} if (p instanceof OscillatorNode) p.stop(); });
        input.disconnect(); parts = [];
        const o = ac.createGain(); parts.push(o); o.connect(out);
        lfo = ac.createOscillator(); lfo.frequency.value = rate; lg = ac.createGain(); lfo.connect(lg); parts.push(lfo, lg); lfo.start();
        if (mode === 'Off') { input.connect(o); base = 0; return; }
        if (mode === 'Chorus' || mode === 'Flanger' || mode === 'Vibrato') {
          const dl = ac.createDelay(0.1); parts.push(dl);
          const centre = mode === 'Chorus' ? 0.02 : mode === 'Flanger' ? 0.003 : 0.006;
          base = mode === 'Chorus' ? 0.006 : mode === 'Flanger' ? 0.0028 : 0.004;
          dl.delayTime.value = centre; lg.gain.value = base * depth; lg.connect(dl.delayTime);
          const wet = ac.createGain(); wet.gain.value = mode === 'Vibrato' ? 1 : 0.7; parts.push(wet);
          input.connect(dl).connect(wet).connect(o);
          if (mode !== 'Vibrato') input.connect(o);
          if (mode === 'Flanger') { const fb = ac.createGain(); fb.gain.value = 0.7; parts.push(fb); dl.connect(fb).connect(dl); }
        } else if (mode === 'Phaser') {
          base = 1200;
          let last: AudioNode = input;
          for (let i = 0; i < 6; i++) { const ap = ac.createBiquadFilter(); ap.type = 'allpass'; ap.frequency.value = 1400; ap.Q.value = 0.6; lg.connect(ap.frequency); last.connect(ap); last = ap; parts.push(ap); }
          lg.gain.value = base * depth;
          const fb = ac.createGain(); fb.gain.value = 0.5; parts.push(fb);
          last.connect(o); input.connect(o);
        } else {
          base = 0.5;
          const t = ac.createGain(); t.gain.value = 0.5; lg.gain.value = base * depth; lg.connect(t.gain); parts.push(t);
          input.connect(t).connect(o);
        }
      };
      rebuild();
      const l = src.start(input);
      return { stop() { l.stop(); parts.forEach((p) => p instanceof OscillatorNode && p.stop()); rebuild = null; } };
    },
  };
};

export const stereo: Factory = (d) => {
  const src = sourcePicker(d, ['mix', 'keys', 'drums'], 'mix');
  let pan = 0, width = 1;
  let p: StereoPannerNode | null = null, sideG: GainNode | null = null;
  d.slider('Pan', { min: -1, max: 1, value: 0, step: 0.01, fmt: (v) => Math.abs(v) < 0.02 ? 'Centre' : `${Math.round(Math.abs(v) * 100)} ${v < 0 ? 'L' : 'R'}` }, (v) => { pan = v; if (p) glide(p.pan, v, p.context); });
  d.slider('Width', { min: 0, max: 2, value: 1, step: 0.01, fmt: (v) => v < 0.02 ? 'Mono' : `${Math.round(v * 100)}%` }, (v) => { width = v; if (sideG) glide(sideG.gain, v, sideG.context); });
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(170, viz);
  let aL: AnalyserNode | null = null, aR: AnalyserNode | null = null;
  const bl = new Float32Array(1024), br = new Float32Array(1024);
  const draw = () => {
    const W = w(), H = 170, col = d.colors(), cx = W / 2, cy = H / 2, r = H / 2 - 12;
    g.clearRect(0, 0, W, H);
    g.strokeStyle = col.grid; g.lineWidth = 1;
    g.beginPath(); g.moveTo(cx - r, cy); g.lineTo(cx + r, cy); g.moveTo(cx, cy - r); g.lineTo(cx, cy + r); g.stroke();
    g.fillStyle = col.dim; g.font = '11px ui-monospace, monospace'; g.fillText('L', cx - r - 2, cy - 6); g.fillText('R', cx + r - 6, cy - 6); g.fillText('MONO', cx + 4, 12);
    if (!aL || !aR || !d.isPlaying) return;
    aL.getFloatTimeDomainData(bl); aR.getFloatTimeDomainData(br);
    g.fillStyle = col.acc;
    for (let i = 0; i < 1024; i += 2) { const m = (bl[i] + br[i]) / 2, s = (bl[i] - br[i]) / 2; g.fillRect(cx - s * r * 1.6, cy - m * r * 1.6, 1.6, 1.6); }
  };
  d.onFrame(draw); draw();
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'A vertical line is mono; the wider the cloud, the wider the stereo. Use headphones.'; d.ui.appendChild(hint);
  return {
    start(ac, out) {
      const input = ac.createGain();
      // Make the loop stereo: a short delay on one side (Haas) plus a slow chorus on the other.
      const sp = ac.createChannelSplitter(2), mg = ac.createChannelMerger(2);
      const dl = ac.createDelay(0.05); dl.delayTime.value = 0.012;
      input.connect(mg, 0, 0); input.connect(dl).connect(mg, 0, 1);
      // Width (mid/side): L' = M + w·S, R' = M − w·S
      const s2 = ac.createChannelSplitter(2);
      mg.connect(s2);
      const L = ac.createGain(), R = ac.createGain();
      s2.connect(L, 0); s2.connect(R, 1);
      const mid = ac.createGain(); mid.gain.value = 0.5; L.connect(mid); R.connect(mid);
      const side = ac.createGain(); side.gain.value = 0.5; const inv = ac.createGain(); inv.gain.value = -0.5;
      L.connect(side); R.connect(inv); inv.connect(side);
      sideG = ac.createGain(); sideG.gain.value = width; side.connect(sideG);
      const neg = ac.createGain(); neg.gain.value = -1; sideG.connect(neg);
      const outM = ac.createChannelMerger(2);
      mid.connect(outM, 0, 0); sideG.connect(outM, 0, 0);
      mid.connect(outM, 0, 1); neg.connect(outM, 0, 1);
      p = ac.createStereoPanner(); p.pan.value = pan;
      outM.connect(p).connect(out);
      aL = ac.createAnalyser(); aR = ac.createAnalyser(); aL.fftSize = aR.fftSize = 1024;
      const s3 = ac.createChannelSplitter(2); p.connect(s3); s3.connect(aL, 0); s3.connect(aR, 1);
      void sp;
      return src.start(input);
    },
  };
};

export const autotune: Factory = (d) => {
  let speed = 0.5, on = true;
  d.toggle('Correction on', true, (v) => { on = v; });
  d.slider('Retune speed', { min: 0, max: 1, value: speed, fmt: (v) => v > 0.95 ? 'Instant (robotic)' : v < 0.1 ? 'Slow (natural)' : pct(v) }, (v) => { speed = v; });
  const viz = d.row('sd-viz');
  const { g, w } = d.canvas(150, viz);
  const H = 150, hist: [number, number][] = [];
  // A singer-like line: glides between notes, overshoots, wobbles a little and sits slightly off pitch.
  const notes = [57, 60, 62, 64, 62, 60, 57, 55];
  const scale = [0, 2, 3, 5, 7, 8, 10]; // A minor
  const snap = (m: number) => { let best = m, bd = 99; for (let o = 3; o < 7; o++) for (const s of scale) { const n = 9 + o * 12 + s; if (Math.abs(n - m) < bd) { bd = Math.abs(n - m); best = n; } } return best; };
  const draw = () => {
    const W = w(), col = d.colors();
    g.clearRect(0, 0, W, H);
    const y = (m: number) => H - 10 - ((m - 52) / 16) * (H - 20);
    g.strokeStyle = col.grid; g.lineWidth = 1; g.fillStyle = col.dim; g.font = '11px ui-monospace, monospace';
    for (let o = 3; o < 7; o++) for (const s of scale) { const n = 9 + o * 12 + s; if (n < 52 || n > 68) continue; g.beginPath(); g.moveTo(0, y(n)); g.lineTo(W, y(n)); g.stroke(); g.fillText(['A', '', 'B', 'C', '', 'D', '', 'E', 'F', '', 'G', ''][(n - 9) % 12], 4, y(n) - 3); }
    const n = hist.length;
    for (const [k, color] of [[0, col.dim], [1, col.acc]] as const) {
      g.beginPath(); g.strokeStyle = color; g.lineWidth = k ? 2.5 : 1.5;
      hist.forEach((h, i) => { const x = 20 + (i / 300) * (W - 20); i ? g.lineTo(x, y(h[k])) : g.moveTo(x, y(h[k])); });
      g.stroke();
    }
    void n;
  };
  d.onFrame(draw); draw();
  const hint = document.createElement('p'); hint.className = 'sd-hint'; hint.textContent = 'Grey: the pitch as sung. Colour: the pitch you hear after correction.'; d.ui.appendChild(hint);
  return {
    start(ac, out) {
      const v = voice(ac, out, 57, 'a');
      v.vib.gain.value = 0;
      v.gain.gain.value = 0.22;
      const t0 = performance.now();
      let outM = 57;
      hist.length = 0;
      const id = setInterval(() => {
        const t = (performance.now() - t0) / 1000, beat = 0.55;
        const i = Math.floor(t / beat), ph = (t % beat) / beat;
        const a = notes[i % 8], b = notes[(i + 1) % 8];
        // sung pitch: sits on a with a little drift and vibrato, glides to b in the last 30%
        let m = a + 0.25 * Math.sin(i * 1.7) + 0.18 * Math.sin(t * 2 * Math.PI * 5.5) * Math.min(1, ph * 2);
        if (ph > 0.7) { const k = (ph - 0.7) / 0.3; m += (b - a) * (k * k * (3 - 2 * k)); }
        const target = snap(m);
        const k = on ? (speed > 0.98 ? 1 : 0.02 + speed * speed * 0.6) : 0;
        outM = on ? outM + (target - outM) * k : m;
        if (!on) outM = m;
        v.src.frequency.setTargetAtTime(mtof(outM), ac.currentTime, 0.004);
        v.vowel(['a', 'o', 'e', 'a', 'i', 'o', 'u', 'a'][i % 8], ac.currentTime);
        hist.push([m, outM]); if (hist.length > 300) hist.shift();
      }, 10);
      return { stop() { clearInterval(id); v.stop(ac.currentTime); } };
    },
  };
};

export const lofi: Factory = (d) => {
  const src = sourcePicker(d, ['keys', 'drums', 'mix'], 'mix', 84);
  const by = bypass(d, 'Lo-fi on');
  let bits = 8, rate = 0.35, wow = 0.4, hiss = 0.3;
  let node: AudioWorkletNode | null = null, wowG: GainNode | null = null, hissG: GainNode | null = null;
  d.slider('Bit depth', { min: 2, max: 16, value: bits, step: 1, fmt: (v) => `${v} bit` }, (v) => { bits = v; node?.parameters.get('bits')!.setValueAtTime(v, 0); });
  d.slider('Sample rate', { min: 0.02, max: 1, value: rate, step: 0.01, fmt: (v) => `${Math.round(v * 44.1 * 10) / 10} kHz` }, (v) => { rate = v; node?.parameters.get('rate')!.setValueAtTime(v, 0); });
  d.slider('Wow & flutter', { min: 0, max: 1, value: wow, fmt: pct }, (v) => { wow = v; if (wowG) glide(wowG.gain, v * 0.003, wowG.context); });
  d.slider('Noise & crackle', { min: 0, max: 1, value: hiss, fmt: pct }, (v) => { hiss = v; if (hissG) glide(hissG.gain, v * 0.05, hissG.context); });
  return {
    async start(ac, out) {
      const input = ac.createGain();
      await crusher(ac);
      by.build(ac, input, (i) => {
        node = new AudioWorkletNode(ac, 'fs-crush', { parameterData: { bits, rate } });
        const dl = ac.createDelay(0.1); dl.delayTime.value = 0.01;
        const lfo = ac.createOscillator(); lfo.frequency.value = 0.6; wowG = ac.createGain(); wowG.gain.value = wow * 0.003; lfo.connect(wowG).connect(dl.delayTime); lfo.start();
        const fl = ac.createOscillator(); fl.frequency.value = 7; const flg = ac.createGain(); flg.gain.value = 0.0002; fl.connect(flg).connect(dl.delayTime); fl.start();
        const o = ac.createGain();
        const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
        i.connect(dl).connect(node).connect(lp).connect(o);
        hissG = ac.createGain(); hissG.gain.value = hiss * 0.05;
        const n = noise(ac); const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000; n.connect(hp).connect(hissG).connect(o); n.start();
        return o;
      }, out);
      return src.start(input);
    },
  };
};

let crushReady: Promise<void> | null = null;
/** Bit and sample-rate reduction as an AudioWorklet, from an inline module. */
export function crusher(ac: AudioContext) {
  if (!crushReady) {
    const code = `class C extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'bits',defaultValue:8,minValue:1,maxValue:16},{name:'rate',defaultValue:.5,minValue:.01,maxValue:1}]}constructor(){super();this.p=0;this.h=[0,0]}process(i,o,p){const a=i[0],b=o[0];if(!a||!a.length)return true;const st=Math.pow(.5,p.bits[0]-1),r=p.rate[0];for(let c=0;c<b.length;c++){const x=a[c]||a[0],y=b[c];let ph=this.p;for(let n=0;n<y.length;n++){ph+=r;if(ph>=1){ph-=1;this.h[c]=Math.round(x[n]/st)*st}y[n]=this.h[c]}if(c===b.length-1)this.p=ph}return true}}registerProcessor('fs-crush',C)`;
    const url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
    crushReady = ac.audioWorklet.addModule(url);
  }
  return crushReady;
}

export const fxChain: Factory = (d) => {
  const src = sourcePicker(d, ['pluck', 'drums', 'voice'], 'pluck');
  type St = { name: string; on: boolean; make: (ac: AudioContext) => { i: AudioNode; o: AudioNode } };
  const stages: St[] = [
    { name: 'Filter', on: true, make: (ac) => { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; f.Q.value = 4; const l = ac.createOscillator(); l.frequency.value = 0.3; const g = ac.createGain(); g.gain.value = 1200; l.connect(g).connect(f.frequency); l.start(); return { i: f, o: f }; } },
    { name: 'Distortion', on: false, make: (ac) => { const p = ac.createGain(); p.gain.value = 6; const w = ac.createWaveShaper(); w.curve = curve('soft', 1); const o = ac.createGain(); o.gain.value = 0.4; p.connect(w).connect(o); return { i: p, o }; } },
    { name: 'Delay', on: true, make: (ac) => { const i = ac.createGain(), o = ac.createGain(), dl = ac.createDelay(1), fb = ac.createGain(); dl.delayTime.value = 0.45; fb.gain.value = 0.4; i.connect(o); i.connect(dl).connect(fb).connect(dl); dl.connect(o); return { i, o }; } },
    { name: 'Reverb', on: true, make: (ac) => { const i = ac.createGain(), o = ac.createGain(), c = ac.createConvolver(), w = ac.createGain(); c.buffer = impulse(ac, 3, 2.5); w.gain.value = 0.7; i.connect(o); i.connect(c).connect(w).connect(o); return { i, o }; } },
  ];
  const strip = d.row('sd-chain');
  let wire: (() => void) | null = null;
  const render = () => {
    strip.innerHTML = '';
    const lab = document.createElement('span'); lab.className = 'sd-lab'; lab.textContent = 'In →'; strip.appendChild(lab);
    stages.forEach((s, k) => {
      const box = document.createElement('div'); box.className = 'sd-stage' + (s.on ? ' on' : '');
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sd-chip'; b.textContent = s.name; b.setAttribute('aria-pressed', String(s.on));
      b.addEventListener('click', () => { s.on = !s.on; render(); wire?.(); });
      box.appendChild(b);
      if (k > 0) { const m = document.createElement('button'); m.type = 'button'; m.className = 'sd-mv'; m.textContent = '←'; m.setAttribute('aria-label', `Move ${s.name} earlier`); m.addEventListener('click', () => { [stages[k - 1], stages[k]] = [stages[k], stages[k - 1]]; render(); wire?.(); }); box.prepend(m); }
      strip.appendChild(box);
      const a = document.createElement('span'); a.className = 'sd-lab'; a.textContent = '→'; strip.appendChild(a);
    });
    const o = document.createElement('span'); o.className = 'sd-lab'; o.textContent = 'Out'; strip.appendChild(o);
  };
  render();
  return {
    start(ac, out) {
      const input = ac.createGain();
      let built: { i: AudioNode; o: AudioNode }[] = [];
      wire = () => {
        input.disconnect(); built.forEach((b) => { try { b.o.disconnect(); } catch {} });
        built = stages.filter((s) => s.on).map((s) => s.make(ac));
        let last: AudioNode = input;
        for (const b of built) { last.connect(b.i); last = b.o; }
        last.connect(out);
      };
      wire();
      const l = src.start(input);
      return { stop() { l.stop(); wire = null; } };
    },
  };
};

export const channelStrip: Factory = (d) => {
  const src = sourcePicker(d, ['voice', 'drums', 'bass'], 'voice');
  let pre = true, eqOn = true, comp = true, drive = 3, low = -4, midG = 3, high = 4, th = -24;
  const n: Record<string, any> = {};
  const wire = () => {
    if (!n.ac) return;
    const ac = n.ac as AudioContext;
    glide(n.pre.gain, pre ? drive : 1, ac); n.ws.curve = pre ? curve('tube', 1) : null; glide(n.preOut.gain, pre ? 0.9 / Math.pow(drive, 0.5) : 1, ac);
    glide(n.lo.gain, eqOn ? low : 0, ac); glide(n.mid.gain, eqOn ? midG : 0, ac); glide(n.hi.gain, eqOn ? high : 0, ac);
    glide(n.c.threshold, comp ? th : 0, ac); glide(n.c.ratio, comp ? 4 : 1, ac); glide(n.mk.gain, comp ? Math.pow(10, -th / 40) : 1, ac);
  };
  const r1 = d.row('sd-controls'), r2 = d.row('sd-controls'), r3 = d.row('sd-controls');
  d.toggle('Preamp', true, (v) => { pre = v; wire(); }, r1);
  d.slider('Drive', { min: 1, max: 12, value: drive, step: 0.1, fmt: (v) => `${v.toFixed(1)}×`, parent: r1 }, (v) => { drive = v; wire(); });
  d.toggle('EQ', true, (v) => { eqOn = v; wire(); }, r2);
  d.slider('Low', { min: -12, max: 12, value: low, step: 0.5, fmt: db, parent: r2 }, (v) => { low = v; wire(); });
  d.slider('Mid', { min: -12, max: 12, value: midG, step: 0.5, fmt: db, parent: r2 }, (v) => { midG = v; wire(); });
  d.slider('High', { min: -12, max: 12, value: high, step: 0.5, fmt: db, parent: r2 }, (v) => { high = v; wire(); });
  d.toggle('Compressor', true, (v) => { comp = v; wire(); }, r3);
  d.slider('Threshold', { min: -48, max: 0, value: th, step: 0.5, fmt: db, parent: r3 }, (v) => { th = v; wire(); });
  return {
    start(ac, out) {
      const input = ac.createGain();
      n.ac = ac;
      n.pre = ac.createGain(); n.ws = ac.createWaveShaper(); n.preOut = ac.createGain();
      n.lo = ac.createBiquadFilter(); n.lo.type = 'lowshelf'; n.lo.frequency.value = 150;
      n.mid = ac.createBiquadFilter(); n.mid.type = 'peaking'; n.mid.frequency.value = 1500; n.mid.Q.value = 0.9;
      n.hi = ac.createBiquadFilter(); n.hi.type = 'highshelf'; n.hi.frequency.value = 6000;
      n.c = ac.createDynamicsCompressor(); n.c.attack.value = 0.01; n.c.release.value = 0.12; n.mk = ac.createGain();
      input.connect(n.pre).connect(n.ws).connect(n.preOut).connect(n.lo).connect(n.mid).connect(n.hi).connect(n.c).connect(n.mk).connect(out);
      wire();
      return src.start(input);
    },
  };
};
