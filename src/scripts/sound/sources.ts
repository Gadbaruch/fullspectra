// Synthesised instruments and loops the effect demos run through their processors.
import { audio, clock, mtof, noise, type Demo } from './core';

export type Kit = 'kick' | 'snare' | 'hat' | 'openhat' | 'clap' | 'tom';

/** One synthesised drum hit at time t. */
export function drum(ac: BaseAudioContext, out: AudioNode, kind: Kit, t: number, vel = 1) {
  const g = ac.createGain();
  g.connect(out);
  if (kind === 'kick' || kind === 'tom') {
    const o = ac.createOscillator();
    const f0 = kind === 'kick' ? 150 : 220, f1 = kind === 'kick' ? 45 : 110;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'kick' ? 0.45 : 0.35));
    o.connect(g); o.start(t); o.stop(t + 0.5);
    return;
  }
  const n = noise(ac);
  const f = ac.createBiquadFilter();
  const dur = kind === 'snare' ? 0.18 : kind === 'clap' ? 0.22 : kind === 'openhat' ? 0.35 : 0.05;
  f.type = kind === 'snare' || kind === 'clap' ? 'bandpass' : 'highpass';
  f.frequency.value = kind === 'snare' ? 1800 : kind === 'clap' ? 1200 : 7000;
  f.Q.value = kind === 'clap' ? 1.2 : 0.7;
  n.connect(f).connect(g);
  const peak = vel * (kind === 'hat' || kind === 'openhat' ? 0.35 : 0.8);
  g.gain.setValueAtTime(0.0001, t);
  if (kind === 'clap') {
    for (let i = 0; i < 3; i++) { g.gain.setValueAtTime(peak, t + i * 0.012); g.gain.exponentialRampToValueAtTime(peak * 0.2, t + i * 0.012 + 0.01); }
    g.gain.setValueAtTime(peak, t + 0.036);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  } else {
    g.gain.exponentialRampToValueAtTime(peak, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  n.start(t, Math.random()); n.stop(t + dur + 0.05);
  if (kind === 'snare') {
    const o = ac.createOscillator(), og = ac.createGain();
    o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(160, t + 0.05);
    og.gain.setValueAtTime(vel * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(og).connect(out); o.start(t); o.stop(t + 0.15);
  }
}

/** A soft electric-piano-ish note (2-op FM) at time t. */
export function keyNote(ac: BaseAudioContext, out: AudioNode, midi: number, t: number, dur: number, vel = 0.25) {
  const f = mtof(midi);
  const car = ac.createOscillator(), mod = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain();
  car.frequency.value = f; mod.frequency.value = f * 1; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * 0.2, t + 0.6);
  mod.connect(mg).connect(car.frequency);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel, t + 0.005);
  g.gain.exponentialRampToValueAtTime(vel * 0.4, t + 0.3);
  g.gain.setTargetAtTime(0.0001, t + dur, 0.12);
  car.connect(g).connect(out);
  car.start(t); mod.start(t); car.stop(t + dur + 1); mod.stop(t + dur + 1);
}

/** A plucked synth note (saw through a closing low-pass). */
export function pluckNote(ac: BaseAudioContext, out: AudioNode, midi: number, t: number, dur = 0.25, vel = 0.3) {
  const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(midi);
  f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(4000, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.25);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.2);
  o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + dur + 0.3);
}

/** A bass note (square + sub through a low-pass). */
export function bassNote(ac: BaseAudioContext, out: AudioNode, midi: number, t: number, dur: number, vel = 0.35) {
  const o = ac.createOscillator(), s = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(midi); s.type = 'sine'; s.frequency.value = mtof(midi - 12);
  f.type = 'lowpass'; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.2); f.Q.value = 3;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.006); g.gain.setTargetAtTime(0.0001, t + dur * 0.9, 0.03);
  o.connect(f); s.connect(f); f.connect(g).connect(out);
  o.start(t); s.start(t); o.stop(t + dur + 0.3); s.stop(t + dur + 0.3);
}

const VOWELS: Record<string, [number, number, number]> = { a: [800, 1150, 2900], e: [400, 1600, 2700], i: [270, 2300, 3000], o: [450, 800, 2830], u: [325, 700, 2530] };
/** A sung vowel: a buzzy source through three formant band-pass filters. Returns handles to move it. */
export function voice(ac: BaseAudioContext, out: AudioNode, midi: number, vowel = 'a') {
  const src = ac.createOscillator();
  src.type = 'sawtooth'; src.frequency.value = mtof(midi);
  const vib = ac.createOscillator(), vg = ac.createGain();
  vib.frequency.value = 5.2; vg.gain.value = mtof(midi) * 0.012;
  vib.connect(vg).connect(src.frequency);
  const g = ac.createGain(); g.gain.value = 0;
  const fs = VOWELS[vowel].map((fr, i) => {
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fr; f.Q.value = 8 + i * 2;
    const fg = ac.createGain(); fg.gain.value = [1, 0.6, 0.25][i] * 3;
    src.connect(f).connect(fg).connect(g);
    return f;
  });
  g.connect(out);
  src.start(); vib.start();
  return {
    src, gain: g, vib: vg,
    vowel(v: string, t: number, time = 0.08) { VOWELS[v].forEach((fr, i) => fs[i].frequency.setTargetAtTime(fr, t, time)); },
    stop(t: number) { g.gain.setTargetAtTime(0, t, 0.05); src.stop(t + 0.4); vib.stop(t + 0.4); },
  };
}

