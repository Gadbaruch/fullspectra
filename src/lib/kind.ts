// "What is it?" in a few words, for pages that mix kinds of tools (lists, Feels, Free, search, kits):
// e.g. "Wavetable synth plugin", "Groovebox app", "Reverb plugin", "Music game · browser".
// From the listing's home shelf, plus how it runs (plugin / app / browser) for instruments and effects.
import { resolvePath } from './taxonomy';

const KIND: Record<string, string> = {
  'workstations/full-daws': 'DAW', 'workstations/new-experimental': 'Experimental workstation', 'workstations/trackers': 'Tracker', 'workstations/notation': 'Notation editor',
  'workstations/browser-daws': 'Browser DAW', 'workstations/plugin-hosts': 'Plugin host', 'workstations/grooveboxes': 'Groovebox',
  'workstations/live-looping': 'Live & looping tool', 'workstations/modular-patching': 'Modular patching environment',
  'instruments/synths': 'Synth', 'instruments/synths/wavetable': 'Wavetable synth', 'instruments/synths/analog-style': 'Analog-style synth',
  'instruments/synths/fm-additive': 'FM / additive synth', 'instruments/synths/physical-modelling': 'Physical-modelling synth', 'instruments/synths/modular-synths': 'Modular synth',
  'instruments/real-instruments': 'Acoustic instrument', 'instruments/real-instruments/keys': 'Piano & keys instrument', 'instruments/real-instruments/strings': 'Strings instrument',
  'instruments/real-instruments/winds': 'Wind instrument', 'instruments/real-instruments/percussion': 'Percussion instrument', 'instruments/real-instruments/voices': 'Vocal instrument',
  'instruments/sample-based': 'Sampler', 'instruments/sample-based/samplers': 'Sampler', 'instruments/sample-based/granular': 'Granular sampler',
  'instruments/drums-percussion': 'Drum instrument', 'instruments/drums-percussion/drum-kits': 'Drum kit', 'instruments/drums-percussion/drum-samplers': 'Drum sampler',
  'instruments/drums-percussion/drum-synths': 'Drum synth', 'instruments/hybrid': 'Hybrid instrument', 'instruments/experimental': 'Experimental instrument',
  'effects/reverb': 'Reverb', 'effects/delay': 'Delay', 'effects/saturation-distortion': 'Saturation & distortion', 'effects/amp-sims': 'Amp sim', 'effects/dynamics': 'Compressor / dynamics',
  'effects/dynamics/compressors': 'Compressor', 'effects/dynamics/limiters-clippers': 'Limiter / clipper', 'effects/dynamics/multiband': 'Multiband dynamics', 'effects/dynamics/gates-de-essers-shapers': 'Gate / de-esser / shaper',
  'effects/eq-filter': 'EQ & filter', 'effects/channel-strips': 'Channel strip', 'effects/modulation': 'Modulation effect', 'effects/stereo-imaging': 'Stereo & imaging tool', 'effects/pitch-vocal': 'Pitch & vocal effect',
  'effects/spectral-granular': 'Spectral & granular effect', 'effects/multi-fx': 'Multi-effect', 'effects/lo-fi-degrade': 'Lo-fi effect',
  'utilities/metering-analysis': 'Meter & analyser', 'utilities/routing': 'Audio routing utility', 'utilities/sample-management': 'Sample manager',
  'utilities/plugin-managers': 'Plugin manager', 'utilities/stem-separation': 'Stem separator', 'utilities/audio-editors': 'Audio editor',
  'utilities/mastering-assistants': 'Mastering assistant', 'utilities/midi-tools': 'MIDI tool',
  'toys/musical-toys': 'Musical toy', 'toys/music-games': 'Music game', 'toys/vr-xr-worlds': 'VR / XR music world', 'toys/generative-pieces': 'Generative piece',
  'code/live-coding': 'Live-coding language', 'code/audio-languages': 'Audio programming language', 'code/plugin-app-frameworks': 'Plugin & app framework',
  'code/web-audio-libraries': 'Web audio library', 'code/audio-analysis-libraries': 'Audio analysis library', 'code/ai-music-models': 'AI music model',
};
const PLUGIN = ['VST3', 'AU', 'AAX', 'CLAP', 'AUv3', 'LV2', 'Max for Live'];

type D = { category: string; formats: readonly string[]; platforms: readonly string[] };

/** "Wavetable synth plugin", "Groovebox app", "Music game · browser". */
export function kindOf(d: D): string {
  const r = resolvePath(d.category);
  const base = KIND[d.category] ?? KIND[d.category.split('/').slice(0, 2).join('/')] ?? r?.sub?.name ?? r?.shelf?.name ?? r?.category.name ?? 'Music tool';
  const top = d.category.split('/')[0];
  const webOnly = d.platforms.length === 1 && d.platforms[0] === 'Web';
  if (top === 'instruments' || top === 'effects') {
    if (d.formats.some((f) => PLUGIN.includes(f))) return `${base} plugin`;
    return webOnly ? `${base} · browser` : `${base} app`;
  }
  return webOnly && !/browser/i.test(base) ? `${base} · browser` : base;
}

/** The category's accent colour, for the kind line. */
export function kindColor(category: string): string {
  const k = resolvePath(category)?.category.key;
  return k ? `var(--${k})` : 'var(--text-3b)'; // theme-aware (light mode darkens these)
}
