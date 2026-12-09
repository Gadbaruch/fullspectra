---
schema_version: 13
name: "DefleMask"
slug: deflemask
developer: Pareidolabs
developer_note: "Steam developer and publisher name; the App Store seller is Leonardo Demartino, DefleMask's creator and coder, with designer Darío Génova and coder Francisco Demartino (team on deflemask.com)"
category: workstations/trackers
platforms: [Windows, macOS, Linux, iOS, Android]
platforms_note: "Windows, macOS and Linux via Steam (the site lists Linux under Steam) · macOS 12 or later on the Mac App Store · iOS/iPadOS 15 or later (DefleMask Mobile) · Android on Google Play · Windows build also on itch.io · a free legacy version is offered as a demo"
formats: [Standalone]
prices:
  - { label: "Desktop (Steam, Mac App Store)", platforms: [Windows, macOS, Linux], usd: 14.99, note: "Steam and Mac App Store list price" }
  - { label: "DefleMask Mobile (iOS)", platforms: [iOS], usd: 6.99, note: "App Store" }
price_model: paid
price_note: "Android price on Google Play not checked · the legacy version is free to try as a demo (deflemask.com/get_legacy/) · projects are shared between the mobile and desktop versions"
difficulty: advanced
difficulty_reason: "A tracker with hexadecimal effect commands, plus FM, wavetable and macro instrument editors modelled on real sound chips; the developer's tutorial series starts from the basics."
first_release: "2011-04"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "v2.0.7, 4 Nov 2026 (changelog on deflemask.com); v2.0.0 (5 Jun 2026) added PareidoLink online collaboration. First beta v0.1.0b in Apr 2011; Steam release 2 Jun 2023."
added: 2026-12-09
differentiators:
  - text: "Its PareidoLink rooms let several people write one song together live over the internet, across desktop and mobile versions (beta since v2.0, June 2026)."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, dn-famitracker, furnace, klystrack, lsdj, milkytracker, openmpt, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "A paid app on every platform ($14.99 on Steam and the Mac App Store, $6.99 on iOS), with the old legacy version kept as a free demo."
    vs: *peers
  - text: "Switches a song between consoles on the fly, so a NES tune can be ported to the Genesis, and builds playable ROMs for the original machines."
    vs: *peers
keywords:
  - k: chiptune
    why: "Writes music for the sound chips of the Genesis, Master System, Game Boy, NES, PC Engine, C64, Neo Geo, MSX2 and arcade boards."
  - k: collaborative
    why: "PareidoLink rooms let friends edit the same song live from different devices."
  - k: low-level
    why: "Notes and effect commands are typed into channel columns, and instruments are built from FM operators, macros and wavetables."
  - k: vintage
    why: "Each sound chip is emulated in real time, within the channel limits of the original console."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.deflemask.com/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/2422830/DefleMask/
  - label: "Mac App Store"
    url: https://apps.apple.com/app/id1560048103
  - label: "App Store (iOS)"
    url: https://apps.apple.com/us/app/deflemask-mobile/id1390797126
  - label: "Google Play"
    url: https://play.google.com/store/apps/details?id=com.deflemask.mobile
  - label: "itch.io (Windows)"
    url: https://deflemask.itch.io/windows
links:
  - label: "Developer"
    url: https://www.deflemask.com/
  - label: "Changelog"
    url: https://www.deflemask.com/changelog.txt
  - label: "Legacy version (free demo)"
    url: https://www.deflemask.com/get_legacy/
images:
  - src: /images/tools/deflemask/ui-1.webp
    alt: "DefleMask playing a Genesis song: pattern matrix, FM and PSG channel columns, oscilloscopes for each channel and an on-screen keyboard"
    source: "Image: DefleMask"
    permission: "official site, https://www.deflemask.com/ (screenshot-1), downloaded 2026-12-09; not cropped"
  - src: /images/tools/deflemask/ui-2.webp
    alt: "DefleMask FM instrument editor open over the pattern view, with four operators and their envelope knobs"
    source: "Image: DefleMask"
    permission: "official site, https://www.deflemask.com/ (screenshot-4), downloaded 2026-12-09; not cropped"
