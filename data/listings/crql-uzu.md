---
schema_version: 13
name: "UZU"
slug: crql-uzu
developer: CRQL
developer_note: "Two-person plugin team: Ewan Bristow (DSP) and Will (plugin core and backend); also makes RESYNTH, ANINA, CRUMPETS and LOCD"
category: effects/modulation
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit VST3 and CLAP on Windows and Linux, plus AU on macOS · Apple Silicon supported; Intel Macs up to macOS 15 · Linux needs glibc 2.34 or newer"
formats: [VST3, AU, CLAP]
price_usd: 18
price_model: paid
price_note: "£13 (the site shows it as about $18) · was free for a limited time in May 2026 · licence key by email, up to 3 downloads per purchase"
difficulty: intermediate
difficulty_reason: "Six knobs (Width, Offset, Depth, Speed, Mix, Blur) and a block-size menu; the spectral smearing and latency take a little getting used to."
first_release: "2025-10"
first_release_confidence: high
last_update: "2025-10"
last_update_note: "Version 1.0.4 on CRQL's downloads page (checked 9 Dec 2026); its release date isn't shown."
added: 2026-12-09
keywords:
  - k: glassy
    why: "Hundreds to thousands of narrow notches give the 'sparkly' laser and comb tones CRQL and reviewers describe."
  - k: evolving
    why: "Speed and Offset sweep the notches endlessly, like a barber-pole phaser."
  - k: experimental
    why: "Imitates a phaser by carving the spectrum instead of shifting phase, with Blur and large block sizes for smeared sound design."
differentiators:
  - text: "Phases in the frequency domain: it cuts 512 to 8192 notches into the spectrum's magnitudes instead of using all-pass stages or delays."
    vs: &peers [arturia-chorus-dimension-d, arturia-chorus-jun-6, arturia-efx-motions, arturia-efx-refract, arturia-flanger-bl-20, arturia-phaser-bi-tron, arturia-rotary-cls-222, baby-audio-magic-switch, baby-audio-pitch-drift, bleass-dragonfly, cableguys-timeshaper, eventide-instant-flanger-mk-ii, eventide-undulator, minimal-audio-flex-chorus, minimal-audio-ripple-phaser, native-instruments-choral, native-instruments-flair, native-instruments-freak, native-instruments-phasis, output-movement, roland-juno-60-chorus, soundtoys-panman, soundtoys-phasemistress, soundtoys-tremolator, valhalla-space-modulator, waves-doppler, waves-enigma, waves-kaleidoscopes, waves-metaflanger, waves-mondomod, waves-rogue-dimension, xfer-lfo-tool, eventide-instant-phaser-mk-ii, eventide-tricerachorus, sinevibes-switch, sync-audio-megamod]
  - text: "The only tool on this shelf with Linux builds, and the only one available as CLAP."
    vs: *peers
  - text: "A Blur control and block sizes up to 8192 smear the sound, so it doubles as a spectral sound-design effect; expect latency."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://crql.works/uzu/
stores: []
links:
  - label: "Developer"
    url: https://crql.works/uzu/
  - label: "Downloads"
    url: https://crql.works/downloads
  - label: "Help and FAQ"
    url: https://crql.works/help
images:
  - src: /images/tools/crql-uzu/ui-1.webp
    alt: "UZU window: a spectrum display with a Hz/Oct slider, 1x/5x and block-size controls at the top, and Width, Offset, Depth, Speed, Mix and Blur knobs below"
    source: "Image: CRQL"
    permission: "official site, https://crql.works/uzu/ (frame from the product video uzu-blank-website.mp4), downloaded 2026-12-09"
demos:
  - title: "UZU - The Frequency-Domain Phaser"
    youtube_id: "5a4D7sEImVU"
    source: "Ewan Bristow (YouTube)"
    official: true
  - title: "Au5-ify Anything with UZU (Spectral Phaser)"
    youtube_id: "IyC5WCSIzfE"
    source: "Au5, with Ewan Bristow (YouTube)"
    official: false
  - title: "Spectral Phasing on Another Level – Testing New Plugin \"UZU\" by CRQL"
    youtube_id: "cLQxlI1gqQ8"
    source: "DANETRONIC MUSIC (YouTube)"
    official: false
  - title: "Playing with UZU from CRQL - keys"
    youtube_id: "1HRL1cYFfbM"
    source: "Peter Kirn (YouTube)"
    official: false
  - title: "Playing with UZU from CRQL - drums"
    youtube_id: "3LscKdB3o9E"
    source: "Peter Kirn (YouTube)"
    official: false
mentions:
  - outlet: Rekkerd.org
    title: "Ewan Bristow releases UZU frequency-domain phaser effect plugin"
    url: https://rekkerd.org/ewan-bristow-releases-uzu-frequency-domain-phaser-effect-plugin/
    date: "2025-10"
    note: "Release news: a frequency-domain filter shaped after Harmor's phaser, with spectral smearing and latency, for £13."
  - outlet: CDM
    title: "UZU is a new rubbery spectral smearing phaser effect from CRQL Ewan Bristow"
    url: https://cdm.link/uzu-is-a-new-rubbery-spectral-smearing-phaser-effect-from-crql-ewan-bristow/
    note: "Peter Kirn on the launch, with his own keys and drums demos."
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
  sentiment: "Video reviews call it an affordable spectral phaser that suits synths, arps and vocals; the usual caveat is that its only built-in movement is the Speed control (from a review summary in search results)."
---

## Summary
A spectral phaser plugin. Instead of shifting phase, it cuts between 512 and 8192 notches into the audio's spectrum and moves them with Width, Offset and Speed, which gives classic phasing, endless barber-pole sweeps or laser-like combs; Depth and Blur push it into smeared sound design. It's for electronic producers and sound designers working on basses, synths, drums and vocals.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- phaser / spectral → suggest: new (function, not a Feel)

## Missing / to check
- Research limits: crql.works UZU, downloads and help pages and Rekkerd's release post read on 2026-12-09. CDM headline is taken from the article's URL slug as shown in search results (the page blocks this session); check its exact wording. Bedroom Producers Blog posts (16 Oct 2025 launch; 2 May 2026 limited-time free) seen only as search results.
- Price: CRQL shows £13 (~$18); Rekkerd and other sources say $17 at launch.
- UZU's page quotes AU5, Vorso, _DIYColdFusion and Alex Reid; testimonials, not "used by".
- 1.0.4's release date not shown.
- Filed under Modulation (phaser), Spectral & granular is the alternative.
- Reddit not searchable from this session. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Modulation: CRQL sells it as "the frequency domain phaser". Image is a frame from the official product video on crql.works.
- 2026-12-09 differentiators re-checked against new shelf peers `eventide-instant-phaser-mk-ii`, `eventide-tricerachorus`, `sinevibes-switch` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sync-audio-megamod); still hold, `vs` updated (Claude).
