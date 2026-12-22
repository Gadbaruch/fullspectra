---
schema_version: 14
name: Resonant
slug: resonant
developer: calesthio
category: workstations/new-experimental
platforms:
  - Windows
platforms_note: Windows 10 or 11, x64 · unsigned installer and portable build · song generation needs an NVIDIA graphics card with about 6–8 GB of memory, voice conversion an NVIDIA CUDA card with 6 GB or more · macOS and Linux builds not published
formats:
  - Standalone
price_usd: 0
price_model: open-source
price_note: Free download from the GitHub releases page (read 19 Dec 2026); no account, API key or subscription.
licence: "App: AGPL-3.0-only (your music isn't covered and stays yours) · Optional models, downloaded separately: ACE-Step 1.5 (MIT), Seed-VC (GPL-3.0; its checkpoints keep their own licences), OpenAI Whisper tiny.en / base.en (MIT)"
difficulty: intermediate
difficulty_reason: The workstation opens on a ready groove, but installing the optional AI providers, preparing vocal stems and connecting an AI assistant take some setup.
first_release: 2026-08
first_release_confidence: high
last_update: 2026-08
last_update_note: Version 0.5.0, 7 Aug 2026 (GitHub releases)
added: 2026-12-19
keywords:
  - k: generative
    why: Generates complete songs, with vocals or instrumental, from a prompt and lyrics through ACE-Step.
  - k: loop-based
    why: The Flow view launches clips and scenes, then captures them into the arrangement.
  - k: high-level
    why: You can ask an AI assistant for an outcome and let it write, arrange, mix and export.
  - k: automatic
    why: A connected assistant can produce a whole song through the MCP server without you programming each step.
differentiators:
  - text: Ships a local MCP server, so Codex, Claude Code or another assistant can write, arrange, mix and export saved projects, limited to one folder you choose.
  - text: Seed-VC turns an isolated vocal into your own singing voice, after you confirm the voice rights; it records where each conversion came from.
  - text: Songwriter Studio coaches lyrics and song structure with separate packs for English, Hindi, Mandarin, Korean, Spanish and Japanese songwriting.
  - text: Windows only, with unsigned builds; the AI models are optional downloads, and the workstation works without them.
tags:
  - ai
  - open-source
  - generative
peers_checked: 2026-12-22
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-19
url: https://github.com/calesthio/Resonant/releases/latest
stores: []
links:
  - label: Download (GitHub releases)
    url: https://github.com/calesthio/Resonant/releases/latest
  - label: Source code and guide (GitHub)
    url: https://github.com/calesthio/Resonant
  - label: ACE-Step 1.5 (song model)
    url: https://github.com/ACE-Music/ACE-Step-1.5
  - label: Seed-VC (voice conversion model)
    url: https://github.com/Plachtaa/seed-vc
demos: []
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/calesthio/Resonant/issues
used_by: []
images:
  - src: /images/tools/resonant/ui-1.webp
    alt: The Flow view, a clip grid of tracks and scenes above a waveform editor, with an inspector on the right
    source: "Image: calesthio"
    permission: official GitHub README (docs/assets/screenshots/flow-audio.png), https://github.com/calesthio/Resonant, 2026-12-19
  - src: /images/tools/resonant/ui-2.webp
    alt: The Arrange view, a linear song timeline built from clip references
    source: "Image: calesthio"
    permission: official GitHub README (docs/assets/screenshots/arrange.png), https://github.com/calesthio/Resonant, 2026-12-19
  - src: /images/tools/resonant/ui-3.webp
    alt: Songwriter Studio, a lyric editor with section blueprints and coaching signals
    source: "Image: calesthio"
    permission: official GitHub README (docs/assets/screenshots/songwriter-studio.png), https://github.com/calesthio/Resonant, 2026-12-19
---

## Summary
Resonant is a free, open-source music workstation for Windows that combines a clip launcher, an arrangement timeline, an instrument library and a mixer with optional AI tools that run on your own computer. It can generate whole songs with ACE-Step 1.5, convert a sung vocal into your own voice with Seed-VC, and let an AI assistant work on projects through its MCP server. It's for people who want to make AI-assisted songs locally, without credits or cloud uploads.