demos:
  - title: "DefleMask - A Multi-System Tracker"
    youtube_id: "HgsJDuFRGWo"
    source: "Leonardo Demartino (YouTube)"
    official: true
  - title: "DefleMask Tracker - Tutorial 1: Basics"
    youtube_id: "eGCsrzaIFDE"
    source: "Leonardo Demartino (YouTube)"
    official: true
  - title: "DefleMask Tracker - Tutorial 2: Envelopes (Macros)"
    youtube_id: "yTuw2uf9L5s"
    source: "Leonardo Demartino (YouTube)"
    official: true
  - title: "How to Make 16-Bit SEGA Genesis / Mega Drive Music With DefleMask"
    youtube_id: "Fp1CF_D4Z00"
    source: "Matthew Ivic (YouTube)"
    official: false
  - title: "The Inglebard Deflemask Tutorial episode 01 - How to make music for the Sega Genesis or Mega Drive"
    youtube_id: "MqYdt4E1sBk"
    source: "Inglebard Gaming (YouTube)"
    official: false
  - title: "DefleMask Instrument Tutorial - Sega Genesis / Megadrive FM Sound (part 1 of 3)"
    youtube_id: "wS8edjurjDw"
    source: "debuglive (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Exploring the retro video game-inspired chiptune universe"
    url: https://www.musicradar.com/tutorials/many-games-were-replete-with-quirky-arpeggios-an-abundance-of-pulse-wave-based-lead-melodies-and-generally-frantic-delivery-exploring-the-retro-video-game-inspired-chiptune-universe
    note: "Chiptune feature that names DefleMask as a tracker with its own built-in chip sound generation."
  - outlet: CDM
    title: "Dirtywave M8 has an official iOS app - a great addition to mobile tracker apps"
    url: https://cdm.link/dirtywave-m8-ios/
    note: "Round-up of mobile trackers that mentions DefleMask's ROM export for Genesis, C64, Neo Geo, NES and Game Boy."
community:
  places:
    - type: Discord
      status: official
      url: https://www.deflemask.com/discord
      note: "Linked from deflemask.com"
    - type: Forum
      status: official
      url: https://www.deflemask.com/forum
      note: "Linked from deflemask.com"
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube (Leonardo Demartino)"
      url: https://www.youtube.com/@demartinoleo
used_by: []
---

## Summary
A chiptune tracker for writing music on the sound chips of old consoles and computers, from the Genesis and Game Boy to the C64, NES and Neo Geo. Notes and effects go into channel columns, instruments are built in FM, wavetable, sample and macro editors, and the sound comes from real-time chip emulation; songs export as VGM, WAV, video or ROMs for the original hardware. It's for chiptune musicians and game composers, on desktop and mobile.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Android price on Google Play not checked (play.google.com not reachable here); itch.io price not checked.
- Steam's own platform list was not fully readable; Linux comes from deflemask.com ("Linux: Steam").
- Famous use: deflemask.com says "Many game studios use DefleMask"; developer claim only, no named, sourced use found. Industry use kept at "none found".
- Mentions: MusicRadar and CDM summaries come from search results; pages not read in full. No dedicated review found.
- Reddit and Instagram/TikTok not searched beyond web search; nothing specific found.
- The creator's handle "Delek" appears in search results and old videos but not on the current site.

## History
- 2026-12-09 created and published by agent (batch 13b, thin shelves), requested by Gad. Filed under Workstations › Trackers: the developer calls it "a cross-platform and multi system chiptune music tracker". Facts from deflemask.com (home page, changelog.txt), the Steam page, the Mac App Store and iOS App Store pages, and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
