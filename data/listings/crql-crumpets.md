---
schema_version: 13
name: "CRUMPETS"
slug: crql-crumpets
developer: CRQL
developer_note: "Two-person plugin team: Ewan Bristow (DSP) and Will (plugin core and backend); also makes RESYNTH, ANINA, UZU and LOCD"
category: effects/pitch-vocal
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit VST3 and CLAP on Windows and Linux, plus AU on macOS · Apple Silicon supported; Intel Macs up to macOS 15 · Linux needs glibc 2.34 or newer · Windows .msi installer"
formats: [VST3, AU, CLAP]
price_usd: 18
price_model: paid
price_note: "£13 (the site shows it as about $18) · licence key by email, up to 3 downloads per purchase"
difficulty: intermediate
difficulty_reason: "Five main controls and Auto/MIDI modes; getting the most from it means understanding how the cepstral cutoff separates formants from harmonics."
first_release: "2026-09"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "Version 1.0.2 on CRQL's downloads page (checked 9 Dec 2026); its release date isn't shown."
added: 2026-12-09
keywords:
  - k: detailed
    why: "Several ways to set the cepstral cutoff (resolution, the formant/harmonic split) for fine control over what is shifted."
  - k: experimental
    why: "Works in the cepstrum, the 'spectrum of the spectrum', and pushing its resolution on low sounds is meant for sound design."
  - k: real-time
    why: "Shifts formants live on vocals, drums and loops, with an Auto mode and a MIDI mode."
differentiators:
  - text: "Shifts formants in the cepstral domain, separating formant and harmonic content before shifting, with several ways to set the cutoff between them."
    vs: &peers [arturia-pitch-shifter-910, baby-audio-humanoid, baby-audio-warp, brainworx-bx-crispytuner, eventide-micropitch, izotope-nectar-5, izotope-vocalsynth-2, leapwing-ultravox-2, minimal-audio-evoke, soundtoys-little-alterboy, synchro-arts-revoice-pro, tal-vocoder, unfiltered-audio-fault, waves-clarity-vx-dereverb-pro, waves-clarity-vx-dereverb, waves-clarity-vx-pro, waves-clarity-vx, waves-clarix-lb, waves-debreath, waves-harmony, waves-morphoder, waves-ns1-noise-suppressor, waves-soundshifter, waves-sync-vx, waves-torque, waves-tune-lt, waves-tune-real-time, waves-tune, waves-ultrapitch, waves-vocal-bender, waves-w43, waves-wns-noise-suppressor, zynaptiq-orange-vocoder, zynaptiq-pitchmap, klevgrand-altitude, crash-united-klattsch, max-pollack-repitch, melodrumatic]
  - text: "Separate formant shift for mid and side, plus a cepstral gate."
    vs: *peers
  - text: "One of two tools on this shelf that run on Linux, as VST3 and CLAP, at £13."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://crql.works/crumpets/
stores: []
links:
  - label: "Developer"
    url: https://crql.works/crumpets/
  - label: "Downloads"
    url: https://crql.works/downloads
  - label: "Help and FAQ"
    url: https://crql.works/help
images:
  - src: /images/tools/crql-crumpets/ui-1.webp
    alt: "CRUMPETS window: Res, Mid, Mix, Side and Gate controls above a dot display split into formants (orange) and harmonics (blue), with Auto and MIDI buttons"
    source: "Image: CRQL"
    permission: "official site, https://crql.works/crumpets/ (frame from the product video CRUMPETS_MAIN_PAGE_COMP.mp4), downloaded 2026-12-09"
demos:
  - title: "CRUMPETS - VST3/CLAP/AU"
    youtube_id: "7YiL9thVp7Y"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "CRUMPETS - VST3/CLAP/AU -Now available #sounddesign #flstudio #musicproducer"
    youtube_id: "XmClQfQV1yI"
    source: "Ewan Bristow (YouTube)"
    official: true
    kind: short
  - title: "CRUMPETS from CRQL | Honest Review"
    youtube_id: "8Oy9XStquS8"
    source: "Rannument (YouTube)"
    official: false
  - title: "new CRQL plugin \"Crumpets\" (cepstral formant shifter)"
    youtube_id: "b474425qqe8"
    source: "galaksye (YouTube)"
    official: false
mentions:
  - outlet: Rekkerd.org
    title: "CRQL releases CRUMPETS cepstral formant shifting plugin"
    url: https://rekkerd.org/crql-releases-crumpets-cepstral-formant-shifting-plugin/
    date: "2026-09"
    note: "Release news explaining the formant/harmonic split in the cepstrum; £13 for Windows, Mac and Linux."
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
A formant-shifting plugin that works in the cepstrum. It separates a sound's formants from its harmonics, shifts the formants and puts the two back together, so a voice, a vocal loop or drums can change character without changing pitch; mid and side can be shifted separately and a cepstral gate cleans up the result. It's for producers and sound designers working with vocals and other polyphonic material. The name is an anagram of "cepstrum".

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- formant shifting → suggest: new (function, not a Feel)

## Missing / to check
- Research limits: crql.works CRUMPETS, downloads and help pages and Rekkerd's release post read on 2026-12-09.
- 1.0.2's release date not shown.
- Reddit not searchable from this session. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Pitch & vocal: CRQL sells it for "cepstral formant shifting". Image is a frame from the official product video on crql.works.
- 2026-12-09 differentiators re-checked against new shelf peers `zynaptiq-orange-vocoder`, `zynaptiq-pitchmap` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (klevgrand-altitude); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (crash-united-klattsch, max-pollack-repitch, melodrumatic); still hold, `vs` updated (Claude).
