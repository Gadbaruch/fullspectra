---
schema_version: 13
name: "Cassette Tape Bouncer"
slug: isocube-cassette-tape-bouncer
developer: Isocube Software
category: effects/lo-fi-degrade
platforms: [Windows]
platforms_note: "Windows only (Steam)"
formats: [Standalone]
price_usd: 3.99
price_model: paid
price_note: "$3.99 on Steam (9 Dec 2026)"
difficulty: beginner
difficulty_reason: "The only setting is the tape type: open a WAV, pick one of three, process and save."
first_release: "2026-02"
first_release_confidence: high
last_update: "2026-02"
last_update_note: "Steam release 25 Feb 2026 (version 1.0 in the screenshots); no later updates found"
added: 2026-12-09
tags: [emulation]
differentiators:
  - text: "An offline Windows app that bounces a whole WAV file through a model of a mid-80s three-head cassette deck, rather than a plugin."
    vs: &peers [arturia-tape-mello-fi, baby-audio-super-vhs, crash-united-funkloch, goodhertz-lossy, isocube-bitcrusher-fx, izotope-vinyl, native-instruments-bite, native-instruments-tape-wobble, neold-warble, softube-dirty-tape, unfiltered-audio-lo-fi-af, unfiltered-audio-needlepoint, waves-abbey-road-vinyl, waves-retro-fi, waves-rogue-samptone, xfer-delta-modulator, xln-audio-rc-20-retro-color]
  - text: "No controls besides the tape type (Type I normal, Type II chrome, Type IV metal); the head bump, roll-off, wow, flutter and hiss are set by the model."
    vs: *peers
keywords:
  - k: lo-fi
    why: "Bounces audio to cassette on purpose for its roll-off, wobble and hiss."
  - k: warm
    why: "The developer says the bounce softens transients and removes harshness."
  - k: vintage
    why: "Modelled on a good-quality three-head deck from the mid-1980s."
  - k: minimal
    why: "One choice of three tape types, then process and save."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/4399790/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/4399790/
links:
  - label: "Developer (itch.io)"
    url: https://isocube.itch.io/
images:
  - src: /images/tools/isocube-cassette-tape-bouncer/ui-1.webp
    alt: "Cassette Tape Bouncer: a loaded WAV's details above three tape-type buttons, with Open and Process and Save"
    source: "Image: Isocube Software"
    permission: "official store page, https://store.steampowered.com/app/4399790/ (screenshot), downloaded 2026-12-09"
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
A Windows program that "bounces" audio files to virtual cassette. It models a mid-80s three-head deck (low-frequency head bump, high-frequency roll-off, saturation, wow and flutter, tape hiss and small stereo differences), and your only choice is the tape type: normal, chrome or metal. Its developer is upfront that this degrades the sound on purpose, for the character it adds. It's for game developers and producers who want a whole track or a batch of sounds to come back sounding like tape.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Steam is the only store; not on the developer's itch.io page (9 Dec 2026), so the Steam page is the `url`.
- Risk label: small developer with no site beyond itch.io and Steam; unsigned status not checked.
- Accepted input formats beyond WAV not stated.
- No YouTube videos, press mentions or Reddit threads found. Used by: none found.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Lo-fi & degrade: the developer calls it "a digital approximation" of a mid-80s cassette deck and says "tape bouncing is degradation of the original signal", added for its artefacts. Facts from the Steam API.
