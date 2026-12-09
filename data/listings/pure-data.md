---
schema_version: 13
name: "Pure Data"
slug: pure-data
developer: Miller Puckette
developer_note: "Developed by Miller Puckette (UC San Diego) since 1996, with community contributors; Puckette also created the original Max"
category: workstations/modular-patching
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 10.10 or newer, Windows (64-bit), Linux and other Unix systems from source · runs on small boards such as Raspberry Pi"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD-style licence)"
difficulty: expert
difficulty_reason: "A visual programming language: you build everything from low-level objects, with sparse, technical docs."
first_release: "1996"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "Pd 0.57-0 is the current stable release on Miller Puckette's page (7 Dec 2026); packaged by Arch Linux in Oct 2026. Test build 0.57-1test1 also out."
added: 2026-12-07
differentiators:
  - text: "The open-source visual language started by Miller Puckette in 1996."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plogue-bidule, plugdata, symbolic-sound-kyma, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Vanilla Pd is small and runs almost anywhere."
    vs: *peers
keywords:
  - k: low-level
    why: "Patch sound and control from basic objects: oscillators, delays, math, messages."
  - k: modular
    why: "Objects wired with patch cords; anything can connect to anything."
  - k: experimental
    why: "A long-standing tool for computer music research, installations and odd instruments."
  - k: audiovisual
    why: "Video and 3D through libraries such as Gem, alongside audio."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://puredata.info/
licence: "BSD-style (Standard Improved BSD License, per the Pd source; to check)"
stores: []
links:
  - label: "Pd community site"
    url: https://puredata.info/
  - label: "Downloads (Miller Puckette)"
    url: http://msp.ucsd.edu/software.html
  - label: "Pd manual"
    url: http://msp.ucsd.edu/Pd_documentation/index.htm
  - label: "External libraries and other Pd flavours"
    url: https://puredata.info/downloads
  - label: GitHub
    url: https://github.com/pure-data/pure-data
  - label: "plugdata (Pd as a plugin)"
    url: https://plugdata.org/
images:
  - src: /images/tools/pure-data/ui-1.webp
    alt: "Pure Data patch with mtof, osc~ and dac~ objects"
    source: "Image: Miller Puckette / Pd manual"
    permission: "official documentation, http://msp.ucsd.edu/Pd_documentation/2.theory.of.operation.htm, downloaded 2026-12-07"
  - src: /images/tools/pure-data/ui-2.webp
    alt: "Pure Data synthesis patch from the Pd manual"
    source: "Image: Miller Puckette / Pd manual"
    permission: "official documentation, http://msp.ucsd.edu/Pd_documentation/2.theory.of.operation.htm, downloaded 2026-12-07"
demos:
  - title: "Pure Data: everything you need to know to get started, Part 1"
    youtube_id: "gk7TNjw41JQ"
    source: "Fyodor Stepanov (YouTube)"
    official: false
  - title: "Pure Data novice lesson for absolute beginner"
    youtube_id: "IlBZo5OfiAQ"
    source: "Smomid (YouTube)"
    official: false
  - title: "Intro to Pure Data 1: Algorithmic MIDI Out"
    youtube_id: "yU0MIPYj-mc"
    source: "Simon Hutchinson (YouTube)"
    official: false
  - title: "Pure Data Tutorial: Simple waveforms"
    youtube_id: "ZTzAPR-9ovM"
    source: "Sound Codex (YouTube)"
    official: false
  - title: "02 Pure Data Tutorial - Patcher and Objects"
    youtube_id: "YxpyVmRvkiY"
    source: "Tobias Hartmann (YouTube)"
    official: false
  - title: "Simple Sound File Player in Pd Vanilla"
    youtube_id: "jAc3gmz2gYw"
    source: "Sound Codex (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Miller Puckette, creator of Max and Pd, on how he's patching his way to remote collaboration"
    url: https://cdm.link/miller-puckette-creator-of-max-and-pd-on-how-hes-patching-his-way-to-remote-collaboration/
    note: "Interview with Pd's creator."
  - outlet: "CDM"
    title: "Pd 0.57 inbound"
    url: https://cdm.link/pd-0-57-inbound/
    note: "What's coming in 0.57, including curly braces in patches."
  - outlet: "CDM"
    title: "Pure Data is running in the browser, for free"
    url: https://cdm.link/pure-data-is-running-in-the-browser-for-free-web-based-sound-patching/
    note: "Pd ported to the web."
  - outlet: "Synthtopia"
    title: "Make Custom Oscillators For Korg 'Logue Synthesizers Using Pure Data Visual Programming"
    url: https://www.synthtopia.com/content/2025/05/07/make-custom-for-korg-logue-instruments-visually-using-pure-data/
    date: "2025-05"
    note: "Pd used to build oscillators for Korg hardware."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.puredata.info/
      note: "Pd community forum, part of puredata.info"
    - type: "Community site"
      status: official
      url: https://puredata.info/community
    - type: GitHub
      status: official
      url: https://github.com/pure-data/pure-data
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Seen as Max's free cousin: stable and everywhere (from Raspberry Pi to game engines), with a plain interface; forks like Purr Data and plugdata add polish."
used_by:
  - who: "The Flashbulb (Benn Jordan, producer)"
    what: "Says he still likes Reaktor and Pure Data a lot and uses Pd for physically modelled sounds. (MusicTech interview, Feb 2018)."
    source_url: https://musictech.com/features/flashbulb-interview/
---

## Summary
The open-source visual programming language for sound and media, started by Miller Puckette in 1996: you place objects in a patch and connect them with cords to build synths, effects, sequencers and interactive systems from the ground up. "Vanilla" Pd is small and runs almost anywhere; a library manager (Deken) adds community externals, and forks such as Purr Data and plugdata build on it.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Filed under Workstations › Modular & patching: the skill names Pure Data as a visual patcher for this shelf (puredata.info calls it "an open source visual programming language for multimedia"). Code › Audio languages is the alternative.
- Licence wording not checked against the LICENSE file.
- puredata.info sits behind a bot check; content read in the browser.
- No official YouTube channel found; demos are independent tutorials.
- Used by: one sourced claim. Ryoji Ikeda (FACT) and Myriam Bleau (CDM) mentions were search snippets only; not read. Equipboard not checked.
- Reddit (r/puredata) not checked.
- Externals, abstractions and patches are add-ons: not listed. plugdata has its own listing.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: visual patcher, per the skill's rule for Pure Data
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
