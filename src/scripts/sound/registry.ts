// Demo id → engine. Groups load on demand, so a page only downloads the code its demos use.
// Keep in step with DEMO_IDS in src/content.config.ts.
import type { Factory } from './core';

const fx = () => import('./fx');
const inst = () => import('./inst');
const flow = () => import('./flow');

export const ENGINES: Record<string, () => Promise<Factory>> = {
  synth: () => inst().then((m) => m.synth), wavetable: () => inst().then((m) => m.wavetable), analog: () => inst().then((m) => m.analog),
  fm: () => inst().then((m) => m.fm), additive: () => inst().then((m) => m.additive), pluck: () => inst().then((m) => m.pluck),
  modular: () => inst().then((m) => m.modular), velocity: () => inst().then((m) => m.velocity), vowel: () => inst().then((m) => m.vowel),
  sampler: () => inst().then((m) => m.sampler), granular: () => inst().then((m) => m.granular), freeze: () => inst().then((m) => m.freeze),
  'drum-machine': () => inst().then((m) => m.drumMachine), 'kick-synth': () => inst().then((m) => m.kickSynth), layers: () => inst().then((m) => m.layers),
  chaos: () => inst().then((m) => m.chaos),
  reverb: () => fx().then((m) => m.reverb), delay: () => fx().then((m) => m.delay), distortion: () => fx().then((m) => m.distortion),
  amp: () => fx().then((m) => m.amp), compressor: () => fx().then((m) => m.compressor), eq: () => fx().then((m) => m.eq),
  modulation: () => fx().then((m) => m.modulation), stereo: () => fx().then((m) => m.stereo), autotune: () => fx().then((m) => m.autotune),
  'fx-chain': () => fx().then((m) => m.fxChain), lofi: () => fx().then((m) => m.lofi), 'channel-strip': () => fx().then((m) => m.channelStrip),
  analyzer: () => flow().then((m) => m.analyzer), send: () => flow().then((m) => m.send), stems: () => flow().then((m) => m.stems),
  loudness: () => flow().then((m) => m.loudness), editor: () => flow().then((m) => m.editor), arp: () => flow().then((m) => m.arp),
  chords: () => flow().then((m) => m.chords), tracker: () => flow().then((m) => m.tracker), 'tiny-daw': () => flow().then((m) => m.tinyDaw),
  looper: () => flow().then((m) => m.looper), 'tone-grid': () => flow().then((m) => m.toneGrid), generative: () => flow().then((m) => m.generative),
  'live-code': () => flow().then((m) => m.liveCode), 'web-audio-code': () => flow().then((m) => m.webAudioCode), 'ai-pipeline': () => flow().then((m) => m.aiPipeline),
};
