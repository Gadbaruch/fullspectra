---
schema_version: 13
name: "funkloch"
slug: crash-united-funkloch
developer: Crash United
developer_note: "Independent developer of klattsch and funkloch"
category: effects/lo-fi-degrade
platforms: [Windows, macOS, Linux]
platforms_note: "Windows, macOS, Linux"
formats: [VST3, AU, CLAP]
price_usd: 0
price_model: donation
price_note: "Pay what you want on itch.io (in development) · payers get the planned retail version free"
difficulty: intermediate
difficulty_reason: "Many codec and network-glitch controls."
first_release: "2026-11"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Updated on itch.io 2026-12"
added: 2026-12-09
differentiators:
  - text: "Runs audio through real digital telephony codecs (LPC, GSM and more) as a plugin."
    vs: &peers [arturia-tape-mello-fi, baby-audio-super-vhs, goodhertz-lossy, izotope-vinyl, native-instruments-bite, native-instruments-tape-wobble, neold-warble, softube-dirty-tape, unfiltered-audio-lo-fi-af, unfiltered-audio-needlepoint, waves-abbey-road-vinyl, waves-retro-fi, waves-rogue-samptone, xfer-delta-modulator, xln-audio-rc-20-retro-color, isocube-bitcrusher-fx, isocube-cassette-tape-bouncer]
  - text: "Simulates weak signal, bit flips, packet loss and jitter."
    vs: *peers
  - text: "Chain several call legs, from mobile to landline."
    vs: *peers
keywords:
  - k: lo-fi
    why: "Phone-call quality."
  - k: glitchy
    why: "Packet loss and bit errors."
  - k: realistic
    why: "Real codecs."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://funkloch.digital
links:
  - label: itch.io
    url: https://crashunited.itch.io/funkloch
  - label: Developer
    url: https://funkloch.digital
images:
  - src: /images/tools/crash-united-funkloch/interface.webp
    alt: "funkloch plugin: a green codec spectrogram display above codec, signal and glitch controls"
    source: "Image: Crash United (itch.io page)"
    permission: "official page, https://crashunited.itch.io/funkloch, downloaded 2026-12-09"
demos:
  - title: "funkloch: bad cell signal in your DAW"
    youtube_id: "DYZwRlynh0I"
    source: "Crash United (YouTube)"
    official: true
  - title: "I turned my viral speech synth into a VST plugin"
    youtube_id: "KQS8zvZNZ48"
    source: "Crash United (YouTube)"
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
An effect that makes anything sound like a bad digital phone call, because it actually encodes your audio with real phone and radio codecs and decodes it again. Then break the connection with dropouts, bit errors and jitter.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Nothing outstanding.

## History
- 2026-12-09 created and published by Claude from the discovery queue (100-candidate run requested by Gad); filed under Lo-fi & degrade: a digital phone-line emulator.
- 2026-12-09 peer re-check (Steam round): isocube-bitcrusher-fx, isocube-cassette-tape-bouncer joined the shelf; differentiators still hold, added to `vs`.
