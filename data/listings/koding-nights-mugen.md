---
schema_version: 13
name: "MuGen - The Music Generator"
slug: koding-nights-mugen
developer: Koding Nights
developer_note: "Norwegian indie developer (Koding Nights / DKIT AS), per its press kit"
category: utilities/midi-tools
platforms: [Windows]
platforms_note: "Windows PC, sold on Steam and itch.io"
formats: [Standalone]
price_usd: 24.99
price_model: paid
price_note: "$24.99 on itch.io, $29.99 on Steam (list prices, 9 Dec 2026); generated music is royalty-free"
difficulty: beginner
difficulty_reason: "Pick a key, tempo and structure and press generate; the advanced chord, rhythm and density controls are optional."
first_release: "2021-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Early Access 7 Dec 2021, full release 18 Oct 2022 (press kit); version 3.0 in June 2026, 3.1 (SoundFonts, WAV/MP3 export) on 4 Dec 2026 (Steam news, itch.io devlog)"
added: 2026-12-09
differentiators:
  - text: "A standalone app that writes whole multi-track songs (melody, counter-melody, chords, bass and drums) in one pass, then exports each part as its own MIDI file."
    vs: &peers [almamplayer, armonymaker, audiomodern-riffer, auxdemux-kollatz, dystopian-waves-krusis, feelyoursound-chordpotion, fugue-machine-rubato, hand-link, imitone, landr-composer, melodizer, midinous, mixed-in-key-captain-plugins, omg-instruments-bluearp, pitch-innovations-fluid-chords-2, pocketdial, scaler-music-scaler-3, signls, skynr-midi, stochas, trackbout-ripchord, tram-sequencer, w-a-production-instachord-2, xfer-cthulhu, zaneh-piano-trainer, wholetone-games-i-cant-believe-its-not-music, tranczmeq-melody-explorer, oz-chord-player, mpe-keys]
  - text: "Seeded generation: keep a seed to get the same song back or explore controlled variations of it."
    vs: *peers
  - text: "Sets section-by-section structure (intro, verse, chorus, bridge) and progressions before generating, aimed at game, video and practice music."
    vs: *peers
keywords:
  - k: generative
    why: "Guided randomisation plus music-theory rules write a new song on every run."
  - k: automatic
    why: "One click produces a finished multi-track MIDI arrangement."
  - k: scale-locked
    why: "Every part follows the chosen key, scale or mode and progression."
  - k: high-level
    why: "You set intent (structure, melody type, beat) rather than writing notes."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://kodingnights.itch.io/mugen
stores:
  - label: "itch.io"
    url: https://kodingnights.itch.io/mugen
  - label: "Steam"
    url: https://store.steampowered.com/app/1806340/
links:
  - label: "Press kit"
    url: https://dkit.no/kodingnights/press/mugen/
  - label: "Devlog"
    url: https://kodingnights.itch.io/mugen/devlog
images:
  - src: /images/tools/koding-nights-mugen/ui-1.webp
    alt: "MuGen Compose tab: song setup (tempo, key, scale, beat, melody type, structure), section progressions and the Generate song button"
    source: "Image: Koding Nights"
    permission: "official store page, https://store.steampowered.com/app/1806340/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/koding-nights-mugen/ui-2.webp
    alt: "MuGen Arrange tab: a list of generated tracks with instruments, enable switches and per-track generation options"
    source: "Image: Koding Nights"
    permission: "official store page, https://store.steampowered.com/app/1806340/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/koding-nights-mugen/ui-3.webp
    alt: "MuGen Mixer tab: player, MIDI output selector, note context and per-track solo, mute and MIDI export"
    source: "Image: Koding Nights"
    permission: "official store page, https://store.steampowered.com/app/1806340/ (screenshot), downloaded 2026-12-09"
demos:
  - title: "MuGen - The Music Generator - Advanced Tutorial"
    youtube_id: "Xe_EU2lpAj0"
    source: "Koding Nights (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/qBfGppePvy
      note: "Linked from the Steam store page (9 Dec 2026)"
    - type: Forum
      status: official
      url: https://kodingnights.itch.io/mugen/community
      note: "itch.io community board"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@KodingNightsIndie
    - label: "Bluesky"
      url: https://bsky.app/profile/kodingnights.bsky.social
    - label: "X"
      url: https://x.com/KodingNights
  sentiment: "Steam reviews are mixed (57% positive of 14)."
used_by: []
---

## Summary
A Windows app that writes original, royalty-free songs as MIDI. You set a seed, tempo, key, scale, beat, melody type and song structure, choose instruments and drums, then generate; the result plays inside the app and exports as a full song or as separate MIDI tracks for a DAW, notation program or game engine. Version 3.1 added SoundFont playback and WAV/MP3 export. It's for game developers, video makers and musicians who want quick, editable starting points.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- royalty-free → leave in summary (licensing, not a Feel)

## Missing / to check
- Mentions: targeted searches (KVR, Synthtopia, MusicRadar, Gearnews, BPB, CDM, Rekkerd) found nothing about this MuGen (results were MIDIGEN and the M.U.G.E.N fighting-game engine). Reddit not searchable from this session.
- Itch.io description mentions "AI"; the Steam page describes guided randomisation plus music-theory rules and has no AI disclosure. Not tagged `ai`.
- Only one YouTube video found (official advanced tutorial); the channel has example videos not individually checked.
- Used by: none found; not expected.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Utilities › MIDI tools: the developer calls it "a generative MIDI composer" whose output is MIDI for other tools. Facts from the Steam page and API, itch.io page and devlog, press kit, Steam news and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peer(s) mpe-keys, oz-chord-player, tranczmeq-melody-explorer (Steam round): still hold, `vs` updated (Claude).
- 2026-12-10 audit: removed a stray `</content>` line left in the file when it was written; it showed as text on the page (mechanical, Claude).
