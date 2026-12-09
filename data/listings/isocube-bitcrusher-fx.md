---
schema_version: 13
name: "BITCRUSHER-FX"
slug: isocube-bitcrusher-fx
developer: Isocube Software
category: effects/lo-fi-degrade
platforms: [Windows]
platforms_note: "Windows only; a single .exe that needs no installation"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Steam", usd: 3.99 }
  - { label: "itch.io", eur: 12.88, note: "pay what you want, at least this" }
price_note: "Steam and itch.io, 9 Dec 2026"
difficulty: beginner
difficulty_reason: "Open a WAV, flip a few switches and sliders along one fixed chain, and save."
first_release: "2026-01"
first_release_confidence: high
last_update: "2026-01"
last_update_note: "Steam release 2 Jan 2026 (version 1.0 in the screenshots); no later updates found"
added: 2026-12-09
differentiators:
  - text: "An offline Windows app rather than a plugin: open a 16-bit, 44.1 kHz WAV, set the chain and save the crushed file."
    vs: &peers [arturia-tape-mello-fi, baby-audio-super-vhs, crash-united-funkloch, goodhertz-lossy, isocube-cassette-tape-bouncer, izotope-vinyl, native-instruments-bite, native-instruments-tape-wobble, neold-warble, softube-dirty-tape, unfiltered-audio-lo-fi-af, unfiltered-audio-needlepoint, waves-abbey-road-vinyl, waves-retro-fi, waves-rogue-samptone, xfer-delta-modulator, xln-audio-rc-20-retro-color]
  - text: "One fixed chain: compressor, drive, low-pass, bitcrusher with an LFO on bit depth, low-pass, then random stutter and glitch dropouts."
    vs: *peers
keywords:
  - k: lo-fi
    why: "Bit depth down to 1 bit and sample-hold rate reduction for a crunchy old-sampler feel."
  - k: glitchy
    why: "Random stutters and micro-dropouts like a failing digital stream."
  - k: gritty
    why: "Drive into the crusher for anything from a subtle edge to full digital distortion."
  - k: minimal
    why: "A single green-on-black screen with one path through the effects."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://isocube.itch.io/bitcrusher-fx
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/4237790/
  - label: "itch.io"
    url: https://isocube.itch.io/bitcrusher-fx
links:
  - label: "Developer (itch.io)"
    url: https://isocube.itch.io/
images:
  - src: /images/tools/isocube-bitcrusher-fx/ui-1.webp
    alt: "BITCRUSHER-FX: the full chain of compressor, drive, filters, bitrate grid, sample hold, stutter and glitch on one screen"
    source: "Image: Isocube Software"
    permission: "official store page, https://store.steampowered.com/app/4237790/ (screenshot), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board"
  channels: []
used_by: []
---

## Summary
A small Windows program that bitcrushes audio files. You open a 16-bit, 44.1 kHz WAV, switch on the stages you want (compressor, drive, filters before and after the crusher, bit depth and sample-rate reduction with an optional LFO, random stutter and glitch dropouts), apply and save. It's for game developers and producers who want broken-robot voices, bad-radio sound or crunchy aliasing without opening a DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Risk label: unsigned single .exe from a small developer with no site beyond itch.io and Steam.
- Only accepts 16-bit, 44.1 kHz WAV files.
- No YouTube videos, press mentions or Reddit threads found. Used by: none found.
- The itch.io minimum price (€12.88) is much higher than Steam's $3.99; both as read on 9 Dec 2026.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Lo-fi & degrade: the developer calls it "a bitcrusher with effects" for "giving audio grit", digital breakup and aliasing. Facts from the Steam API and the itch.io page.
