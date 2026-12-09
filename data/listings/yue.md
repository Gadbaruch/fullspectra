---
schema_version: 13
name: YuE2
slug: yue
developer: M-A-P and HKUST, with partners
developer_note: "Multimodal Art Projection (M-A-P) open research community with HKUST; partners listed include NYU, Stanford, MBZUAI and ACE Studio"
category: code/ai-music-models
platforms: [Linux, Windows, macOS]
platforms_note: "Python inference kit; NVIDIA GPU recommended (community apps run the 3B model on 6–12 GB of VRAM) · community standalone apps for Mac and Windows"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free for individual creators (including selling the songs you make) and non-commercial research; companies need a commercial licence for the weights"
licence: "Weights: CC BY-NC 4.0 with an additional creator permission (individuals may monetise outputs; companies need a commercial licence) · Code: Apache-2.0 · Original YuE (v1, 2025) weights: Apache-2.0"
difficulty: advanced
difficulty_reason: "Needs Python and a capable GPU; community apps simplify it, but long songs still take time and VRAM."
first_release: "2025-01"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "yue2-v0.1.6 (GitHub release, Sep 2026); YuE2 weights on Hugging Face Sep 2026"
added: 2026-12-07
differentiators:
  - text: "Writes an editable melody-and-chord plan first, then renders the song."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, rave, spleeter, stable-audio-open]
  - text: "Free for individual creators, including selling results, but companies need a commercial licence for the weights."
    vs: *peers
keywords:
  - k: generative
    why: "Full songs with vocals and accompaniment from lyrics and a style prompt."
  - k: high-level
    why: "Writes a melody-and-chord plan first, which you can edit before rendering."
  - k: experimental
    why: "Zero-shot covers and score editing, with an agent skill for instrumental music."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://map-yue2.github.io/
stores: []
links:
  - label: Developer (demos)
    url: https://map-yue2.github.io/
  - label: Source code (GitHub)
    url: https://github.com/multimodal-art-projection/YuE
  - label: Model weights (Hugging Face)
    url: https://huggingface.co/m-a-p/YuE2-3B
  - label: Weights licence
    url: https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE
images:
  - src: /images/tools/yue/logo.webp
    alt: "YuE logo"
    source: "Image: YuE (Multimodal Art Projection)"
    permission: "official repo, https://github.com/multimodal-art-projection/YuE (assets/logo.png), downloaded 2026-12-07"
demos:
  - title: "YuE2 - Open Music Generation Model for Any Language Locally"
    youtube_id: "IXA2Q-zgBXo"
    source: "Fahd Mirza (YouTube)"
    official: false
  - title: "YuE2 Is As Good As It Sounds | Run YuE2 on 12GB VRAM | Standalone App & Setup"
    youtube_id: "NMszkTL_sVE"
    source: "TheAIHobbyGuy | Get Going Fast (YouTube)"
    official: false
  - title: "YuE2 3B in Wan2GP: Local Music Generation w. 6GB VRAM"
    youtube_id: "byEkT7JhrE4"
    source: "DJ GGBG (YouTube)"
    official: false
mentions:
  - outlet: "TechCrunch"
    title: "This Week in AI: Billionaires talk automating jobs away"
    url: https://techcrunch.com/2025/02/04/this-week-in-ai-billionaires-talk-automating-jobs-away/
    date: "2025-02"
    note: "Covers the first YuE release: full songs with vocals, and its heavy GPU needs."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/multimodal-art-projection/YuE/issues
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/m-a-p/YuE2-3B/discussions
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open song-generation model from the M-A-P research community and HKUST. Give it lyrics and a style and it first writes a melody-and-chord plan, then renders a full song with vocals and accompaniment; you can edit the plan, make covers or generate instrumentals. Individual creators can use it free and sell the results; companies need a licence.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- text-to-music → suggest: new

## Missing / to check
- Licence read from the GitHub README and MODEL_LICENSE (7 Dec 2026): code Apache 2.0, YuE2 weights CC BY-NC 4.0 with an "individual creator permission" (monetise outputs, no royalties); company use needs a commercial licence. The original YuE (Jan 2025) weights were Apache-2.0 and remain on Hugging Face.
- Listing covers YuE2 (current); slug kept version-free. Name could be "YuE" with YuE2 noted instead.
- TechCrunch blocks automated fetches; mention from search result; it covers YuE v1.
- Training data not stated by the developers (per TechCrunch for v1).
- Images: official logo (code-tool rule: no official interface screenshot found).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models; the README calls it "frontier music generation with symbolic planning, zero-shot covers, and agentic music editing".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): one claim no longer set it apart and was reworded minimally; the rest still hold, `vs` updated (Claude).
