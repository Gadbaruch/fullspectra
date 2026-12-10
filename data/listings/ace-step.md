---
schema_version: 14
name: ACE-Step 1.5
slug: ace-step
developer: ACE Studio and StepFun
developer_note: "ACE Studio also makes the ACE Studio DAW and the hosted ACE Music service; StepFun is an AI lab. Both logos head the README"
category: code/ai-music-models
platforms: [Windows, macOS, Linux]
platforms_note: "Local install with a Gradio web UI and API; portable packages for Windows and macOS · NVIDIA, AMD, Intel and Apple Silicon · base model needs under 4 GB of VRAM, XL models 12 GB+ · also runs in ComfyUI"
formats: [Library, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); the same team runs a paid hosted service, ACE Music, which isn't required"
licence: "Weights: MIT · Code: MIT (ACE-Step 1.5; the earlier v1 was Apache-2.0)"
difficulty: intermediate
difficulty_reason: "Portable packages and a web UI make generating songs easy; LoRA training on your own songs takes more setup."
first_release: "2025-05"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v0.1.8 (GitHub release, May 2026); XL models Apr 2026; repository pushed Nov 2026"
added: 2026-12-07
differentiators:
  - text: "Renders a full song with vocals in seconds on modest GPUs or Apple Silicon."
  - text: "Train a small LoRA on your own songs; MIT licensed."
peers_checked: 2026-12-09
keywords:
  - k: generative
    why: "Full songs with vocals from a style prompt and lyrics."
  - k: high-level
    why: "Describe genre, mood and lyrics; the model writes and renders the whole track."
  - k: experimental
    why: "Train a LoRA on a handful of your own songs to steer the style."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/ACE-Music/ACE-Step-1.5
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/ACE-Music/ACE-Step-1.5
  - label: Model weights (Hugging Face)
    url: https://huggingface.co/ACE-Music/Ace-Step1.5
images:
  - src: /images/tools/ace-step/logo.webp
    alt: "ACE Music logo"
    source: "Image: ACE Music"
    permission: "official repo, https://github.com/ACE-Music/ACE-Step-1.5 (assets/acemusic-logo.svg), downloaded 2026-12-07"
demos:
  - title: "ACE-Step 1.5 Hands-On Testing - A TRUE Local Suno & Udio Competitor!"
    youtube_id: "IjCOM825wk0"
    source: "Bijan Bowen (YouTube)"
    official: false
  - title: "The BEST Local AI Music Gen Yet (ACE-Step LOCAL Test & Install)"
    youtube_id: "1SihhqPR0S8"
    source: "Bijan Bowen (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/ACE-Music/ACE-Step-1.5/issues
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/ACE-Music/Ace-Step1.5/discussions
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open-source song-generation model you can run on your own computer. Give it a style description and lyrics and it renders a complete song with vocals in seconds, on modest GPUs or Apple Silicon. You can also train a small LoRA on a few of your own songs to steer its style. Released under the permissive MIT licence.