export type Source = 'drums' | 'keys' | 'voice' | 'bass' | 'noise' | 'mix' | 'pluck';

const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55, 60], [55, 59, 62]];
const MELODY = [69, 72, 74, 72, 69, 67, 64, 67];
const BASS_STEPS = [0, 0, 12, 0, 0, 7, 12, 0];

/** A looping musical source for effect demos. bpm 100 unless given. */
export function loop(ac: AudioContext, out: AudioNode, src: Source, bpm = 100): { stop(): void } {
  if (src === 'noise') {
    const n = noise(ac), g = ac.createGain(); g.gain.value = 0.15; n.connect(g).connect(out); n.start();
    return { stop: () => n.stop() };
  }
  if (src === 'voice') {
    const v = voice(ac, out, 57, 'a');
    v.gain.gain.value = 0;
    const vs = ['a', 'o', 'e', 'a', 'i', 'o', 'u', 'a'];
    const c = clock(ac, { bpm: () => bpm, div: 1 }, (s, t, dur) => {
      const m = MELODY[s % 8] - 12;
      v.src.frequency.setTargetAtTime(mtof(m), t, 0.02);
      v.vowel(vs[s % 8], t);
      v.gain.gain.setTargetAtTime(0.22, t, 0.02);
      v.gain.gain.setTargetAtTime(s % 4 === 3 ? 0 : 0.18, t + dur * 0.7, 0.04);
    });
    return { stop() { c.stop(); v.stop(ac.currentTime); } };
  }
  const c = clock(ac, { bpm: () => bpm }, (s, t, dur) => {
    const i = s % 16, bar = Math.floor(s / 16) % 4;
    if (src === 'drums' || src === 'mix') {
      if (i === 0 || i === 6 || i === 10) drum(ac, out, 'kick', t, i === 10 ? 0.7 : 1);
      if (i === 4 || i === 12) drum(ac, out, 'snare', t, 0.9);
      if (i % 2 === 0) drum(ac, out, 'hat', t, i % 4 === 2 ? 0.8 : 0.45);
      if (src === 'drums' && i === 14 && bar === 3) drum(ac, out, 'openhat', t, 0.6);
    }
    if (src === 'keys' || src === 'mix') {
      if (i === 0 || i === 6 || (src === 'keys' && i === 11)) for (const m of CHORDS[bar]) keyNote(ac, out, m, t, dur * (i === 0 ? 5 : 3), src === 'mix' ? 0.13 : 0.2);
    }
    if (src === 'bass' || src === 'mix') {
      if (i % 2 === 0) bassNote(ac, out, [45, 41, 48, 43][bar] - 12 + BASS_STEPS[i / 2], t, dur * 1.6, src === 'mix' ? 0.22 : 0.32);
    }
    if (src === 'pluck') {
      if (i % 2 === 0 || i === 7) pluckNote(ac, out, MELODY[(i / 2 + bar * 2) % 8 | 0], t, dur * 1.5);
    }
  });
  return { stop: () => c.stop() };
}

const LABEL: Record<Source, string> = { drums: 'Drums', keys: 'Keys', voice: 'Voice', bass: 'Bass', noise: 'Noise', mix: 'Mix', pluck: 'Synth' };

/** A source picker for effect demos. `start(into)` plays the chosen loop into a node; changing the
 *  source while playing swaps the loop. */
export function sourcePicker(d: Demo, options: Source[], fallback: Source, bpm = 100) {
  let src: Source = (options.includes(d.params.source as Source) ? d.params.source : fallback) as Source;
  let into: AudioNode | null = null;
  let cur: { stop(): void } | null = null;
  const go = () => { cur?.stop(); cur = into && d.isPlaying ? loop(audio().ac, into, src, bpm) : null; };
  d.choice('Sound', options.map((o) => LABEL[o]), LABEL[src], (v) => { src = options.find((o) => LABEL[o] === v)!; if (cur) go(); });
  return {
    start(node: AudioNode) { into = node; cur = loop(audio().ac, node, src, bpm); return { stop() { cur?.stop(); cur = null; } }; },
    get source() { return src; },
  };
}
