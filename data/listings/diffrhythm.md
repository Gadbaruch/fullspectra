---
schema_version: 14
name: DiffRhythm
slug: diffrhythm
developer: ASLP-lab (Northwestern Polytechnical University)
developer_note: "Audio, Speech and Language Processing lab at Northwestern Polytechnical University, Xi'an, China"
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python (PyTorch) inference code and Hugging Face weights · a GPU is recommended; community guides cover 8 GB cards · online demo on Hugging Face Spaces"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free; code and DiT weights open source (Apache-2.0), the VAE it needs is free under $1M annual revenue (Stability AI Community licence)"
licence: "Weights: DiT models Apache-2.0; VAE (fine-tuned from Stable Audio Open) under the Stability AI Community licence: free for research, non-commercial use and businesses under US$1M annual revenue (registration required for commercial use; \"Powered by Stability AI\" attribution) · Code: Apache-2.0"
difficulty: advanced
difficulty_reason: "Local install of a PyTorch model with lyrics files and style prompts; the web demo is easier."
first_release: "2025-03"
first_release_confidence: high
last_update: "2025-11"
last_update_note: "v1.2 models (May 2025); repository last pushed Nov 2025"
added: 2026-12-07
differentiators:
  - text: "Writes a full song in one quick pass with latent diffusion."
  - text: "Style from words or a reference clip; weights Apache-2.0, VAE under Stability's licence."
peers_checked: 2026-12-09
keywords:
  - k: generative
    why: "Generates whole songs, vocals and accompaniment, from lyrics plus a text or audio style prompt."
  - k: automatic
    why: "End-to-end: one run produces a full-length track."
  - k: experimental
    why: "Research model; the authors call it the first open diffusion model for full-length songs."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/ASLP-lab/DiffRhythm
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/ASLP-lab/DiffRhythm
  - label: Model weights (Hugging Face)
    url: https://huggingface.co/ASLP-lab/DiffRhythm-1_2-full
  - label: Online demo (Hugging Face Space)
    url: https://huggingface.co/spaces/ASLP-lab/DiffRhythm
  - label: Paper (arXiv)
    url: https://arxiv.org/abs/2503.01183
images:
  - src: /images/tools/diffrhythm/online-demo.webp
    alt: "DiffRhythm's online demo: a lyrics box with timestamped lines, the text style prompt \"Pop Emotional Piano\", music duration and quality/speed settings, and a Generate button"
    source: "Image: ASLP lab"
    permission: "screenshot of the official Hugging Face Space, https://huggingface.co/spaces/ASLP-lab/DiffRhythm, captured 2026-12-07; the default sample lyrics (from a commercial song) were replaced with the demo's own format example, its Best Practices Guide collapsed and its own \"Pop Emotional Piano\" text example entered before capture; cropped to the lyrics, prompt and Generate area"
demos:
  - title: "DiffRhythm - Full-Length Song Generation from Text or Audio - Install Locally"
    youtube_id: "87E7UyO7dY0"
    source: "Fahd Mirza (YouTube)"
    official: false
  - title: "DiffRhythm : Generate full AI songs with vocals for free"
    youtube_id: "aDQ06aPwPoM"
    source: "Data Science in your pocket (YouTube)"
    official: false
  - title: "DiffRhythm: Blazingly Fast and Embarrassingly Simple (March 2025)"
    youtube_id: "7OOzdz9uTdc"
    source: "AI Paper Slop (YouTube)"
    official: false
  - title: "DiffRhythm pour faire des chansons complètes gratuitement comme Suno"
    youtube_id: "QNtaSCCHr5s"
    source: "zast (YouTube)"
    official: false
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/vUD4zgTpJa
      note: "Invite from the GitHub README (7 Dec 2026)"
    - type: GitHub Issues
      status: official
      url: https://github.com/ASLP-lab/DiffRhythm/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open model that writes a complete song, vocals and backing, from a lyrics file plus a style described in words or given as a reference clip. It uses latent diffusion, so a full track of a few minutes comes out in one quick pass rather than note by note. Code and the main weights are Apache-2.0, but the VAE it needs comes from Stable Audio Open and carries Stability AI's Community licence (free below US$1M a year in revenue). For people who want a local, open alternative to hosted song generators.
