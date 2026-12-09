---
schema_version: 13
name: "BlueARP"
slug: omg-instruments-bluearp
developer: OMG Instruments
developer_note: "One-person project of Oleg Mikheev (\"Graywolf\"), who started BlueARP in 2011 alongside a day job in IT; also makes the BlueARP DM hardware version"
category: utilities/midi-tools
platforms: [Windows, macOS]
platforms_note: "Windows 10 or later (64-bit VST2 and VST3) · macOS 10.13 or later, universal binary for Apple Silicon and Intel (VST2, VST3 and an AU MIDI-FX version for Logic Pro)"
formats: [VST3, AU]
price_usd: 0
price_model: free
price_note: "Free for commercial and non-commercial use, no feature limits, ads or paid tier; donations optional"
difficulty: intermediate
difficulty_reason: "Factory patterns work at once, but the developer says the dense interface takes time to learn; chains and variations add depth."
first_release: "2012-09"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "v2.8.8c (5 Jul 2026): GUI fixes; 2.8.7 (Mar 2026) brought sample-accurate timing, clock shift and a freely scalable GUI"
added: 2026-12-08
keywords:
  - k: hands-on
    why: "Patterns are programmed step by step in a matrix editor, and nearly every control can be automated."
  - k: live
    why: "Chains of patterns switch on the fly, quantised, and can follow chord changes while you play."
  - k: low-level
    why: "Up to 64 steps per pattern, with per-step key, octave, scale step, velocity and gate."
  - k: scale-locked
    why: "Recognises the chord you hold and can force output to a scale derived from it."
differentiators:
  - text: "Four modes in one plugin: arpeggiator, fixed arp, drum sequencer and guitar strum with picking patterns."
    vs: &peers [audiomodern-riffer, feelyoursound-chordpotion, fugue-machine-rubato, landr-composer, mixed-in-key-captain-plugins, scaler-music-scaler-3, stochas, trackbout-ripchord, w-a-production-instachord-2, xfer-cthulhu, dystopian-waves-krusis, pitch-innovations-fluid-chords-2, almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls, tranczmeq-melody-explorer, oz-chord-player, mpe-keys, koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music]
  - text: "Chains link patterns into longer ones, and chain variations switch them by chord, velocity and other conditions."
    vs: *peers
  - text: "Free with no paid tier, and also sold as a hand-made hardware unit, BlueARP DM, with the same engine."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://omg-instruments.com/wp/?page_id=63
stores: []
links:
  - label: "Developer"
    url: https://omg-instruments.com/wp/?page_id=63
  - label: "Downloads"
    url: https://omg-instruments.com/wp/?page_id=46
  - label: "News and changelogs"
    url: https://omg-instruments.com/wp/
images:
  - src: /images/tools/omg-instruments-bluearp/ui-1.webp
    alt: "BlueARP v2.8.7: input filter, arp engine and chain settings on the left, a 16-step key matrix with velocity, gate, step type, octave and scale-step lanes on the right"
    source: "Image: OMG Instruments"
    permission: "official site, https://omg-instruments.com/wp/?page_id=63 (image BlueARP_v287.png), downloaded 2026-12-08"
demos:
  - title: "BlueARP arpeggiator video manual, part 1: arpeggiator mode"
    youtube_id: "3W837bBID5k"
    source: "graywolf2004ru (YouTube)"
    official: true
  - title: "BlueARP arpeggiator video manual, part 2: fixed arp mode"
    youtube_id: "kTzKpcvqflg"
    source: "graywolf2004ru (YouTube)"
    official: true
  - title: "Turn any melody into Trance with BlueARP (demo + tutorial)"
    youtube_id: "Cb69PNlfWuk"
    source: "graywolf2004ru (YouTube)"
    official: true
  - title: "BlueARP tutorial №1, creating arpeggio from 'Stardust' by JMJ"
    youtube_id: "sKvhNz6e2Pc"
    source: "graywolf2004ru (YouTube)"
    official: true
  - title: "Tutorial - BlueArp Appeggiator Basic Tutorial"
    youtube_id: "WaQbVDx27bQ"
    source: "Mungo Darkmatter (YouTube)"
    official: false
  - title: "Blue Arp tutorial- Bronski Beat’s \"Smalltown Boy\"  bass line"
    youtube_id: "LpCJn4OLd9k"
    source: "Paolo Tresoldi (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "BlueARP - Free Arpeggiator VST Plugin By Oleg Mikheev (Beta Release)"
    url: https://bedroomproducersblog.com/2012/09/27/bluearp-free-arpeggiator-vst-plugin/
    date: "2012-09"
    note: "First public beta, then Windows-only."
  - outlet: rekkerd.org
    title: "OMG Instruments updates free BlueARP MIDI arpeggiator to v2.8.0"
    url: https://rekkerd.org/omg-instruments-updates-free-bluearp-midi-arpeggiator-to-v2-8-0/
    note: "Update news for 2.8.0, which built the drum and guitar banks into the plugin."
community:
  places:
    - type: Forum
      status: official
      url: https://www.kvraudio.com/forum/viewtopic.php?t=361311
      note: "KVR thread 'BlueARP VST Arpeggiator development'; the developer calls it the main place for questions and release news"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@graywolf2004ru
  sentiment: "A long-running KVR favourite among free arpeggiators; users note the interface is dense at first."
---

## Summary
A free pattern arpeggiator and step sequencer plugin that outputs MIDI to any synth. You program patterns of up to 64 steps in a matrix, choosing which held key, octave and scale step each step plays, then chain patterns and let chord changes switch between them; extra modes cover drum patterns and guitar strumming. It's for electronic producers, especially trance and synth players, who want detailed control over arpeggios and basslines.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- trance arps → suggest: none (genre)
- step sequencer → suggest: new (function)

## Missing / to check
- Formats: VST2, VST3 and AU MIDI-FX per the downloads page; the overview page says "VST, VST3 and AU" and elsewhere "VST plugin 64-bit, AU MIDI-FX". VST2 isn't a filter value. The AU is a MIDI-FX for Logic Pro.
- The downloads page says the Mac VST3 needs "OS X 11.13 or later" (probably a typo for 10.13).
- Mentions: few press articles; mostly KVR and BPB (search results).
- Famous use: none found. Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 7, thin shelves); filed under MIDI tools: "a programmable pattern arpeggiator with a step-sequencer approach" that generates MIDI (developer overview)
- 2026-12-08 differentiators re-checked against new shelf peers (scaler-music-scaler-3) after merging main; still hold (Claude).
- 2026-12-08 differentiators re-checked against new shelf peer `w-a-production-instachord-2` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (dystopian-waves-krusis) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `landr-composer` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (pitch-innovations-fluid-chords-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) mpe-keys, oz-chord-player, tranczmeq-melody-explorer (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music (Steam round): still hold, `vs` updated (Claude).
