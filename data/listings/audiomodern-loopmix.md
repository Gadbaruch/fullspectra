---
schema_version: 14
name: "Loopmix"
slug: audiomodern-loopmix
developer: Audiomodern
developer_note: "Also makes Playbeat, Riffer, Chordjam, Soundbox and Gatelab"
category: instruments/sample-based/samplers
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.12 or later, Windows 10 or later (developer page); iPad only on iOS (iPadOS 13 or later); time-stretching by Zynaptiq ZTX; three activations per serial; also VST2 on desktop"
formats: [VST3, AU, AAX, AUv3, Standalone]
price_model: paid
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 69, eur: 69, note: "Mac and Windows plug-in and standalone" }
  - { label: "iPad", platforms: [iOS], usd: 17.99, eur: 19.99, note: "App Store, standalone, AUv3 and IAA" }
price_note: "Free desktop trials for Mac and Windows · the iPad app is a separate App Store purchase · €69 read on an archived copy of the developer page (Feb 2026, audiomodern.com itself shows a Cloudflare check); $69 from KVR's list price and Rekkerd"
difficulty: intermediate
difficulty_reason: "Random gives a remix at once, but six editing tabs with locks, bounds and MIDI mapping take time to learn; MusicRadar's review wished for an in-app tutorial."
first_release: "2022-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "1.2.0 on the App Store (3 Nov 2026: new time-stretch, pitch and formant engine); KVR lists desktop 1.2.0 without a date"
added: 2026-12-14
differentiators:
  - text: "Plays up to six loops at once, each with its own step sequencer plus Rearrange, Reverse, Density, Volume and Pitch lanes that can be randomised, locked or bounded."
  - text: "Disintegration mode strips a loop down over a set number of bars, and Infinity mode re-randomises at set intervals."
  - text: "Exports each track's pattern as MIDI as well as audio stems, and can send MIDI to other plug-ins or hardware."
  - text: "Has an iPad version that runs standalone or as an AUv3, sold separately from the desktop plug-in."
tags: [generative]
peers_checked: 2026-12-19
keywords:
  - k: loop-based
    why: "Built around loading up to six loops and remixing them."
  - k: generative
    why: "Randomisation algorithms write new remixes of the loaded loops, up to 24 at a time."
  - k: glitchy
    why: "Per-step beat repeats, reverses and pitch jumps chop loops into stuttering patterns."
  - k: live
    why: "A two-octave performance keyboard triggers stems, sequences and stored remixes, with MIDI mapping."
  - k: playful
    why: "Hitting random until a remix catches your ear is the core of it."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://audiomodern.com/shop/plugins/loopmix/
stores:
  - label: "Audiomodern shop (desktop)"
    url: https://audiomodern.com/shop/plugins/loopmix/
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/loopmix/id1640487139
links:
  - label: "Developer"
    url: https://audiomodern.com/shop/plugins/loopmix/
  - label: "KVR product page"
    url: https://www.kvraudio.com/product/loopmix-by-audiomodern
images:
  - src: /images/tools/audiomodern-loopmix/ui-density.webp
    alt: "Loopmix's main view on the Density tab: six colour-coded loop tracks cut into steps, with the stems, sequencer and remix keyboards below"
    source: "Image: Audiomodern"
    permission: "official store page, https://apps.apple.com/us/app/loopmix/id1640487139 (iPad screenshot 3, cropped to the screen), downloaded 2026-12-14"
  - src: /images/tools/audiomodern-loopmix/ui-export.webp
    alt: "Loopmix's export panel: six audio stems and six MIDI sequences, plus the full loop and full sequence, ready to drag out"
    source: "Image: Audiomodern"
    permission: "official store page, https://apps.apple.com/us/app/loopmix/id1640487139 (iPad screenshot 4, cropped to the screen), downloaded 2026-12-14"
