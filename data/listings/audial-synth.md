---
schema_version: 14
name: Audial Synth
slug: audial-synth
developer: Audial
category: instruments/synths/wavetable
platforms:
  - macOS
  - Windows
platforms_note: macOS builds are notarized · Windows builds (VST3 and standalone) are not code-signed yet, so SmartScreen warns on first launch · Linux VST3 only by building from source
formats:
  - VST3
  - AU
  - Standalone
price_usd: 0
price_model: freemium
price_note: "The synth is free, with no account needed · AI resynthesis needs an Audial account: 2 free runs, then a plan from $10/month or $100/year (audialmusic.ai, 15 Dec 2026)"
licence: GPL-3.0 (the synth; the resynthesis engine is a hosted service)
difficulty: intermediate
difficulty_reason: Dropping in a sound is easy; editing the patch needs the basics of wavetable synthesis.
first_release: 2026-09
first_release_confidence: high
last_update: 2026-12
last_update_note: "1.0.2 (3 Dec 2026, GitHub): sign in with an Audial account instead of an API key"
added: 2026-12-15
differentiators:
  - text: "Adds a Resynth panel to Vital's open-source synth: drop in one sound of up to 20 seconds and a hosted AI engine returns an editable patch."
  - text: The patch it makes is a normal .vital preset on your disk, with every oscillator, envelope and effect open to edit, and it also opens in Vital itself.
  - text: The synth you download is open source under GPL-3.0, with the code on GitHub.
  - text: Resynthesis runs on Audial's servers, so it needs a connection and, after 2 free runs, a subscription; the rest works with no account.
keywords:
  - k: evolving
    why: Spectral warping, wavetables and a modulation matrix keep sounds moving.
  - k: experimental
    why: Rebuilds recorded sounds as synth patches.
  - k: visual
    why: Waveforms, envelopes and modulation are animated as they play.
tags:
  - ai
  - open-source
risk_label: use at your own risk
url: https://www.audialmusic.ai/downloads
stores: []
links:
  - label: Audial Synth (free download)
    url: https://www.audialmusic.ai/downloads
  - label: Source code (GitHub)
    url: https://github.com/AudialAI/sound2vital-gui
  - label: How resynthesis works
    url: https://www.audialmusic.ai/company/blog/turn-any-sound-into-a-vital-preset
images:
  - src: /images/tools/audial-synth/ui.webp
    alt: Audial Synth voice page with macros, three oscillators, two filters, envelope and LFO editors and a keyboard
    source: "Image: Audial"
    permission: official site, https://www.audialmusic.ai/downloads, downloaded 2026-12-15
demos: []
mentions:
  - outlet: Synthtopia
    title: Audial Synth Adds AI Resynthesis To A Free, Open-Source Vital Fork
    url: https://www.synthtopia.com/content/2026/12/09/audial-synth-adds-ai-resynthesis-to-a-free-open-source-vital-fork/
    date: 2026-12
    note: "News: what the Resynth panel returns, how long a job takes and what it costs."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@audialmusicai
    - label: Instagram
      url: https://www.instagram.com/audialmusicai/
    - label: X
      url: https://x.com/audialmusicai
    - label: GitHub
      url: https://github.com/AudialAI
used_by: []
industry_use: none found
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-15
---

## Summary
A free wavetable synth built from Vital's open-source code, with a panel that turns a recording of a single sound into a patch. You drop in a one-shot, Audial's online AI engine analyses it for a few minutes, and the result loads as an ordinary preset you can edit. It isn't affiliated with or endorsed by Vital. For producers who hear a sound they like and want a playable starting point.
