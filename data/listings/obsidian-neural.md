---
schema_version: 14
name: "OBSIDIAN Neural"
slug: obsidian-neural
developer: "InnerMost47"
category: workstations/live-looping
platforms: [macOS, Windows, Linux]
platforms_note: "Macs need Apple silicon, and the installer is unsigned for now, so macOS blocks it until you allow it in Privacy & Security · the nine extra engines need your own server with an NVIDIA GPU or an Apple silicon Mac (experimental)"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub, no account for the app itself; open source (AGPL-3.0)"
licence: "App: AGPL-3.0 · AI models downloaded separately: Stability AI Community License (free under US$1M revenue) and Gemma Terms of Use"
difficulty: intermediate
difficulty_reason: "Typing a prompt and triggering loops is quick; the sequencer pages, MIDI mapping and optional GPU server take longer."
first_release: "2025-05"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "Version 3.2.0, build v350, 23 Sep 2026 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-18
keywords:
  - k: live
    why: "Built for the stage: page changes wait for the bar, and every control can be mapped to MIDI."
  - k: loop-based
    why: "Eight tracks of loops, each with four pages to switch between."
  - k: generative
    why: "Loops are made from text prompts by an AI model."
  - k: glitchy
    why: "Each track has a step sequencer for glitch effects, plus a transient scatter button."
  - k: hands-on
    why: "Crossfaders, filters and effects on each track are made to be played."
differentiators:
  - text: "Writes its loops from text prompts with an AI model instead of recording them or pulling them from packs."
  - text: "The basic model runs on the computer’s own processor, offline after one download; the maker quotes about 11 seconds per loop on a laptop."
  - text: "Eight tracks, each with four pages of eight step sequences, so one set can hold 256 patterns."
  - text: "Ableton Link in the standalone app, and loops are stretched to the project tempo as they load."
tags: [ai]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://github.com/innermost47/obsidian-neural
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/innermost47/obsidian-neural
  - label: "Downloads"
    url: https://github.com/innermost47/obsidian-neural/releases
  - label: "GPU server (optional)"
    url: https://github.com/innermost47/obsidian-neural-gpu-server
  - label: "Stable Audio 3 Medium (model and licence)"
    url: https://huggingface.co/stabilityai/stable-audio-3-medium
images:
  - src: /images/tools/obsidian-neural/ui.webp
    alt: "OBSIDIAN Neural: a prompt bank on the left, eight loop tracks with waveforms and step sequencers in the middle, crossfaders below and effects on the right"
    source: "Image: InnerMost47"
    permission: "official GitHub repo, https://github.com/innermost47/obsidian-neural (screenshot.png), downloaded 2026-12-17"
demos:
  - title: "Interview Créateur OBSIDIAN-Neural : Le Premier VST d'IA Générative pour le Live"
    youtube_id: "DGL9NYhyZfM"
    source: "Chart Photography (YouTube)"
mentions:
  - outlet: "Synthtopia"
    title: "Obsidian Neural Brings AI-Generated Samples To Your DAW"
    url: https://www.synthtopia.com/content/2025/12/22/obsidian-neural-brings-ai-generated-samples-to-your-daw/
    date: "2025-12"
    note: "News of an earlier version, with the maker’s video of a set built from prompted loops."
community:
  places:
    - type: "GitHub Discussions"
      status: official
      url: https://github.com/innermost47/obsidian-neural/discussions
used_by: []
---

## Summary
OBSIDIAN Neural is a free eight-track loop sampler that fills its own tracks. Type what you want to hear, or drag in a saved prompt, and an AI model makes a loop in time with your project; then trigger, sequence, crossfade and treat the loops live. It runs as a plug-in or on its own, for performers who want to build a set loop by loop.
