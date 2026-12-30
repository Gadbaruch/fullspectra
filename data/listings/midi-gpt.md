---
schema_version: 14
name: "MIDI-GPT"
slug: midi-gpt
developer: "Metacreation Lab"
category: code/ai-music-models
platforms: [macOS, Windows, Linux]
platforms_note: "Python 3.10 to 3.14 on Linux (x86_64), macOS and Windows"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Code free and open source; model weights are for non-commercial research and education, and need a free Hugging Face account"
licence: "Code: MIT · Weights: CC BY-NC 4.0 (non-commercial)"
difficulty: expert
difficulty_reason: "Used from Python code or over a local server; there is no app."
first_release: "2025-01"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "v0.4.2, 26 October 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2026-12-30
keywords:
  - k: generative
    why: "Writes new bars and tracks."
  - k: ensemble
    why: "Works on several tracks at once."
  - k: experimental
    why: "A research model from a university lab."
differentiators:
  - text: "Works with notes, not audio: it reads a MIDI file and writes one back."
  - text: "Fills in the bars you choose and leaves the rest of your arrangement alone."
  - text: "Steer it by note density, how many notes sound together and note length; two larger models add key, pitch range and genre."
  - text: "Runs as a Python package, a local web server or a live OSC server that answers bar by bar."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/Metacreation-Lab/MIDI-GPT
stores: []
links:
  - label: "Developer"
    url: https://github.com/Metacreation-Lab/MIDI-GPT
  - label: "Documentation"
    url: https://metacreation-lab.github.io/MIDI-GPT/
  - label: "Model weights (Hugging Face)"
    url: https://huggingface.co/Metacreation/MIDI-GPT
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/2501.17011
images: []
demos: []
mentions: []
used_by: []
---

## Summary
An AI model that writes multitrack MIDI. Give it a file and it can replace chosen bars or add tracks that fit the others, following settings such as density and note length. The code is MIT, but the weights are for non-commercial research and education only.
