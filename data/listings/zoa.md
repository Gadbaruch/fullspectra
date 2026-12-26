---
schema_version: 14
name: "ZOA"
slug: zoa
developer: "Ryan Robinson"
category: utilities/midi-tools
platforms: [iOS, macOS]
platforms_note: "iPhone and iPad (iOS/iPadOS 13 or later) and Mac in one App Store purchase · AUv3 MIDI plugin for hosts such as AUM and Logic Pro, or standalone with a simple built-in Sidekick Synth · Ableton Link, MIDI clock, Bluetooth MIDI"
formats: [Standalone, AUv3]
price_usd: 8.99
price_model: paid
price_note: "$8.99 on the US App Store (19 Dec 2026); the purchase includes the Mac app"
difficulty: intermediate
difficulty_reason: "Touching cells on the grid gets notes going at once, but shaping four voices, rules, patterns and MIDI routing to other apps takes some practice."
first_release: "2021-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.3.1 on 2 Nov 2026, SDK and support-link updates (App Store)"
added: 2026-12-19
peers_checked: 2026-12-26
keywords:
  - k: generative
    why: "Melody, harmony and rhythm come from a running Game of Life simulation."
  - k: evolving
    why: "Cells are born and die each generation, so the notes keep changing."
  - k: automatic
    why: "Plays your synths on its own once the grid and voices are set."
  - k: scale-locked
    why: "Every grid cell is a note from the chosen root and one of 30 scales."
  - k: visual
    why: "You watch and touch the living cells the voices move through."
differentiators:
  - text: "Notes come from a version of Conway's Game of Life: cells on an 8×8 or 16×16 scale grid live and die each generation, and up to four voices play the live cells."
  - text: "Eight MIDI CC outputs follow the simulation itself (population density, fertility, mortality, stability, per-voice random) to modulate other instruments."
  - text: "Five MIDI outputs, one for all voices and one per voice, with note rates that include Golden Ratio values next to standard divisions."
  - text: "One App Store purchase covers iPhone, iPad and Mac, as a standalone app with a simple built-in synth or an AUv3 MIDI plug-in."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: https://rygrob.com/zoa/
stores:
  - label: "App Store"
    url: https://apps.apple.com/us/app/zoa-living-midi-sequencer/id1581881354
links:
  - label: "Developer"
    url: https://rygrob.com/zoa/
  - label: "Manual (PDF)"
    url: https://rygrob.com/zoa/manual.pdf
  - label: "Video tutorials"
    url: https://www.youtube.com/channel/UC9Uka-nFom-pgTB-DftgDvA
images:
  - src: /images/tools/zoa/ui-1.webp
    alt: "ZOA AUv3 window with Grid and Life settings on the left, an 8×8 grid of note names with lit cells in the middle, and voice 1 settings with a rhythm pattern on the right"
    source: "Image: Ryan Robinson"
    permission: "official developer site, https://rygrob.com/zoa/ (screenshot 1, /assets/img/zoa/screens/1.png), downloaded 2026-12-19; cropped to the ZOA plug-in window (headline and the host app behind it removed)"
  - src: /images/tools/zoa/ui-2.webp
    alt: "ZOA standalone app with a 16×16 grid of note names and lit cells, grid and life settings on the left and voice settings with pattern, velocity and channel on the right"
    source: "Image: Ryan Robinson"
    permission: "official developer site, https://rygrob.com/zoa/ (screenshot 2, /assets/img/zoa/screens/2.png), downloaded 2026-12-19; cropped to the app screen (headline and device frame removed)"
demos:
  - title: "ZOA Tutorial 00 — Overview"
    youtube_id: "p0M7_dhfgFE"
    source: "Audio Symmetric (YouTube)"
    official: true
  - title: "ZOA Tutorial 12 — MIDI Effect in Logic on macOS"
    youtube_id: "Fl5Cp9evJx4"
    source: "Audio Symmetric (YouTube)"
    official: true
  - title: "ZOA — Living MIDI Sequencer | Generative melodies for synths by Ryan Robinson (Demo)"
    youtube_id: "tAVXcBfI-xw"
    source: "e y l v y (YouTube)"
    official: false
  - title: "Add Life to your Midi Sequencing with ZOA on iOS - How To App on iOS! - EP 432 S7"
    youtube_id: "Y7VlfbhHUoc"
    source: "Jade Starr Music (YouTube)"
    official: false
  - title: "#jamuary2024 05 ZOA (Game of Life seq) & Aparillo"
    youtube_id: "hKCY_YunjG8"
    source: "SynthAddict (YouTube)"
    official: false
mentions:
  - outlet: AudioKit Pro
    title: "ZOA – Living MIDI Sequencer, Built with AudioKit + Interview with Ryan Robinson"
    url: https://audiokitpro.com/zoa/
    date: "2021-11"
    note: "Launch post and developer interview about turning Conway's Game of Life into an AUv3 MIDI sequencer."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://forum.loopypro.com/discussion/47419/zoa-living-midi-sequencer-by-ryan-robinson-released
      note: "Release thread on the Loopy Pro (ex-Audiobus) forum; the developer posts there"
  channels:
    - label: "YouTube (Audio Symmetric)"
      url: https://www.youtube.com/channel/UC9Uka-nFom-pgTB-DftgDvA
    - label: "X"
      url: https://x.com/rygrob
  sentiment: "On the Loopy Pro forum release thread, users liked the clear interface, the depth of settings and the evolving melodies; wishes included per-output octave control, velocity and gate randomisation and step probability. App Store rating 4.8 from 44 ratings (US store, 19 Dec 2026)."
used_by: []
---

## Summary
ZOA is a MIDI sequencer for iPhone, iPad and Mac that turns John Conway's Game of Life into music. Each cell of a grid is a note from the root and scale you choose; as generations pass, cells are born and die, and up to four voices move through the live cells, each with its own rate, movement rule, note length and rhythm pattern, while you tap cells on or off. It makes no sound as an AUv3 plug-in, sending notes and CC to other apps, plug-ins or hardware; the standalone app adds a simple synth for trying it out. It suits synth players and producers who want self-running, scale-locked patterns to drive their instruments.
