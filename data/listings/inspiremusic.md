---
schema_version: 14
name: "InspireMusic"
slug: inspiremusic
developer: FunAudioLLM (Alibaba Tongyi Lab)
developer_note: "Released under the FunAudioLLM GitHub organisation; press coverage attributes it to Alibaba Group's Tongyi Lab (models also published as iic/InspireMusic on ModelScope)"
category: code/ai-music-models
platforms: [Linux]
platforms_note: "Python toolkit; needs PyTorch 2.0.1+, CUDA 11.8+ and flash-attention, plus a Dockerfile and docker-compose setup · weights on ModelScope and Hugging Face · online demo as a Hugging Face / ModelScope Space"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free; code Apache-2.0 (LICENSE.txt). The README adds: \"for research purposes only\""
licence: "Code: Apache-2.0 (LICENSE.txt) · Weights: licence not confirmed (the README doesn't state one; Hugging Face pages couldn't be opened) · README disclaimer: for research purposes only"
difficulty: expert
difficulty_reason: "Installed from source with Conda, CUDA and flash-attention and run from Python or shell scripts; no app or plugin."
first_release: "2025-01"
first_release_confidence: medium
last_update: "2025-02"
last_update_note: "README roadmap ends at Feb 2025 (technical report); arXiv paper 2503.00084 (Mar 2025). Later commits not checked."
added: 2026-12-10
peers_checked: 2026-12-20
differentiators:
  - text: "Continues an audio clip you give it as well as generating from a text prompt, with a separate Long model for long-form pieces."
  - text: "A language model writes audio tokens and a flow-matching stage restores detail, giving 24 kHz mono or 48 kHz stereo output."
  - text: "Its code is Apache-2.0, but the README describes the release as for research purposes only and states no weights licence."
keywords:
  - k: generative
    why: "Generates instrumental music from a text prompt or continues an audio prompt."
  - k: high-level
    why: "You describe the music in words (genre, mood, setting) rather than notes."
  - k: experimental
    why: "A research release with a roadmap of song and audio models still to come."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://github.com/FunAudioLLM/InspireMusic
stores: []
links:
  - label: "Source code (GitHub)"
    url: https://github.com/FunAudioLLM/InspireMusic
  - label: "Models (ModelScope)"
    url: https://modelscope.cn/models/iic/InspireMusic
  - label: "Models (Hugging Face)"
    url: https://huggingface.co/FunAudioLLM/InspireMusic-1.5B-Long
  - label: "Demo Space (Hugging Face)"
    url: https://huggingface.co/spaces/FunAudioLLM/InspireMusic
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/2503.00084
images:
  - src: /images/tools/inspiremusic/logo.webp
    alt: "InspireMusic logo banner"
    source: "Image: FunAudioLLM"
    permission: "official GitHub repo, https://github.com/FunAudioLLM/InspireMusic (envs/logo.png via raw.githubusercontent.com), downloaded 2026-12-10"
demos: []
mentions:
  - outlet: arXiv
    title: "InspireMusic: Integrating Super Resolution and Large Language Model for High-Fidelity Long-Form Music Generation"
    url: https://arxiv.org/abs/2503.00084
    date: "2025-03"
    note: "The developers' technical report."
  - outlet: ComfyUI Wiki
    title: "Alibaba Open Sources InspireMusic: An Innovative Framework for Music, Song and Audio Generation"
    url: https://comfyui-wiki.com/en/news/2025-02-11-alibaba-open-source-inspiremusic
    date: "2025-02"
    note: "News of the open-source release and its text-to-music and continuation features."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/FunAudioLLM/InspireMusic/issues
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open-source toolkit and set of models for generating music. A transformer language model turns a text prompt, or an audio clip to continue, into audio tokens, and a flow-matching model renders them as 24 kHz mono or 48 kHz stereo audio; a Long model targets long-form pieces. It runs from Python on a CUDA GPU and includes training code. It's for researchers and developers experimenting with text-to-music.
