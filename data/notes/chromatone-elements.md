# Chromatone Elements: curator notes

For data/listings/chromatone-elements.md. Never shown on the site.

## Pending keywords
- multilayered / layered → suggest: new (the developer's own word: "multilayered polyphonic synthesizer")
- colour-coded notes / synesthesia → suggest: visual (already used)

## Missing / to check
- Shelf: filed under Synths › Analog-style with the other subtractive browser synths (TANGUY, Viktor NV-1), because three of its four layers are oscillator or noise sources through a resonant filter with filter and amplitude envelopes. It is not modelled on a hardware synth, and one layer (String) is Karplus–Strong, so Synths › Physical modelling is the alternative.
- Name: the page title and og:title say "Elements by Chromatone", og:site_name "Chromatone Elements", the PWA manifest "Elements Synth" and Chromatone's own synthesis page "Elements synth". Listed as "Chromatone Elements" to tell it apart from Mutable Instruments Elements and MacBeth Elements.
- Developer: no Chromatone entry in data/developers.yaml yet (first listing). Author "Denis Starov" from the app's meta author tag; Thailand from the chromatone GitHub org and the davay42 profile. chromatone.center itself names no person.
- Features read from the live app (info panel, UI), the source on GitHub (elements/*.js, composables) and the README/CHANGELOG: six voices, four layers (Round: sine/triangle; Fat: band-limited saw/square; String: Karplus–Strong; Noise: white/pink noise through a band-pass), Pingpong delay and SRVB reverb, Web MIDI input with a MIDI channel control, computer and on-screen keyboard, scale choice (tonal library), oscilloscope and FFT. Envelope and vibrato times are scaled by 15/BPM in the code. The "Sampler" layer exists in the code but is commented out. Settings persist in localStorage; no presets, sequencer, audio recording or MIDI out found in the UI.
- Not tested with a real MIDI controller.
- Demos: YouTube searches ("Chromatone Elements synth", "chromatone elements polyphonic synth elementary.js") found no video of this app; the Chromatone channel (@chromatone.center) exists but no Elements video surfaced. demos left empty.
- Mentions: only the Playtronica/Chromatone Web Synths Collection entry. No coverage found on CDM, Synthtopia or the other outlet groups (searches return MacBeth and Mutable Instruments Elements instead).
- Reddit, Instagram, TikTok: not searched. Equipboard: not checked (not expected for a free web app).
- Used by: none found.
- ui-1 is the official og:image (shows the keyboard and scope; a "Chromatone" tooltip at the bottom right). ui-2 is our screenshot of the current v0.6.1 interface.

## History
- 2026-12-14 created and published by agent from the scout queue (browser instruments for /browser/, Gad 11 Dec 2026). Filed under Instruments › Synths › Analog-style: the developer calls it a "multilayered polyphonic synthesizer web-app" and lists it on its Synthesis practice page; it's a playable MIDI synth you could record a part from, so Instruments, not Toys. Differentiators checked against all 88 analog-style listings (closest peers: TANGUY and Viktor NV-1, the other free browser synths; SubBoomBass 2 also has Karplus–Strong, so no "only" claim on the string layer). Facts from elements.chromatone.center (page meta, manifest, live app), github.com/chromatone/elements (README, CHANGELOG, package.json, source, API: created 2024-11-09, MIT, last push 2026-11-11), chromatone.center/practice/synth/ and synth.playtronica.com/elements.
- 2026-12-14 differentiators re-checked against new shelf peer `106-js`: still hold; `peers_checked` updated (Claude).
- 2026-12-14 differentiators re-checked against new shelf peer(s) `websid`: still hold; `peers_checked` updated (Claude).
- 2026-12-14 differentiators re-checked against new shelf peer(s) `gforce-minimonsta2`: still hold; `peers_checked` updated (agent loop).
- 2026-12-14 differentiators re-checked against new shelf peer(s) `cherry-audio-dco-106`, `cherry-audio-eight-voice`, `cherry-audio-lowdown`, `gforce-vsm-iv`: still hold; `peers_checked` updated (agent loop).
- 2026-12-14 peers checked against new tools in this category (Jura, Continua): no claim broken.
- 2026-12-15 differentiators re-checked against DSS-130SE: still true.
- 2026-12-15 differentiators re-checked against JP8k: still true (agent loop).
- 2026-12-15 differentiators checked against the new TAL-NoiseMaker (agent loop).
- 2026-12-15 differentiators checked against the new SX1000 (agent loop).
- 2026-12-15 comparative claims (only, few, unlike) checked against the new Super C80 (agent loop).
- 2026-12-16 differentiators re-checked against new shelf peer(s) `u-he-tyrell-pro`: still hold; `peers_checked` updated (agent loop).
- 2026-12-17 differentiators checked against new peer(s) amsynth (agent loop). Nothing contradicted.
- 2026-12-17 comparative claims (only, few, unlike) checked against the new JC-303, OB-Xd and Ultramaster KR-106: still true (agent loop).
- 2026-12-18 differentiators re-checked against new peer Synth One J6; all still hold (agent loop)
- 2026-12-19 differentiators re-checked against new shelf peer(s) harmonicore: still hold; `peers_checked` updated (Claude, social finds round).
- 2026-12-19 differentiators re-checked against new shelf peer `eastwest-iconic`: still hold; `peers_checked` updated (agent loop).
- 2026-12-19 peers checked against LØW (beatsurfing-low): no change
- 2026-12-20 peers re-checked against new listing tal-software-tal-j-8: no differentiator needed rewriting.
- 2026-12-22 comparative claims checked against the new BOY-8: still hold (agent loop).
- 2026-12-23 comparative claims checked against the new SUPER-80 and Schmidt Vi: still hold (agent loop).
- 2026-12-24 comparative claims checked against the new Mercury-6: still hold (agent loop).
- 2026-12-24 comparative claims checked against new category peer Oddity3; no change.
- 2026-12-24 comparative claims checked against the new Polymode, TAL-Mod, Hillman: still hold (agent loop).
- 2026-12-24 comparative claims checked against the new Predator-3, Model 77: still hold (agent loop).
- 2026-12-25 differentiators checked against the new PROMARS, Oberheim OB-E and RES-09: still hold (agent loop).
- 2026-12-25 comparative claims checked against the new Polyscape Analogue MK2: still hold (agent loop).
- 2026-12-25 comparative claims checked against the new FB-3300 and Fury-800: still hold (agent loop).
- 2026-12-26 comparative claims checked against the new SkyWaves: still hold (agent loop).
- 2026-12-26 peers checked against Minimoog Model D and DRC: comparative claims searched, all still hold (agent loop).
- 2026-12-26 peers checked against Minipol MK2: comparative claims searched, all still hold (agent loop).
- 2026-12-27 peer check against MOD-3: comparative claims searched, nothing to change
- 2026-12-27 peer check against Spire: comparative claims searched, nothing to change (agent loop).
- 2026-12-27 peer check against Cenere: comparative claims searched, nothing to change (agent loop).
- 2026-12-27 peer check against Galdr, CA-72, VA-1000, OMEGA-50 and Screech Machine: comparative claims searched, nothing to change (agent loop).
- 2026-12-27 peer check against DW-303: comparative claims searched, nothing to change (agent loop).
- 2026-12-27 peer check against Highstead: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against TAL-BassLine-101 and SH-2: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against PolyRex, XILS V+: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against lemus-ob-poly-xp: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against Usynth SUAVE and Super Chunk: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against Cubby: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 differentiators checked against new shelf peers (RetroMod 106); no change.
- 2026-12-29 peer check against Model 72 Synthesizer System, Model 82 Sequencing Mono Synth: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 peer check against BLEASS Monolit, Model 80: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 peer check against Twenty47: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 peer check against HY-POLY: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against BlueGiant, Goldfinger: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against MiniDust: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against Vacuum Pro, MPowerSynth: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against TAL-U-NO-LX: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against Rhodes Chroma: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against Surrealistic MG-1 Plus, GX-80, P-10: comparative claims searched, nothing to change (agent loop).
- 2027-01-01 peer check against JS80P, Synth1X and PRO8: comparative claims searched, nothing to change (agent loop).
- 2027-01-02 peer check against Osirus, OsTIrus, Vavra, JE8086 and NodalRed2x: comparative claims searched, nothing to change (agent loop).
- 2027-01-02 peer check against BLEASS Alpha: comparative claims searched by script, nothing to change (agent loop).
