---
schema_version: 13
name: mimium
slug: mimium
developer: Tomoya Matsuura and contributors
developer_note: "Sound artist and researcher in Japan; mimium grew out of his PhD research at Kyushu University"
category: code/audio-languages
platforms: [macOS, Windows, Linux, Web]
platforms_note: "Command-line tools and VS Code support · online editor in the browser (WASM backend since v4) · can transpile to Rust for embedding in apps and game engines"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MPL-2.0)"
licence: "MPL-2.0"
difficulty: expert
difficulty_reason: "A functional language with staged macros and generics; docs are good but assume programming and DSP knowledge."
first_release: "2020"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "v4.1.4 (GitHub release, 4 Dec 2026)"
added: 2026-12-07
differentiators:
  - text: "Designed so a piece can be shared as source code and played anywhere."
    vs: &peers [chuck, ciaramella, cmajor, csound, faust, nyquist, rtcmix, sapf, supercollider, vult]
  - text: "Code can be translated into Rust."
    vs: *peers
keywords:
  - k: minimal
    why: "MInimal-Musical-medIUM: a small core where oscillators and filters are plain functions."
  - k: low-level
    why: "Sample-level DSP with built-in delay and feedback primitives."
  - k: experimental
    why: "Research language exploring music distributed as source code."
  - k: live
    why: "Supports live coding, as documented in its guide."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://mimium.org/en
stores: []
links:
  - label: Developer
    url: https://mimium.org/en
  - label: Source code (GitHub)
    url: https://github.com/mimium-org/mimium-rs
  - label: FARM 2021 paper
    url: https://zenodo.org/records/5044732
images:
  - src: /images/tools/mimium/logo.webp
    alt: "mimium logo"
    source: "Image: mimium"
    permission: "official GitHub organisation avatar, https://github.com/mimium-org, downloaded 2026-12-07"
demos: []
mentions:
  - outlet: "FARM 2021 (ACM SIGPLAN)"
    title: "mimium: a self-extensible programming language for sound and music"
    url: https://icfp21.sigplan.org/details/farm-2021-papers/2/mimium-a-self-extensible-programming-language-for-sound-and-music
    date: "2021-08"
    note: "Peer-reviewed paper introducing the language's design."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/RAY7M6Jajc
      note: "Invite from mimium.org (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/mimium-org/mimium-rs/issues
    - type: Subreddit
      status: none-found
  channels:
    - label: X
      url: https://twitter.com/mimium-org
used_by: []
used_by_note: "None found."
---

## Summary
A small functional programming language for describing and generating music, designed so that a piece can be shared as source code and played anywhere. Oscillators, filters and delays are ordinary functions you chain with pipes; version 4 added generics, modules and a browser backend, and code can be translated into Rust to embed elsewhere.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- No YouTube demos found (search results swamped by unrelated "minimum" songs). Talks exist as slides (ADC Japan 2026).
- No press coverage beyond the academic paper; FARM paper date given as Aug 2021 (ICFP 2021 week), not checked on the page.
- First release: the original C++ repo was created Feb 2020; the project began in 2019 (IPA Mitou). Low confidence.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: mimium.org calls it "a programming language specialized for describing and generating music".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
