---
schema_version: 13
name: Magenta RealTime 2
slug: magenta-realtime
developer: Google (Magenta team)
developer_note: "Google's open music-research project; the open-weights cousin of Google's Lyria RealTime"
category: code/ai-music-models
platforms: [macOS, Linux]
platforms_note: "Pre-built apps and an AUv3 plugin from the developer (Apple Silicon; the larger model needs a Max/Pro-class chip for real time) · Python inference and Colab notebooks for other systems"
formats: [Library, AUv3]
price_usd: 0
price_model: open-source
price_note: "Free; weights under CC BY 4.0 plus Google's usage terms, code under Apache 2.0"
licence: "Weights: CC BY 4.0 (plus Google's additional usage terms) · Code: Apache-2.0"
difficulty: intermediate
difficulty_reason: "Pre-built apps and a plugin let you play it without code; building your own tools on it needs Python."
first_release: "2025-06"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "v2.0.3 (GitHub release, 30 Jul 2026); MRT2 weights published on Hugging Face May 2026"
added: 2026-12-07
differentiators:
  - text: "Streams music continuously as you steer it, like a band you jam with."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, musicgen, rave, spleeter, stable-audio-open, yue]
  - text: "Comes with Mac apps and an AUv3 plugin."
    vs: *peers
keywords:
  - k: real-time
    why: "Streams music continuously, fast enough to steer while it plays."
  - k: live
    why: "Change text or audio prompts on the fly, like jamming with a band."
  - k: generative
    why: "Endless instrumental music that follows your style prompts."
  - k: playful
    why: "Mix styles with sliders and feed your own playing in as a prompt."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://magenta.withgoogle.com/mrt2
stores: []
links:
  - label: Developer (apps and plugins)
    url: https://magenta.withgoogle.com/mrt2
  - label: Source code (GitHub)
    url: https://github.com/magenta/magenta-realtime
  - label: Model weights (Hugging Face)
    url: https://huggingface.co/google/magenta-realtime-2
images:
  - src: /images/tools/magenta-realtime/logo.webp
    alt: "Magenta logo"
    source: "Image: Google Magenta"
    permission: "official GitHub organisation avatar, https://github.com/magenta, downloaded 2026-12-07"
demos:
  - title: "Magenta RealTime Audio Prompting"
    youtube_id: "vHIf2UKXmp4"
    source: "Magenta (YouTube)"
    official: true
  - title: "Magenta RealTime Colab Example"
    youtube_id: "Ae1Kz2zmh9M"
    source: "Magenta (YouTube)"
    official: true
  - title: "Magenta RealTime 2: Feeding My Own Playing Into Google's Live Music Model"
    youtube_id: "Fb5U_PaYDqk"
    source: "tonegrad (YouTube)"
    official: false
  - title: "Magenta RT — Infinite Real-Time Music Gen by Google DeepMind (Full Demo)"
    youtube_id: "6gVvsv3Va3s"
    source: "Bijan Bowen (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/magenta/magenta-realtime/issues
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/google/magenta-realtime-2/discussions
    - type: Discord
      status: none-found
  channels: []
used_by:
  - who: "Jordan Rudess (keyboardist, Dream Theater)"
    what: "Plays with Magenta RealTime in his own video, \"Experiencing Google's Magenta RealTime\""
    source_url: https://www.youtube.com/watch?v=GGA_AGIY9AM
used_by_note: "Source is the artist's own YouTube video (title read via oEmbed); a 30-second clip, so light evidence."
---

## Summary
Google's open-weights model for live music generation. Instead of rendering a finished track, it streams instrumental music continuously while you steer it with text and audio prompts, so it behaves more like a band you jam with. Version 2 comes with ready-made Mac apps and an AUv3 plugin, plus the code and weights to build your own.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Licence from the Hugging Face card "Terms of Use" (read 7 Dec 2026): codebase Apache 2.0, weights CC BY 4.0, plus extra usage terms (no infringing uses). Some community re-uploads tag Apache-2.0; ignore those.
- Platforms: README hardware table lists Apple chips; Linux/Colab inferred from Python inference. AUv3 from the repo's examples/mrt2/auv3 and the apps page link; pre-built app list not read in detail.
- Name: listing covers MRT2; MRT (v1, Jun 2025) was the first release. Slug kept version-free.
- Jordan Rudess used_by is light (short clip of him trying it). Gad's call.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- No independent press found (only court filings in the Lyria lawsuit).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models; the README calls it "a state-of-the-art open-weights model for real-time music generation".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).
