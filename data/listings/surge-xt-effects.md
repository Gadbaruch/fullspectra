---
schema_version: 13
name: Surge XT Effects
slug: surge-xt-effects
developer: Surge Synth Team
developer_note: "Volunteer open-source team behind Surge XT"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "Installed with Surge XT (same installer, same platforms)"
formats: [VST3, AU, CLAP, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0), bundled with Surge XT"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "One effect at a time with clear controls, but there are many algorithms with technical parameters (tape hysteresis, spectral, etc.)."
first_release: "2022-01"
first_release_confidence: medium
last_update: "2024-08"
last_update_note: "Ships with Surge XT 1.3.4 (11 Aug 2024); nightlies continue"
added: 2026-12-07
differentiators:
  - text: "Free and open source, and one of two plugins on this shelf that run on Linux."
    vs: &peers [apogee-clearmountain-domain, arturia-bus-force, arturia-efx-ambient, arturia-mix-drums, baby-audio-magic-dice, baby-audio-spaced-out, baby-audio-transit-2, brainworx-bx-console-ssl-4000-e, brainworx-bx-masterdesk, brainworx-bx-tonebox, darktype-bassify, devious-machines-infiltrator, eventide-physion-mk-ii, heavyocity-punish, ik-multimedia-amplitube-5, ik-multimedia-tonex, izotope-fxeq, izotope-neutron-5, izotope-stutter-edit-2, klevgrand-stark, korg-kaoss-pad, lindell-80-series, luma-audio-luma-fx, lunacy-beam, ml-sound-lab-amped-omni, native-instruments-guitar-rig, roland-jc-120, scaler-music-liquify, soundtoys-effect-rack, two-notes-genome, u-he-uhbik-2, unfiltered-audio-byome, unfiltered-audio-triad, universal-audio-paradise-guitar-studio, waves-abbey-road-tg-mastering-chain, waves-abbey-road-tg12345, waves-audiotrack, waves-butch-vig-vocals, waves-cla-bass, waves-cla-drums, waves-cla-echosphere, waves-cla-effects, waves-cla-epic, waves-cla-guitars, waves-cla-mixdown, waves-cla-mixhub, waves-cla-unplugged, waves-cla-vocals, waves-eddie-kramer-bass-channel, waves-eddie-kramer-drum-channel, waves-eddie-kramer-effects-channel, waves-eddie-kramer-guitar-channel, waves-eddie-kramer-vocal-channel, waves-greg-wells-mixcentric, waves-greg-wells-pianocentric, waves-greg-wells-voicecentric, waves-infected-mushroom-pusher, waves-jjp-bass, waves-jjp-cymbals-percussion, waves-jjp-drums, waves-jjp-guitars, waves-jjp-strings-keys, waves-jjp-vocals, waves-kramer-hls-channel, waves-lofi-space, waves-magma-tube-channel-strip, waves-maserati-acg, waves-maserati-b72, waves-maserati-drm, waves-maserati-grp, waves-maserati-gti, waves-maserati-vx1, waves-renaissance-channel, waves-scheps-omni-channel, waves-scheps-parallel-particles, waves-space-rider, waves-ssl-e-channel, waves-ssl-ev2-channel, waves-ssl-g-channel, xln-audio-db-30-drum-butter, zynaptiq-wormhole, ujam-finisher-retro, harrison-32classic-channel-strip, excite-audio-lifeline-console, daniel-gergely-diffuse]
  - text: "One effect per instance, picked from the Surge XT synth's full list, including a tape model by Jatin Chowdhury."
    vs: *peers
  - text: "Also available as CLAP, LV2 and standalone."
    vs: *peers
keywords:
  - k: experimental
    why: "Goes beyond the basics, e.g. Jatin Chowdhury's tape model with hysteresis and loss controls."
  - k: spacey
    why: "Reverbs and delays from the synth's effects section."
  - k: cheap-but-special
    why: "Free; whole One Synth Challenge tracks have been made with it."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://surge-synth-team.org/surge-xt/
stores: []
links:
  - label: Developer
    url: https://surge-synth-team.org/surge-xt/
  - label: Downloads (with Surge XT)
    url: https://surge-synth-team.org/surge-xt/downloads
  - label: Source code (GitHub)
    url: https://github.com/surge-synthesizer/surge
images:
  - src: /images/tools/surge-xt-effects/ui.webp
    alt: "Surge XT Effects with the Tape effect loaded"
    source: "Image: Surge Synth Team"
    permission: "official site, https://surge-synth-team.org/surge-xt/, downloaded 2026-12-07"
demos: []
mentions:
  - outlet: "MusicRadar"
    title: "Fantastic (free) synths and how to use them: Surge XT"
    url: https://www.musicradar.com/how-to/fantastic-free-synths-surge-xt
    date: "2022-12"
    note: "Points out the effects install as a separate plug-in usable on any channel."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/spGANHw
    - type: GitHub Issues
      status: official
      url: https://github.com/surge-synthesizer/surge/issues
  channels:
    - label: YouTube
      url: https://www.youtube.com/channel/UCnnNU3VTqBMeUaemAZVWIFg
used_by: []
---

## Summary
The effects section of Surge XT as its own plug-in, installed alongside the synth: one effect per instance, picked from the synth's full list (delays, reverbs, distortion, EQs, modulation, a tape model by Jatin Chowdhury and more). Free and open source. For anyone who wants Surge's effects on audio tracks.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Formats assumed the same as Surge XT's installer (downloads page lists formats per package, not per plug-in). Check that the Effects plug-in ships as standalone and LV2 too.
- Effect list not enumerated here (the synth page says 27 algorithms per a search summary; not read on the official page).
- No dedicated demos found; demos left empty.
- Consider merging into the Surge XT listing instead of a separate entry.

## History
- 2026-12-07 draft created by agent (maker crawl: Surge Synth Team), requested by Gad. Filed under Multi-FX: one plug-in giving access to Surge XT's full effect list.
- 2026-12-07 approved by Gad ("approve all")
- 2026-12-07 backfilled to v13 (judgement, Claude): 3 differentiators, checked against all 61 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (ik-multimedia-amplitube-5); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (izotope-neutron-5); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (izotope-stutter-edit-2); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (devious-machines-infiltrator); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (korg-kaoss-pad); still hold, `vs` updated (Claude).
- 2026-12-08 checked differentiators against new shelf peer ik-multimedia-tonex: still hold; added to vs (agent loop).
- 2026-12-08 differentiators re-checked against new shelf peers (two-notes-genome); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (eventide-physion-mk-ii, zynaptiq-wormhole); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (izotope-fxeq, roland-jc-120, lunacy-beam); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (klevgrand-stark, universal-audio-paradise-guitar-studio, scaler-music-liquify); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (luma-audio-luma-fx); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (heavyocity-punish); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ml-sound-lab-amped-omni); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (darktype-bassify); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peers (xln-audio-db-30-drum-butter); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ujam-finisher-retro, harrison-32classic-channel-strip, excite-audio-lifeline-console); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (daniel-gergely-diffuse); still hold, `vs` updated (Claude).
