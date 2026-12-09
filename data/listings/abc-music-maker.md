---
schema_version: 13
name: "ABC Music Maker"
slug: abc-music-maker
developer: BTA Electronics
developer_note: "Credited as developer and publisher on Steam; no website or other products found"
category: workstations/new-experimental
platforms: [Windows]
platforms_note: "Steam (Windows 10)"
formats: [Standalone]
price_usd: 19.99
price_model: paid
price_note: "$19.99 on Steam (9 Dec 2026)"
difficulty: intermediate
difficulty_reason: "The piano roll is familiar, but the main way in is typing ABC notation, a text format you have to learn."
first_release: "2026-07"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "Steam release 3 Jul 2026; no update notes found"
added: 2026-12-09
keywords:
  - k: lightweight
    why: "Steam pitches it as a 'lightweight notation-first workflow' with a built-in synth, no other software needed."
  - k: low-level
    why: "Music is written note by note as plain-text ABC notation."
  - k: minimal
    why: "Text editor, piano roll and a small mixer in one dark window, General MIDI and DX7-style sounds."
differentiators:
  - text: "Music is typed as ABC notation, a plain-text format, and the text and the piano roll stay in sync as you edit either."
    vs: &peers [1bitdragon, bosca-ceoil-blue, cacophony, chipforge, chunk-daw, cognitone-synfire, craft-forge-synth, dj-studio, five12-numerology, foreverloops-beats, helio, hooktheory-hookpad, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo, ossia-score, output-creator, solid-sound-psx, sound-particles, stargate-daw, suno-studio, tinychip-workstation, wotja, zrythm]
  - text: "Imports .mid files and turns them into ABC text you can edit."
    vs: *peers
  - text: "Plays through a built-in DX7-style FM synth or SF2 soundfonts, or routes up to 16 MIDI channels to a DAW or hardware synth."
    vs: *peers
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/4801960/ABC_Music_Maker/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/4801960/ABC_Music_Maker/
links:
  - label: "Steam page (no developer site)"
    url: https://store.steampowered.com/app/4801960/ABC_Music_Maker/
images:
  - src: /images/tools/abc-music-maker/ui-1.webp
    alt: "ABC Music Maker: a four-track project with a piano roll of coloured notes above an ABC notation editor split into bar columns"
    source: "Image: BTA Electronics"
    permission: "official store page, https://store.steampowered.com/app/4801960/ABC_Music_Maker/ (screenshot 1), downloaded 2026-12-09"
  - src: /images/tools/abc-music-maker/ui-2.webp
    alt: "ABC Music Maker: falling-note view over a piano keyboard, an ABC text editor below and a feature panel on the right"
    source: "Image: BTA Electronics"
    permission: "official store page, https://store.steampowered.com/app/4801960/ABC_Music_Maker/ (screenshot 2), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board; a screenshot shows a 'Community Forum' button in the app"
  channels: []
  sentiment: "Too new to judge: 1 Steam user review on 9 Dec 2026."
used_by: []
---

## Summary
A small music workstation built around ABC notation, the plain-text format folk musicians use to write tunes. You type melodies and parts as text or draw them in a piano roll, with up to 16 voices on General MIDI instruments, loop regions, a multitrack mixer and real-time playback through a built-in FM synth or soundfonts. A MIDI server sends the notes with timing to a DAW, a virtual instrument or a hardware synth, and existing MIDI files import as editable ABC. It's for musicians who'd rather write music as text than click it in.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- text-based / notation-first → suggest: low-level (used); no Feel for "text"

## Missing / to check
- Reality confidence medium and risk "use at your own risk": released 3 Jul 2026 by a developer with no website, other products or presence found, 1 Steam review, no videos or press. A search for "BTA Electronics" with the product name found nothing.
- A Steam screenshot shows the in-app panel calling it "a browser-based multi-track DAW" with an AI Assistant (GitHub Models: GPT-4o, Llama, Grok) that generates and transforms ABC notation, a 3D visualizer and WebM/Opus audio export; none of this is in the Steam description. Likely a web app packaged for desktop. Whether the AI assistant needs the user's own account or key: unknown. `ai` tag not set (side feature).
- Shelf: Steam calls it "a music creation studio built around ABC notation" with a "GUI DAW"; filed under New & experimental as a text-notation take on a DAW. Alternative: Utilities › MIDI tools (it's partly a MIDI server).
- Demos: Steam hosts one trailer; no YouTube copy found.
- Reddit, Equipboard not checked; used by: none found.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad; filed under New & experimental: Steam calls it "a music creation studio built around ABC notation" with a piano-roll "GUI DAW", mixer and built-in synth. Facts from the Steam store API and page only.
- 2026-12-09 differentiators checked against all 16 live listings on the shelf plus the three added in the same Steam round (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) 1bitdragon, chipforge, tinychip-workstation (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against peers added the same day (1bitdragon, chipforge, tinychip-workstation, isolated-frame-neuralbeat-studio, foreverloops-beats, mazetools-mutant, mazetools-soniface): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (craft-forge-synth); still hold, `vs` updated (Claude).
