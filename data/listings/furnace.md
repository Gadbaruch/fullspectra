---
schema_version: 13
name: "Furnace"
slug: furnace
developer: tildearrow and contributors
category: workstations/trackers
platforms: [Windows, macOS, Linux]
platforms_note: "Windows, macOS and Linux (packaged by several Linux distributions)"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv2 or later)"
difficulty: advanced
difficulty_reason: "A deep chiptune tracker that emulates dozens of sound chips; each chip has its own quirks."
first_release: "2021"
first_release_confidence: medium
last_update: "2025-06"
last_update_note: "v0.6.8.3 (12 Jun 2025, GitHub release)"
added: 2026-12-07
keywords:
  - k: detailed
    why: "Each chip's own parameters and quirks are exposed channel by channel."
  - k: chiptune
    why: "Emulates many classic console and computer sound chips (FM, PSG and wavetable)."
  - k: hardware-like
    why: "Writes music within the limits of real retro sound chips, which can drive hardware."
differentiators:
  - text: "Emulates many classic sound chips within their real limits, as free, open-source software (GPLv2 or later)."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, klystrack, lsdj, milkytracker, openmpt, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Export for the original hardware, without a paid licence."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://tildearrow.org/furnace/
licence: "GPL-2.0-or-later"
stores: []
links:
  - label: "Developer"
    url: https://tildearrow.org/furnace/
  - label: "Source code and downloads"
    url: https://github.com/tildearrow/furnace
images:
  - src: /images/tools/furnace/ui-1.webp
    alt: "Furnace tracker with pattern, instrument and oscilloscope views"
    source: "Image: tildearrow (Furnace)"
    permission: "official site, https://github.com/tildearrow/furnace (papers/screenshot3.png in the official repository), downloaded 2026-12-07"
demos:
  - title: "Tracking in Furnace: Basics - Impromptu Tutorials"
    youtube_id: "rWH6De_cl4c"
    source: "Spinning Square Waves (YouTube)"
    official: false
  - title: "How to Learn Chiptune Trackers TUTORIAL"
    youtube_id: "Q37XuOLz0jw"
    source: "Button Masher (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/tildearrow/furnace
      note: "Issues and development"
  channels: []
used_by: []
---

## Summary
A free, open-source chiptune tracker that emulates a long list of sound chips from classic consoles and computers, from FM chips to simple square-wave generators. You write music within each chip's real limits and can export it for the original hardware. It runs on Windows, Mac and Linux.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Release cadence: last tagged GitHub release is June 2025; check for newer builds before approval.
- Discord or forum not checked.
- Mentions: none added in this pass; look for independent reviews (CDM, MusicRadar, SOS).
- Used by: none found. Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under New & experimental: a young open-source tracker focused on chip emulation
- 2026-12-07 image from the official GitHub repository; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 chiptune joined the shared Feels list (Gad); pending note removed.
- 2026-12-07 moved to the new Trackers shelf (was workstations/new-experimental, Gad); `tracker` is the shelf now, not a keyword, replaced with `detailed` from the listing's own text.
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 6 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `klystrack` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) LSDj (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `deflemask` (batch 13b): two claims no longer set it apart and were reworded minimally, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
