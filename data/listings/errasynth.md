---
schema_version: 14
name: "ErraSynth"
slug: "errasynth"
developer: "Erraticer"
category: "instruments/synths/wavetable"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Windows 10/11 (64-bit): VST3 and standalone, unsigned installers · macOS, Apple silicon: experimental beta with VST3, AU and standalone, not notarized · Linux: Ubuntu 24.04 test build with VST3 and standalone"
formats: ["VST3", "AU", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download on the maker’s site and GitHub (27 Dec 2026). The AI chat needs your own model or API key."
licence: "GPL-3.0"
difficulty: "intermediate"
difficulty_reason: "Basic synthesis knowledge helps: ten pages cover oscillators, effects, modulation, a piano roll, recording and AI."
first_release: "2026-12"
first_release_confidence: "medium"
last_update: "2026-12"
last_update_note: "Version 0.4.25 for Windows, 27 Dec 2026 (GitHub releases); the Mac and Linux builds are older"
added: 2026-12-27
keywords:
  - {"k": "experimental", "why": "AI agents can edit the patch, and effects can be written in Faust."}
  - {"k": "visual", "why": "Wavetables, envelopes, LFOs and filters are drawn on one page."}
  - {"k": "detailed", "why": "Three oscillators, a modulation matrix and 64 module slots."}
differentiators:
  - {"text": "Built on Vital’s open-source engine, with a chat page that edits the patch through an AI model you connect yourself, local or hosted."}
  - {"text": "Outside AI agents can control the running synth through a local bridge and an MCP server, on Windows."}
  - {"text": "A 64-slot rack loads extra effects, including your own written in Faust and compiled to WebAssembly."}
  - {"text": "Has its own piano roll, resampling recorder and, on Windows, audio-to-MIDI transcription that runs on your computer."}
tags: []
industry_use: "none found"
risk_label: "use at your own risk"
reality_confidence: "medium"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-27
url: "https://errasynth.pages.dev/"
stores: []
links:
  - {"label": "Developer", "url": "https://errasynth.pages.dev/"}
  - {"label": "Listening guide", "url": "https://errasynth.pages.dev/guide/"}
  - {"label": "GitHub", "url": "https://github.com/Erraticer/errasynth"}
images:
  - {"src": "/images/tools/errasynth/ui.webp", "alt": "ErraSynth’s OSC page: three wavetable oscillators and a filter above an envelope, an LFO and an on-screen keyboard", "source": "Image: Erraticer", "permission": "official GitHub repo, https://github.com/Erraticer/errasynth (site/assets/shot-osc.webp), downloaded 2026-12-27"}
  - {"src": "/images/tools/errasynth/ai.webp", "alt": "ErraSynth’s AI page, where a connected model edits the patch from chat", "source": "Image: Erraticer", "permission": "official GitHub repo, https://github.com/Erraticer/errasynth (site/assets/pages/ai.webp), downloaded 2026-12-27"}
demos: []
mentions: []
community: {"places": [{"type": "GitHub Issues", "status": "official", "url": "https://github.com/Erraticer/errasynth/issues"}]}
used_by: []
peers_checked: 2026-12-31
---

## Summary
A free wavetable synth based on Vital, with three oscillators, a sample layer and ten effects. You can shape a sound by hand, ask an AI model you connect to change it, or let an outside agent do the editing. A separate version works as an effect on audio tracks. For sound designers, and for people curious about AI-assisted patching.
