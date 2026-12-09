---
schema_version: 13
name: "RESYNTH"
slug: crql-resynth
developer: CRQL
developer_note: "Two-person plugin team: Ewan Bristow (DSP) and Will (plugin core and backend); also makes ANINA, UZU, CRUMPETS and LOCD"
category: effects/spectral-granular
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit VST3 and CLAP on Windows and Linux, plus AU on macOS · Apple Silicon supported; Intel Macs up to macOS 15 · Linux needs glibc 2.34 or newer"
formats: [VST3, AU, CLAP]
price_usd: 44
price_model: paid
price_note: "£33 (the site shows it as about $44) · 7-day free trial · licence key by email, up to 3 downloads per purchase, reset with each update"
difficulty: intermediate
difficulty_reason: "An XY pad and a handful of sliders get results quickly; making sense of cepstrum versus phase, wavetables and partial counts takes some sound-design background."
first_release: "2026-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Version 1.0.1 on CRQL's downloads page (checked 9 Dec 2026); its release date isn't shown. Official trailer and tutorial posted 16 Nov 2026."
added: 2026-12-09
keywords:
  - k: experimental
    why: "Rebuilds any input from a bank of up to 1024 wavetable oscillators, so instruments come back as synth-like re-imaginings rather than processed copies."
  - k: glassy
    why: "Resynthesis with chosen wavetables turns guitars, pianos and drums into thin, ringing partials; CRQL's demos are full of these tones."
  - k: evolving
    why: "An XY pad morphs between cepstral (spectral envelope) and phase information, so the sound shifts as you move it."
  - k: low-level
    why: "Exposes the resynthesis itself: wavetable choice, partial shifting and transposition, phase-locking (LOCD) and smoothing, per mid and side."
differentiators:
  - text: "An additive resynthesis effect: it rebuilds the input with up to 1024 wavetable oscillators, and you can load your own wavetable for them to use."
    vs: &peers [arturia-efx-fragments, baby-audio-hyperwarp, crql-locd, minimal-audio-lucid, output-portal, paulxstretch, soundtoys-crystallizer, unfiltered-audio-specops, waves-x-click, waves-x-crackle, waves-x-noise, waves-z-noise, zplane-peel, bleass-granulizer, imaginando-grfx, daniel-gergely-emergence, hvoya-audio-ribs, the-seeker-resonate]
  - text: "Replaces a dry/wet knob with an XY pad that morphs between the signal's cepstral envelope and its phase information."
    vs: *peers
  - text: "Runs on Linux as VST3 and CLAP as well as on Mac and Windows, with a 7-day trial and a £33 price."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://crql.works/resynth/
stores: []
links:
  - label: "Developer"
    url: https://crql.works/resynth/
  - label: "All CRQL plugins"
    url: https://crql.works/plugins/
  - label: "Downloads"
    url: https://crql.works/downloads
  - label: "Help and FAQ"
    url: https://crql.works/help
images:
  - src: /images/tools/crql-resynth/ui-1.webp
    alt: "RESYNTH window: a wavetable loader at the top, the Phase/Cepstrum XY pad in the middle, Shift, Transpose, LOCD and Smooth sliders at the sides and Mid and Side dials below"
    source: "Image: CRQL"
    permission: "official site, https://crql.works/resynth/ (frame from the product video RESYNTH_MAIN_WEBSITE.mp4), downloaded 2026-12-09"
demos:
  - title: "RESYNTH - CRQL - Official Trailer (VST3/CLAP/AU)"
    youtube_id: "3GKtFogUksA"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "RESYNTH -  CRQL - Official tutorial"
    youtube_id: "DZd14mxrOGw"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "An overview of our Additive Re-synthesis plugin RESYNTH [CLAP/VST3/AU]"
    youtube_id: "3YEW8261XOI"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "This plugin reconstructs your audio using 1024 wavetable oscillators"
    youtube_id: "khrRfw39RSI"
    source: "Undulae Music (YouTube)"
    official: false
  - title: "Resynth By Crql Plugin Detective Vst Overview + rant"
    youtube_id: "k2r50edG_Qc"
    source: "whytevamp (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/XHTRyUkj3G
      note: "CRQL server, linked from crql.works"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/@ewanbristow
    - label: Instagram
      url: https://instagram.com/circlecrql
    - label: Bluesky
      url: https://bsky.app/profile/crql.works
---

## Summary
An additive resynthesis effect plugin. It analyses incoming audio and rebuilds it with a bank of up to 1024 wavetable oscillators, so a guitar, piano or drum loop can come back as a synth-like version of itself; an XY pad morphs between cepstral and phase information, and extra effects shift, transpose, phase-lock and smooth the partials. It's for sound designers and producers who want to turn recorded instruments into new tones.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- resynthesis / additive → suggest: new (method, probably not a Feel)

## Missing / to check
- Research limits: crql.works product, downloads, help, policies and about pages read on 2026-12-09; CRQL's YouTube channel feed read for dates.
- Mentions: no outlet coverage found yet (released mid-November 2026); KVR blocked from this session.
- Release date of 1.0.1 not shown; last_update set to the launch month.
- No Reddit search possible from this session.
- Famous use: none found (searches on Sound On Sound, MusicRadar, MusicTech found nothing for this product).
- Not to be confused with Tim Hox's "Resynth" (Patreon, not checked) or other products called ReSynth.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Spectral & granular: CRQL calls it "an additive resynthesis EFFECT" that "re-constructs input audio with a wavetable-powered oscillator bank". Image is a frame from the official product video on crql.works.
- 2026-12-09 differentiators re-checked against new shelf peer `bleass-granulizer` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (imaginando-grfx); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (daniel-gergely-emergence, hvoya-audio-ribs, the-seeker-resonate); still hold, `vs` updated (Claude).
