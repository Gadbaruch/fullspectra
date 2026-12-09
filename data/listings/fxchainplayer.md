---
schema_version: 13
name: "FXChainPlayer"
slug: fxchainplayer
developer: Akustikrausch
developer_note: "Independent developer"
category: utilities/audio-editors
platforms: [Windows, macOS]
platforms_note: "Windows, macOS"
formats: [Standalone]
price_usd: 0
price_model: donation
price_note: "Free download on itch.io (name your own price)"
difficulty: beginner
difficulty_reason: "An audio player with plugin slots."
first_release: "2026-06"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "Updated on itch.io 2026-11"
added: 2026-12-09
differentiators:
  - text: "A desktop audio player for nearly every format, including DSD, tracker modules and C64 SID files."
    vs: &peers [acon-digital-acoustica-8, audacity, izotope-rx, ocenaudio, rogue-amoeba-fission, steinberg-spectralayers-pro, steinberg-wavelab-pro, twistedwave-audio-editor, wooji-juice-hokusai-audio-editor, photosounder]
  - text: "A real-time VST3/AU effect chain in the playback engine, and bounce to file."
    vs: *peers
  - text: "A dual-deck DJ mode."
    vs: *peers
keywords:
  - k: real-time
    why: "Effects while it plays."
  - k: detailed
    why: "Almost every format."
  - k: lightweight
    why: "No DAW required."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://akustikrausch.itch.io/fxchainplayer
links:
  - label: itch.io
    url: https://akustikrausch.itch.io/fxchainplayer
images:
  - src: /images/tools/fxchainplayer/interface.webp
    alt: "FXChainPlayer: a large blue waveform with transport, a plugin chain and level meters"
    source: "Image: Akustikrausch (itch.io page)"
    permission: "official page, https://akustikrausch.itch.io/fxchainplayer, downloaded 2026-12-09"
demos:
  - title: "FXChainPlayer — Ultimate VST3 Audio Player + DJ Mode + Tracker Support"
    youtube_id: "a2XQ1KDnYSk"
    source: "Akustikrausch (YouTube)"
    official: true
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A music player that plays almost anything, from FLAC and DSD to tracker modules and chiptune files, and runs it through your own plugins in real time. Bake the chain into a file or mix two decks.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Release month estimated from itch.io upload order (no date shown on the page).

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Audio editors: a player with a plugin chain.
- 2026-12-09 peer re-check (Steam round): photosounder joined the shelf; differentiators still hold, added to `vs`.
