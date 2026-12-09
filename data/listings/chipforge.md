---
schema_version: 13
name: "Chipforge"
slug: chipforge
developer: John Augustino Spounias
developer_note: "Steam developer and publisher; the legal notice reads 'Chipforge © 2026 John Spounias'"
category: workstations/new-experimental
platforms: [Linux]
platforms_note: "64-bit Linux (x86_64) with PipeWire audio and a desktop environment. Steam also ticks Windows, but its description and chipforge.lol describe a Linux release only; Steam Deck support was still being tested."
formats: [Standalone]
price_usd: 14.99
price_model: paid
price_note: "$14.99 on Steam (launch discount to $11.24 ended 25 Nov 2026). The optional AI composer needs your own API key from a supported provider, billed by that provider."
difficulty: intermediate
difficulty_reason: "Picking a style and letting it play is immediate, but the pattern editing, Forge sound editors, VOX voice and performance memories take time to learn."
first_release: "2026-11"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Steam release 11 Nov 2026 (build 4.5.x; the site shows 4.5.7, Steam screenshots 4.5.9). An earlier itch.io Linux build is mentioned in search results; date not found."
added: 2026-12-09
differentiators:
  - text: "Generates grooves from 59 musical styles that you then edit note by note, and an Auto DJ mutates and blends styles while it plays."
    vs: &peers [1bitdragon, abc-music-maker, bosca-ceoil-blue, cacophony, chunk-daw, cognitone-synfire, craft-forge-synth, dj-studio, five12-numerology, foreverloops-beats, helio, hooktheory-hookpad, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo, ossia-score, output-creator, solid-sound-psx, sound-particles, stargate-daw, suno-studio, tinychip-workstation, wotja, zrythm]
  - text: "Pairs the music with ten reactive visual scenes and exports music videos or records a live audiovisual set."
    vs: *peers
  - text: "A synthetic singing voice track (VOX Forge) with pitched vowels and harmonics, next to six instrument tracks and a PipeWire sampler."
    vs: *peers
  - text: "Optional AI composer driven by plain-language instructions, using your own provider API key; synthesis, generation and Auto DJ run locally without it."
    vs: *peers
tags: [ai, generative]
keywords:
  - k: generative
    why: "Each of its 59 styles writes notes, bass and drums for you, and Auto DJ keeps changing them."
  - k: audiovisual
    why: "Ten reactive visual scenes, music-video export and live audiovisual recording."
  - k: chiptune
    why: "The developer leads with chiptune grooves, next to heavy bass and beats."
  - k: live
    why: "Ten performance memories, queued changes and bar-aligned transitions for playing it as a set."
  - k: evolving
    why: "Auto DJ mutates patterns and blends styles over time, with a control for how much changes."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://chipforge.lol/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/5438700/Chipforge/
links:
  - label: "Developer"
    url: https://chipforge.lol/
images:
  - src: /images/tools/chipforge/ui-1.webp
    alt: "Chipforge main screen: music deck with track patterns, a visual stage with an oscilloscope and charms, a drum grid and sample pads"
    source: "Image: John Spounias"
    permission: "official store page, https://store.steampowered.com/app/5438700/Chipforge/ (screenshot), downloaded 2026-12-09; not cropped"
  - src: /images/tools/chipforge/ui-2.webp
    alt: "Chipforge Auto DJ page: transition and mutation settings and a list of styles to blend"
    source: "Image: John Spounias"
    permission: "official store page, https://store.steampowered.com/app/5438700/Chipforge/ (screenshot), downloaded 2026-12-09; not cropped"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: official
      url: https://steamcommunity.com/app/5438700/discussions/
      note: "Steam discussions"
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A Linux synthesizer and generative music workstation that starts from one of 59 styles and builds a chiptune, bass-heavy or beat-driven groove you can then take apart. You edit melodies, basslines and drums, design sounds in the Forge editors, shape a synthetic singing voice, and record and chop samples, while reactive visuals play along. Performance memories and an Auto DJ that mutates and blends styles turn it into a live instrument, and it exports WAV, MIDI, stems, music videos and shareable project files. It's for Linux musicians who want a self-running groove machine they can steer and perform.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Risk label "use at your own risk": a one-person, brand-new (Nov 2026) app with no reviews, press or independent videos found, and itch.io search results label it AI-assisted (page returned 404 when fetched). Sold through Steam. Reconsider after it has a track record.
- Platforms: Steam ticks Windows, but the Windows requirements list no OS and both the Steam text ("for Linux") and chipforge.lol describe Linux only. Listed as Linux; re-check.
- chipforge.lol is out of date (still says price and release date are unannounced); Steam is the source for price and date.
- AI tag: the AI composer is optional and uses external providers (your API key); core generation is rule-based and local.
- No YouTube demos found (searches return unrelated results); Steam hosts two trailers that aren't on YouTube.
- Alternative shelf: Toys › Generative pieces; filed in Workstations because it edits and exports full arrangements, stems and MIDI.
- Used by: none found.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Workstations › New & experimental: Steam calls it "a playable synthesizer and generative music workstation for Linux". Facts from the Steam store API, chipforge.lol and search results.
- 2026-12-09 differentiators re-checked against new shelf peer(s) foreverloops-beats, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (craft-forge-synth); still hold, `vs` updated (Claude).
