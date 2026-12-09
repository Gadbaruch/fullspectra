---
schema_version: 13
name: Stable Audio Open
slug: stable-audio-open
developer: Stability AI
developer_note: "Open-weights sibling of Stability's commercial Stable Audio service; Small version made with Arm"
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python via stable-audio-tools or Hugging Face Diffusers; GPU recommended for 1.0 · the Small model is optimised to run on Arm CPUs, including phones"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free under the Stability AI Community License for individuals and organisations under US$1M annual revenue; above that an Enterprise licence is needed. Weights are gated: accept the terms on Hugging Face"
licence: "Weights: Stability AI Community License (free under US$1M revenue) · Code (stable-audio-tools): MIT"
difficulty: advanced
difficulty_reason: "Python and a GPU for the 1.0 model; community UIs exist, and fine-tuning on your own sounds takes more work."
first_release: "2024-06"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Stable Audio Open Small model card updated Nov 2026; stable-audio-tools last pushed Nov 2026 (Hugging Face, GitHub)"
added: 2026-12-07
differentiators:
  - text: "Generates sounds rather than songs: loops, foley and textures up to 47 seconds."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, rave, spleeter, yue]
  - text: "Trained on Creative Commons audio; a small version runs without a GPU."
    vs: *peers
keywords:
  - k: generative
    why: "Text-to-audio for drum loops, textures, foley and sound effects up to 47 seconds."
  - k: experimental
    why: "Weights you can fine-tune on your own sounds."
  - k: high-level
    why: "Describe a sound in words, set a length, get audio."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://huggingface.co/stabilityai/stable-audio-open-1.0
stores: []
links:
  - label: Model weights 1.0 (Hugging Face)
    url: https://huggingface.co/stabilityai/stable-audio-open-1.0
  - label: Model weights Small (Hugging Face)
    url: https://huggingface.co/stabilityai/stable-audio-open-small
  - label: Code (stable-audio-tools, GitHub)
    url: https://github.com/Stability-AI/stable-audio-tools
  - label: Licence
    url: https://stability.ai/license
images:
  - src: /images/tools/stable-audio-open/logo.webp
    alt: "Stability AI logo"
    source: "Image: Stability AI"
    permission: "official Stability AI GitHub organisation avatar, https://github.com/Stability-AI, downloaded 2026-12-08; the developer's logo, used at Gad's request because Stable Audio Open has no logo or interface image of its own"
demos:
  - title: "Stable Audio Open 1.0 | Open Source* Generative Audio and Fine Tuning*"
    youtube_id: "wDKIt3eQDHM"
    source: "NanoNomad (YouTube)"
    official: false
  - title: "making custom sample loops with stable audio open small - musicians doing code stuff"
    youtube_id: "BKmEvDyBRBA"
    source: "thepatch_dev (YouTube)"
    official: false
  - title: "Stable Audio Open Small from Stability AI: Fastest Text-to-Music Model - Install Locally"
    youtube_id: "31mDz1dhnmU"
    source: "Fahd Mirza (YouTube)"
    official: false
mentions:
  - outlet: "MusicTech"
    title: "Stability AI's new open source text-to-audio generator was trained on free music libraries to \"respect creator rights\""
    url: https://musictech.com/news/gear/stability-ai-open-source-model/
    date: "2024-06"
    note: "Launch coverage; training data from Freesound and the Free Music Archive."
  - outlet: "TechCrunch"
    title: "Stability AI releases a sound generator"
    url: https://techcrunch.com/2024/06/05/stability-ai-releases-a-sound-generator/
    date: "2024-06"
    note: "Launch coverage and limits (no full songs or vocals)."
  - outlet: "TechCrunch"
    title: "Stability AI releases an audio-generating model that can run on smartphones"
    url: https://techcrunch.com/2025/05/14/stability-ai-releases-an-audio-generating-model-that-can-run-on-smartphones/
    date: "2025-05"
    note: "Stable Audio Open Small, made with Arm."
community:
  places:
    - type: GitHub Issues (stable-audio-tools)
      status: official
      url: https://github.com/Stability-AI/stable-audio-tools/issues
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/stabilityai/stable-audio-open-1.0/discussions
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
Stability AI's open-weights text-to-audio model, aimed at sounds rather than songs: drum loops, textures, foley, ambiences and effects up to 47 seconds, which you can fine-tune on your own material. It was trained on Creative Commons audio from Freesound and the Free Music Archive. A smaller version runs on phones and laptops without a GPU.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- text-to-audio → suggest: new
- sound-design → suggest: new

## Missing / to check
- Licence: Hugging Face cards list "stable-audio-community" (1.0) and "stability-ai-community" (Small) as licence names; the US$1M threshold is from stability.ai/license (read 7 Dec 2026). Model cards are gated so the full card text wasn't read. Launch coverage (2024) said the 1.0 terms were non-commercial; check whether the 1.0 card now uses the Community License.
- Stable Audio 3.0 (May 2026, per TechCrunch) adds newer open-weight models; consider updating this listing or adding a separate one.
- TechCrunch blocks automated fetches; titles and dates from search results.
- Images: the developer's logo (Stability AI), at Gad's request; Stable Audio Open has no logo or interface image of its own.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models; listed in the taxonomy sample for this shelf.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 developer logo added at Gad's request (no product image exists)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).
