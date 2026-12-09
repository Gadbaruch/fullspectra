---
schema_version: 13
name: Csound
slug: csound
developer: Csound community
developer_note: "Descends from Barry Vercoe's MUSIC-N work at MIT; free and open source since 1985 per csound.com, now developed by an international team"
category: code/audio-languages
platforms: [macOS, Windows, Linux, iOS, Android, Web]
platforms_note: "Desktop builds · WebAssembly in the browser (web IDE) · iOS/Android SDKs · embedded boards · hosts: CsoundQt, Cabbage, Blue · APIs for C/C++, Python and Unity"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (LGPL-2.1+)"
licence: "LGPL-2.1-or-later"
difficulty: expert
difficulty_reason: "Over 1,500 opcodes and a long history of syntax; the free FLOSS manual and web IDE help, but it's a programming language first."
first_release: "1986"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "Csound 7.0.0 (GitHub release, 21 Oct 2026): new syntax, structs and APIs"
added: 2026-12-07
differentiators:
  - text: "One of the oldest sound languages still in use, with 1,500+ building blocks."
    vs: &peers [chuck, ciaramella, cmajor, faust, mimium, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "Runs on phones and embedded boards as well as desktops."
    vs: *peers
keywords:
  - k: low-level
    why: "Instruments are written opcode by opcode, down to individual samples if needed."
  - k: experimental
    why: "Spectral, granular and physical-model opcodes used for sound design and research."
  - k: generative
    why: "Scores and instruments can schedule themselves for algorithmic pieces."
  - k: real-time
    why: "Runs live in the browser, on desktops and on embedded hardware."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://csound.com/
stores: []
links:
  - label: Developer
    url: https://csound.com/
  - label: What's new in Csound 7
    url: https://csound.com/manual/intro/whats-new-in-csound-7
  - label: Source code (GitHub)
    url: https://github.com/csound/csound
images:
  - src: /images/tools/csound/logo.webp
    alt: "Csound logo"
    source: "Image: Csound"
    permission: "official site, https://csound.com/ (assets/img/cs-icon.jpg), downloaded 2026-12-07"
demos:
  - title: "Embedded Musical Signal Processing with Csound 7 - From Microcontrollers to FPGAs - Aman Jagwani"
    youtube_id: "zK0-NVkJd7E"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "Dr. Steven Yi: On Csound and Blue"
    youtube_id: "ypc-wIDnpKw"
    source: "Csound 30 (YouTube)"
    official: true
  - title: "Csound livecoding"
    youtube_id: "eacyGKRBpwA"
    source: "Sungmin Park (YouTube)"
    official: false
  - title: "AudioVisual LiveCoding in Csound"
    youtube_id: "1XsALiXZnEg"
    source: "Sungmin Park (YouTube)"
    official: false
  - title: "CSound Live Coding Demo"
    youtube_id: "-5rpBh8lthw"
    source: "공학하는 음대생 Toby Kim (YouTube)"
    official: false
  - title: "Csound GUI in the browser via OSC"
    youtube_id: "9_i4Oy_OEAM"
    source: "Richard van Bemmelen (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "MusicRadar"
    title: "BT talks us through his favourite synths of all time"
    url: https://www.musicradar.com/news/as-nuance-expressive-performance-and-playability-are-concerned-it-is-probably-the-most-elegant-lively-sounding-instrument-that-ive-ever-played-bt-talks-us-through-his-favourite-synths-of-all-time
    date: "2020-10"
    note: "BT includes Csound in his all-time list and explains how he uses it."
  - outlet: "Synthtopia"
    title: "Pepper Eurorack Module Lets You Run Pure Data, Supercollider & Csound In Your Modular Synthesizer"
    url: https://www.synthtopia.com/content/2021/07/23/pepper-eurorack-module-lets-you-run-pure-data-supercollider-csound-in-your-modular-synthesizer/
    date: "2021-07"
    note: "Csound running inside a Eurorack module."
  - outlet: "Synthtopia"
    title: "Csound Now Available On Android"
    url: https://www.synthtopia.com/content/2015/12/09/csound-now-available-on-android/
    date: "2015-12"
    note: "Mobile port news."
  - outlet: "rekkerd.org"
    title: "CsoundForLive real time audio-plugins introduced"
    url: https://rekkerd.org/csoundforlive-real-time-audio-plugins-introduced/
    date: "2011-10"
    note: "Csound-powered devices for Ableton Live."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.csound.com/
    - type: Discord
      status: official
      url: https://discord.gg/kp92qyHkjq
      note: "Invite from csound.com/get-help.html (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/csound/csound/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: GitHub
      url: https://github.com/csound
used_by:
  - who: "BT (producer, composer)"
    what: "Composed \"All That Makes Us Human Continues\" (This Binary Universe) entirely in Csound; says he's used it on almost every piece since (MusicRadar, Oct 2020)"
    source_url: https://www.musicradar.com/news/as-nuance-expressive-performance-and-playability-are-concerned-it-is-probably-the-most-elegant-lively-sounding-instrument-that-ive-ever-played-bt-talks-us-through-his-favourite-synths-of-all-time
  - who: "BT"
    what: "Spectral blurring in Csound on the bass of \"No Warning Lights\" (The Lost Art of Longing) (MusicTech, Sep 2020)"
    source_url: https://musictech.com/features/show-off-your-studio-bt-synth-utopia/
used_by_note: "Both read at source; one artist, so 'used by notable artists'. Matt Lange and Machinedrum also mention Csound in MusicTech interviews (not read)."
---

## Summary
One of the oldest sound and music languages still in active use, with more than 1,500 building blocks for synthesis, effects and analysis. You write instruments and scores as text and run them on a desktop, in a browser, on phones or on small embedded boards; other tools (Cabbage, CsoundQt, Blue) build friendlier front ends on top. Version 7 (2026) modernised the syntax.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- First release: csound.com says "since 1985"; Csound is commonly dated to 1986 at MIT. Not confirmed from a primary source; 1986 kept with medium confidence.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: csound.com calls it "the free, open-source audio programming language".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
