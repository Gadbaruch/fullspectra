---
schema_version: 13
name: Vital
slug: vital
developer: Vital Audio
developer_note: "Matt Tytel's company (he also made the open-source Helm synth)"
category: instruments/synths/wavetable
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 10.15+ (Intel and Apple Silicon) · Windows 10+ · Ubuntu 18.04+ · 64-bit, OpenGL 3+ · Also VST2"
formats: [VST3, AU, CLAP, LV2]
price_usd: 0
price_model: freemium
price_note: "Basic free (full synth, 75 presets) · Plus $25 · Pro $80 · or $5/month subscription that builds store credit"
licence: "Binaries under Vital Audio's EULA; source of an earlier version is GPL-3.0 (github.com/mtytel/vital)"
difficulty: intermediate
difficulty_reason: "Animated controls and drag-and-drop modulation make it easy to start; spectral warping and the wavetable editor go deep."
first_release: "2020-11"
first_release_confidence: high
last_update: "2026-04"
last_update_note: "1.6.0 early access for Pro owners (Vital forum, 16 Apr 2026); no public changelog"
added: 2026-12-07
differentiators:
  - text: "Spectral warping bends a sound's harmonics directly."
    vs: &peers [arturia-prophet-vs-v, arturia-sq80-v, korg-wavestation, minimal-audio-current, moog-animoog-galaxy, native-instruments-massive, native-instruments-massive-xl, rob-papen-vecto, tonecraft-tokyo-locus-wave, u-he-hive-2, u-he-zebra-3, u-he-zebracm, u-he-zebralette-3, waldorf-blofeld-plugin, waldorf-largo-2, waves-codex-wavetable-synth, kamisaka-lab-fdsynthesizer]
  - text: "The full synth is free; turn samples or typed text into wavetables."
    vs: *peers
keywords:
  - k: evolving
    why: "Spectral and phase warping, LFOs and stereo modulation keep sounds moving."
  - k: experimental
    why: "Text-to-wavetable, audio-rate modulation and microtuning."
  - k: aggressive
    why: "Popular for heavy bass design."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://vital.audio/
stores: []
links:
  - label: Developer
    url: https://vital.audio/
  - label: Source code (older GPL release)
    url: https://github.com/mtytel/vital
images:
  - src: /images/tools/vital/ui.webp
    alt: "Vital main voice page with three wavetable oscillators, filters, envelopes and LFOs"
    source: "Image: Vital Audio"
    permission: "frame from the official demo video https://vital.audio/videos/full_screen.mp4 on https://vital.audio/, captured 2026-12-07 (official site)"
demos:
  - title: "VITAL"
    youtube_id: "7kNvSXxZrs4"
    source: "Vital Audio (YouTube)"
    official: true
  - title: "Vital v1.5 update"
    youtube_id: "MTjowNVgK_U"
    source: "Vital Audio (YouTube)"
    official: true
  - title: "Spectral oscillator warping + wavetable phase warping"
    youtube_id: "sMh10gLMyLI"
    source: "Vital Audio (YouTube)"
    official: true
  - title: "Vital Free Spectral Warping Wavetable Synth Extended Review"
    youtube_id: "EowszE33khE"
    source: "Higher Hz (YouTube)"
    official: false
  - title: "Free Vital Synth - Full Tutorial"
    youtube_id: "7qQX6YGBQEA"
    source: "In The Mix (YouTube)"
    official: false
  - title: "Vital: A Complete Guide"
    youtube_id: "9RdbSFm94mA"
    source: "Another Monster Productions (YouTube)"
    official: false
  - title: "Vital - Text To Wavetable"
    youtube_id: "XLbEObAlCmw"
    source: "Doug Michael (YouTube)"
    official: false
  - title: "FREE SYNTH: VITAL - No talking demo"
    youtube_id: "K9bhFJmvRa0"
    source: "ADL-MusicLab (YouTube)"
    official: false
mentions:
  - outlet: "MusicTech"
    title: "Vital is a new free wavetable synth with unique spectral warping"
    url: https://musictech.com/news/matt-tytel-vital-free-synth/
    date: "2020-11"
    note: "Launch news."
  - outlet: "Bedroom Producers Blog"
    title: "Matt Tytel Releases Vital Wavetable Synth"
    url: https://bedroomproducersblog.com/2020/11/24/vital/
    date: "2020-11"
    note: "Launch news; praises the interface."
  - outlet: "MusicRadar"
    title: "Fantastic (free) plugins and how to use them: Vital"
    url: https://www.musicradar.com/music-tech/plugins/fantastic-free-plugins-and-how-to-use-them-vital
    date: "2024-12"
    note: "Walkthrough."
  - outlet: "MusicTech"
    title: "Serum 2 vs Vital: Do you need to pay for pro-grade synthesis?"
    url: https://musictech.com/reviews/software-instruments/serum-2-vs-vital-do-you-need-to-pay-for-pro-grade-synthesis/
    date: "2026-09"
    note: "Head-to-head with Serum 2."
  - outlet: "Bedroom Producers Blog"
    title: "Vital vs Surge XT: How To Pick Your Free Synthesizer in 2026"
    url: https://bedroomproducersblog.com/2026/06/10/vital-vs-surge/
    date: "2026-06"
    note: "Comparison; notes updates have slowed."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/dpZxr98
      note: "Invite from vital.audio header, 2026-12-07"
    - type: Forum
      status: official
      url: https://forum.vital.audio
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/c/MattTytel/
    - label: Bluesky
      url: https://bsky.app/profile/vital.audio
    - label: Instagram
      url: https://instagram.com/matttytel
  sentiment: "Widely seen as the go-to free wavetable synth with a very clear interface; the main worry is a slower, quieter update pace."
used_by:
  - who: "Infekt (bass music producer)"
    what: "Says that for synthesis he loves using Vital (MusicRadar interview, Nov 2023)."
    source_url: https://www.musicradar.com/news/infekt-interview
---

## Summary
A spectral-warping wavetable synth: besides the usual wavetable morphing, it bends a sound's harmonics directly, which turns simple waves into very different timbres. Everything animates on screen, modulation is drag-and-drop with a preview, and you can turn samples (or typed text) into wavetables. The full synth is free; paid tiers only add presets, wavetables and extras. For anyone who wants a deep, visual wavetable synth without paying for one.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Formats: vital.audio lists no formats. VST3/AU/CLAP/LV2 (plus VST2) come from KVR's product title seen in search; KVR blocked direct reads. Standalone not confirmed. Check the installer.
- Slug: "vital" (no maker prefix; "vital-audio-vital" read badly). Rename if Gad prefers the prefix rule.
- Licence: the GitHub source (last push May 2023) is an older version; forum users say current builds aren't published. Licence line says so.
- Image is a frame from Vital's own demo video on vital.audio (the site has no still screenshots, only a logo).
- Reddit not searched (blocked for research tools).

## History
- 2026-12-07 draft created by agent (maker crawl: Vital Audio), requested by Gad. Filed under Wavetable: vital.audio title "Spectral warping wavetable synth".
- 2026-12-07 approved by Gad ("approve all")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (waldorf-blofeld-plugin); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (minimal-audio-current); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (korg-wavestation); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (rob-papen-vecto); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (tonecraft-tokyo-locus-wave); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (waldorf-largo-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (kamisaka-lab-fdsynthesizer); still hold, `vs` updated (Claude).