demos:
  - title: "LOOPMIX by Audiomodern | Complete Overview"
    youtube_id: "LVE5cE8LmGA"
    source: "Audiomodern (YouTube)"
    official: true
  - title: "Loopmix | Audiomodern: Detailed Walkthrough, Preset Demo & Review (iOS / Desktop)"
    youtube_id: "zbtQxqMPal0"
    source: "Gavinski's Tutorials (YouTube)"
    official: false
  - title: "Audiomodern Loopmix Review"
    youtube_id: "pgxIgOuQyDA"
    source: "Beat Spot (YouTube)"
    official: false
  - title: "Perfect tool for loop chopping? AudioModern Loopmix"
    youtube_id: "Zt1KKiO_K-w"
    source: "Dirty Secretz (YouTube)"
    official: false
  - title: "Audiomodern Loopmix - Tutorial 1: Getting Started"
    youtube_id: "SWlWWe3V3Dc"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
  - title: "Audiomodern Loopmix - Tutorial 3: re-arrange, reverse, density, volume and pitch tracks"
    youtube_id: "hFxZ4gLIFzk"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
  - title: "Loopmix by Audiomodern Tutorial l Chop up trap loops"
    youtube_id: "4UchmkL3_UU"
    source: "Mr Cru2 (YouTube)"
    official: false
  - title: "Loopmix MIDI Tutorial: Stems, Sequence & Remix l Audiomodern Plugin NEW"
    youtube_id: "k9ipb0vzgvg"
    source: "Mr Cru2 (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Audiomodern Loopmix review"
    url: https://www.musicradar.com/reviews/audiomodern-loopmix
    date: "2022-12"
    note: "Review of the six-track loop remixer: praises its randomisation, performance tools and factory library; misses per-stem timing control and an in-app tutorial."
  - outlet: Gearnews
    title: "Audiomodern Loopmix is a complex loop plugin for any genre"
    url: https://www.gearnews.com/audiomodern-loopmix-is-an-advanced-real-time-loop-plugin-for-any-genre/
    date: "2022-11"
    note: "Launch news: six channels, each with a sequencing engine, randomisation and time-stretching, and MIDI mapping for playing it like an instrument."
  - outlet: MusicRadar
    title: "Audiomodern's Loopmix promises to remix your sample library"
    url: https://www.musicradar.com/news/audiomodern-loopmix-news
    date: "2022-11"
    note: "Launch news covering per-step reverse, slice and pitch, plus the Disintegration and Infinity modes."
  - outlet: Rekkerd.org
    title: "Audiomodern updates Loopmix, releases free Blend II expansion"
    url: https://rekkerd.org/audiomodern-updates-loopmix-releases-free-blend-ii-expansion/
    date: "2023-02"
    note: "Version 1.1.0 adds cross-fade smoothing, per-track pan, track lock and more audio file types."
  - outlet: Synthtopia
    title: "Audiomodern Intros Loopmix Creative Loop Remixer For iOS, Mac & Windows"
    url: https://www.synthtopia.com/content/2022/11/05/audiomodern-intros-loopmix-creative-loop-remixer-for-ios-mac-windows/
    date: "2022-11"
    note: "Launch news with the full feature list and formats, including standalone and multi-out on desktop."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.audiomodern.com/
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/user/audiomodern
    - label: "Instagram"
      url: https://www.instagram.com/audiomodern/
    - label: "Facebook"
      url: https://www.facebook.com/Audiomodern
    - label: "X"
      url: https://twitter.com/Audiomodern
used_by: []
---

## Summary
A loop remixer you play like an instrument. Load up to six loops (your own or from the 1.6 GB factory library), and it time-stretches them to your tempo and cuts each into steps you can sequence, rearrange, reverse, repeat, pitch and level by hand or with its randomisation algorithms. A keyboard triggers stems, patterns and stored remixes, and the results drag out as audio or MIDI. It's for beatmakers and sample-based producers who want new arrangements and glitches from loops they already have.
