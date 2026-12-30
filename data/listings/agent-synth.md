---
schema_version: 14
name: "Agent Synth"
slug: agent-synth
developer: "Tal Efronny"
category: instruments/synths/modular-synths
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 26 or later, Apple silicon only · Windows 10 or later · Linux is experimental · early builds, not signed by Apple or Microsoft"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: freemium
price_note: "The synth is free and open source, with 30 hosted AI requests a month · Pro: $7 a month or $60 a year for 500 · AI on your own computer costs nothing (agentsynth.app, 30 Dec 2026)"
difficulty: intermediate
difficulty_reason: "You patch modules with cables; the AI can build a first patch, but knowing signal flow helps."
first_release: "2026-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v0.866.0, 30 December 2026 (GitHub releases)"
added: 2026-12-30
peers_checked: 2026-12-30
keywords:
  - k: modular
    why: "Every sound, effect and mix is built from connected modules."
  - k: experimental
    why: "An assistant that builds patches from a written description."
  - k: visual
    why: "Patches, curves and the timeline share one canvas."
  - k: detailed
    why: "Modulation depth can be set on every cable."
differentiators:
  - text: "Describe a sound or a track and an AI assistant proposes the patch; nothing changes until you accept it."
  - text: "Tracks, clips, automation and a mixer sit on the same graph as the modules, so a patch can grow into a whole song."
  - text: "The AI can run on your own computer through Ollama, and the synth works offline without it."
  - text: "Group a patch into a macro with its own named knobs and ports."
tags: [ai, open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://agentsynth.app/
stores: []
links:
  - label: "Developer"
    url: https://agentsynth.app/
  - label: "Download"
    url: https://agentsynth.app/download
  - label: "Source and releases"
    url: https://github.com/Diabl0269/agentsynth
images:
  - src: /images/tools/agent-synth/ui.webp
    alt: "Agent Synth: groups of connected modules on a dark canvas, with the song timeline below"
    source: "Image: Agent Synth"
    permission: "press kit page, https://agentsynth.app/press, 2026-12-30"
  - src: /images/tools/agent-synth/timeline.webp
    alt: "Agent Synth’s timeline with coloured clips on several tracks"
    source: "Image: Agent Synth"
    permission: "press kit page, https://agentsynth.app/press, 2026-12-30"
demos:
  - title: "Macros in AgentSynth — Turn a Messy Modular Patch into Clean Building Blocks"
    youtube_id: "Ot4gqm3FoaE"
    source: "DiabolusLark (YouTube)"
    official: true
  - title: "Ask for a track, then make it yours: an AI assistant inside a free modular synth"
    youtube_id: "MqlsGVeMrKs"
    source: "DiabolusLark (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "Agent Synth Is A New Open-Source Modular Music Environment With An AI Assistant"
    url: https://www.synthtopia.com/content/2026/12/29/agent-synth-is-a-new-open-source-modular-music-environment-with-an-ai-assistant/
    date: "2026-12"
    note: "Launch news; explains the hosted and local AI options."
community: {"places": [], "channels": [{"label": "YouTube", "url": "https://www.youtube.com/@DiabolusLark"}, {"label": "Instagram", "url": "https://www.instagram.com/agentsynthhq"}, {"label": "TikTok", "url": "https://www.tiktok.com/@agentsynth"}]}
used_by: []
---

## Summary
A modular synth and small music studio in one: you connect oscillators, filters and effects on a canvas, then arrange clips on a timeline. An optional AI assistant builds patches or tracks from a written description, and everything it makes stays editable. For people who like patching, or want help starting.
