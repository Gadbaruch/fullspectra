---
schema_version: 14
name: "master_me"
slug: trummerschlunk-master-me
developer: "Klaus Scheuermann"
category: utilities/mastering-assistants
platforms: [macOS, Windows, Linux]
platforms_note: "VST2 as well · standalone version runs through JACK · Linux builds for Intel, ARM and RISC-V"
formats: [VST3, AU, CLAP, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from GitHub releases; open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: beginner
difficulty_reason: "Easy mode asks for a preset and a loudness target; Expert mode opens the whole chain for people who know compressors."
first_release: "2022-09"
first_release_confidence: high
last_update: "2025-07"
last_update_note: "Version 1.3.1, 2 Jul 2025 (GitHub releases)"
added: 2026-12-17
peers_checked: 2026-12-31
keywords:
  - k: automatic
    why: "A leveler rides the volume towards a loudness target by itself."
  - k: real-time
    why: "Made to sit on a live stream while it is on air, with no added latency."
  - k: transparent
    why: "The chain aims for a natural, balanced and consistent sound rather than added colour."
differentiators:
  - text: "Built for sound that is on air: live streams, podcasts and internet radio. Its maker says not to use it for mastering recorded music."
  - text: "Adds no latency, and a silence detector pauses the leveler until sound comes back."
  - text: "Easy mode has five presets named after their targets, such as YouTube at -14 LUFS and EBU R128 at -23 LUFS."
  - text: "Free and open source, as a plug-in on Linux as well as macOS and Windows."
tags: []
industry_use: none found
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-17
url: https://github.com/trummerschlunk/master_me
stores: []
links:
  - label: "GitHub"
    url: https://github.com/trummerschlunk/master_me
  - label: "Download (releases)"
    url: https://github.com/trummerschlunk/master_me/releases
images:
  - src: /images/tools/trummerschlunk-master-me/easy.webp
    alt: "master_me in Easy mode: level meters, a target slider, a loudness graph and five presets"
    source: "Image: Klaus Scheuermann"
    permission: "developer's GitHub repository, https://github.com/trummerschlunk/master_me (img/screenshot-easy.png), downloaded 2026-12-17"
  - src: /images/tools/trummerschlunk-master-me/expert.webp
    alt: "master_me in Expert mode: gate, EQ, leveler, compressors, limiter and brickwall in signal order"
    source: "Image: Klaus Scheuermann"
    permission: "developer's GitHub repository, https://github.com/trummerschlunk/master_me (img/screenshot-expert.png), downloaded 2026-12-17"
demos: []
mentions:
  - outlet: "Libre Arts"
    title: "Master live broadcasting streams with master_me"
    url: https://librearts.org/2022/09/introducing-master-me/
    date: "2022-09"
    note: "Introduces the plug-in, its presets and how to put it on the master bus of a live stream."
  - outlet: "Prototype Fund"
    title: "master_me - better sound for streaming and conferences"
    url: https://www.prototypefund.de/en/projects/soundsgood-better-sound-for-streaming-and-conferences
    date: "2025-04"
    note: "Project page of the German public fund that paid for part of the development."
used_by: []
---

## Summary
master_me is an automatic mastering plug-in for live audio. A leveler brings the sound to a chosen loudness, then compressors, a limiter and a brickwall stage even it out. It’s for streamers, podcasters and internet radio stations who want steady levels without setting up a chain themselves.
