---
schema_version: 13
name: "AudioLDM 2"
slug: audioldm-2
developer: "CVSSP, University of Surrey"
developer_note: "Research model by Haohe Liu and co-authors; weights published under the Centre for Vision, Speech and Signal Processing's Hugging Face organisation"
category: code/ai-music-models
tags: [ai]
platforms: [Linux, macOS, Windows]
platforms_note: "Python/PyTorch; runs on CPU, NVIDIA CUDA or Apple MPS (about 20 GB of RAM on MPS, per the README) · command line, a local Gradio web app, or Hugging Face Diffusers' AudioLDM2Pipeline (v0.21.0 and later, about 3× faster) · base checkpoint 1.1B parameters, large 1.5B"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free to download and run locally; non-commercial use only (CC BY-NC-SA 4.0)"
licence: "Code and weights: CC BY-NC-SA 4.0 (non-commercial, share-alike)"
difficulty: advanced
difficulty_reason: "Needs a Python environment, PyTorch and ideally a GPU; generations vary with the random seed and prompt wording."
first_release: "2023-08"
first_release_confidence: high
last_update: "2023-08"
last_update_note: "Last code change-log entry: 27 Aug 2023 (48 kHz and improved 16 kHz checkpoints). Hugging Face model repos were last modified 16 Apr 2024; the paper's v3 went online 11 May 2024 and was published in IEEE/ACM TASLP in 2024. The official Hugging Face demo Space showed a runtime error on 9 Dec 2026."
added: 2026-12-09
differentiators:
  - text: "One model family generates sound effects, music and speech from text; its speech checkpoints take a transcript plus a description of the speaker."
    vs: &peers [ace-step, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, rave, spleeter, stable-audio-open, yue]
  - text: "Both the code and the weights are CC BY-NC-SA 4.0, so neither may be used commercially."
    vs: *peers
  - text: "Besides generating from text, it can upsample and inpaint an existing recording (super-resolution inpainting mode)."
    vs: *peers
keywords:
  - k: generative
    why: "Generates audio from a text prompt, or similar audio from a guide clip."
  - k: high-level
    why: "You describe the sound or music in words; the model handles everything below that."
  - k: experimental
    why: "A research release: 10-second default clips, results depend on seed and hardware, and the README suggests trying several seeds."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/haoheliu/AudioLDM2
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/haoheliu/AudioLDM2
  - label: "Model card (Hugging Face)"
    url: https://huggingface.co/cvssp/audioldm2
  - label: "Music checkpoint (Hugging Face)"
    url: https://huggingface.co/cvssp/audioldm2-music
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/2308.05734
  - label: "Audio samples"
    url: https://audioldm.github.io/audioldm2/
images: []
demos: []
mentions:
  - outlet: arXiv
    title: "AudioLDM 2: Learning Holistic Audio Generation with Self-supervised Pretraining"
    url: https://arxiv.org/abs/2308.05734
    date: "2023-08"
    note: "The paper by Haohe Liu, Mark D. Plumbley and co-authors (submitted 10 Aug 2023), later published in IEEE/ACM Transactions on Audio, Speech, and Language Processing (2024)."
  - outlet: OpenVINO docs
    title: "Sound Generation with AudioLDM2 and OpenVINO"
    url: https://docs.openvino.ai/2023.3/notebooks/270-sound-generation-audioldm2-with-output.html
    note: "Intel's notebook converting the pipeline to OpenVINO and running it in a Gradio app."
community:
  places:
    - type: Issue tracker
      status: official
      url: https://github.com/haoheliu/AudioLDM2/issues
  channels: []
used_by: []
---

## Summary
An open research model that generates audio from a text description: sound effects, music and, with dedicated checkpoints, speech. It's a latent diffusion model; the official checkpoints include a general text-to-audio model (in base and large sizes), a music-only model trained on 665k hours, and a 48 kHz model for higher-fidelity output. You run it from Python, the command line or a local web app, or through Hugging Face Diffusers, and it can also take an existing clip as a guide or fill and upsample one. It's for researchers and tinkerers exploring text-to-audio, not for commercial releases.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: none; the README has no screenshots and there's no official app interface (the Gradio app and Hugging Face Space weren't captured). An official image could be a screenshot of the Space once it runs again.
- Demos: no YouTube video found in search; the official audio samples page (audioldm.github.io) was not reachable here.
- Hugging Face demo Space (haoheliu/audioldm2-text2audio-text2music) reported RUNTIME_ERROR via the HF API on 9 Dec 2026; not linked.
- Developer: listed under CVSSP (the Hugging Face organisation that hosts the weights); the paper's author list also includes people with other affiliations, which weren't read.
- "Trained on 665k hours" for the music checkpoint comes from the model card's "Training Data / h" column.
- OpenVINO mention: title from search results; page not read in full.
- Used by: none found.

## History
- 2026-12-09 created and published by agent (batch 12b, thin shelves), requested by Gad. Facts from the GitHub README and LICENSE (via raw.githubusercontent.com), the Hugging Face model card and API (licence, checkpoints, dates, Space status), and the arXiv abstract page.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).
