---
schema_version: 14
name: "Stable Audio 3"
slug: stable-audio-3
developer: Stability AI
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python via the stable-audio-3 or stable-audio-tools libraries · Small runs on phones and laptops, Medium on consumer GPUs and Apple silicon · Large is API or enterprise only, not downloadable"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Open weights (Small SFX, Small, Medium) free under the Stability AI Community License for individuals and organisations under US$1M annual revenue; above that an Enterprise licence is needed. Weights are gated: accept the terms on Hugging Face. Large is paid via Stability's API"
licence: "Weights: Stability AI Community License (free under US$1M revenue; outputs may not be used to train other foundation models) · text encoder: Gemma Terms of Use"
difficulty: advanced
difficulty_reason: "Python and a GPU or Apple silicon to run locally; Stability's Hugging Face demo works in the browser, and LoRA fine-tuning takes more work."
first_release: "2026-05"
first_release_confidence: high
last_update: "2026-05"
last_update_note: "Released 20 May 2026 (Stability AI announcement; Hugging Face collection)"
added: 2026-12-20
keywords:
  - k: generative
    why: "Text-to-music and sound effects, up to about six minutes."
  - k: experimental
    why: "Open weights you can fine-tune with LoRAs on your own library."
  - k: high-level
    why: "Describe the music in words, set a length, get audio."
differentiators:
  - text: "Variable length per second: from short sounds to instrumental tracks over six minutes (Medium) or two minutes (Small)."
  - text: "Trained on licensed AudioSparx recordings plus Creative Commons Freesound audio, and its licence lets you sell what you make under US$1M revenue."
  - text: "Edits existing audio too: inpainting replaces a section and continuation extends a short recording."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-20
url: https://huggingface.co/stabilityai/stable-audio-3-medium
stores: []
links:
  - label: Model weights Medium (Hugging Face)
    url: https://huggingface.co/stabilityai/stable-audio-3-medium
  - label: Announcement
    url: https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models
  - label: Try it (Hugging Face Space)
    url: https://huggingface.co/spaces/stabilityai/stable-audio-3
  - label: Research paper (arXiv)
    url: https://arxiv.org/abs/2605.17991
  - label: Licence
    url: https://stability.ai/license
images:
  - src: /images/tools/stable-audio-3/demo-space.webp
    alt: "Stable Audio 3 demo page: model choice of Medium, Small Music or Small SFX, a prompt box, a duration slider up to 380 seconds and a Generate button"
    source: "Image: Stability AI"
    permission: "screenshot of Stability AI's official Hugging Face Space, https://huggingface.co/spaces/stabilityai/stable-audio-3, taken 2026-12-20"
demos:
  - title: "Stable Audio 3: Created Music From 20+ Countries Locally"
    youtube_id: "XO8ZKd8a7Lo"
    source: "Fahd Mirza (YouTube)"
    official: false
  - title: "Stable Audio 3 in ComfyUI: Generate Music, SFX & UI Sounds Locally"
    youtube_id: "BOKhXFl9ihg"
    source: "Addis Pulse Studio (YouTube)"
    official: false
  - title: "single-song stable audio 3 loras?? in gary4local, for gary4juce"
    youtube_id: "21umT5YMle0"
    source: "thepatch_dev (YouTube)"
    official: false
mentions:
  - outlet: "Music Business Worldwide"
    title: "Stability AI launches new audio models that can generate 6-minute music tracks"
    url: https://www.musicbusinessworldwide.com/stability-ai-launches-new-audio-models-that-can-generate-6-minute-music-tracks/
    date: "2026-05"
    note: "Launch coverage of the four-model family and its licensed training data."
community:
  channels: []
used_by: []
peers_checked: 2026-12-30
---

## Summary
Stability AI's 2026 family of text-to-audio models, three of them with downloadable weights: Small SFX for sound effects, Small for music on phones and laptops, and Medium for longer, more structured tracks. A latent diffusion model generates audio at the length you ask for, and can also fill in or extend existing recordings. For developers, researchers and producers who want to generate or fine-tune music and sounds on their own machine; the Large model is only offered through Stability's API.
