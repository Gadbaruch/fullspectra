---
schema_version: 14
name: "SynthMaker"
slug: synthmaker
developer: "ViDesk"
category: workstations/modular-patching
platforms: [Web, macOS, Windows, Linux, iOS]
platforms_note: "Runs in the browser at synthmaker.com/app with nothing to install. Desktop apps: macOS 26 or later (Apple silicon and Intel), Windows 10 or 11 (x64 and Arm), Linux via Flatpak (x64 and Arm). iPhone and iPad app on the App Store (iOS 26 or later); new features reach iOS later. The separate free SynthMaker Player plays exported sounds as a VST3, CLAP or AU plug-in on macOS, Windows and Linux."
formats: [Standalone, VST3, CLAP, AU]
price_usd: 0
price_model: freemium
price_note: "Free to play every sound and song, open any module's patch, parts list and code, and take most lessons. SynthMaker Pro, a one-time purchase, unlocks changing circuits, writing modules and the Pro lessons on every platform with one account: $29.99 as an in-app purchase on the App Store (checked 18 Dec 2026; the web checkout shows prices at checkout). Code export (Rust, C++ for JUCE) is a separate SynthMaker Developer product."
difficulty: advanced
difficulty_reason: "Playing the built-in sounds and Filament case is easy, but its real use, building instruments from circuit parts lists, patches and code, needs some electronics or DSP understanding; the lessons build it up step by step."
first_release: "2026-11"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Web version 472, 18 Dec 2026 (synthmaker.com/whats-new). The new SynthMaker, written from scratch, was announced in November 2026 (Synthtopia, 17 Nov 2026); its creator also made the original SynthMaker of the 2000s."
added: 2026-12-18
peers_checked: 2026-12-24
keywords:
  - k: modular
    why: "Circuits, physics models and DSP modules are patched together with cables, including the Filament modular case."
  - k: low-level
    why: "Circuits are entered part by part, down to resistors, transistors and chips, and modules can be written as code."
  - k: educational
    why: "A free circuits course and lessons that build the Filament case one unit at a time."
  - k: experimental
    why: "Built for trying out circuits and physical models rather than playing finished presets."
  - k: realistic
    why: "Instruments like a guitar, cello and piano are computed from strings, bodies and hammers, with no samples."
differentiators:
  - text: "Type a circuit's parts list, from resistors to chips like the 555 or 3340, and it draws the schematic and plays it, simulated part by part as it runs."
  - text: "The patch view and a text code view stay in sync, so a sound can be built with cables or written as code."
  - text: "Instruments built from physics, such as a guitar from a string, a pick and a body, sit beside the circuits as modules you can open."
  - text: "Runs in a browser with nothing to install, and a free SynthMaker Player plug-in plays exported sounds in a DAW."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://synthmaker.com/
stores:
  - label: "App Store (iPhone and iPad)"
    url: https://apps.apple.com/app/id6444807461
links:
  - label: "SynthMaker (free, in your browser)"
    url: https://synthmaker.com/app/
  - label: "Developer"
    url: https://synthmaker.com/
  - label: "Downloads (Mac, Windows, Linux)"
    url: https://synthmaker.com/download/
  - label: "SynthMaker Pro"
    url: https://synthmaker.com/pro/
  - label: "SynthMaker Player (free plug-in)"
    url: https://synthmaker.com/player/
  - label: "Filament modular synth"
    url: https://synthmaker.com/filament/
  - label: "Manual"
    url: https://synthmaker.com/manual/
  - label: "What runs where"
    url: https://synthmaker.com/platforms/
images:
  - src: /images/tools/synthmaker/patch-and-code.webp
    alt: "SynthMaker patch editor with Voice, two Oscillators, Filter, Envelopes, VCA and Output nodes wired together, beside the same patch written as code"
    source: "Image: SynthMaker"
    permission: "official site, https://synthmaker.com/ (img/landing/code.webp), downloaded 2026-12-18"
  - src: /images/tools/synthmaker/filament.webp
    alt: "SynthMaker's Filament modular case: Keys, VCO, ENV, LFO, Noise, Ladder, VCA and Out units patched with coloured cables, with a low-pass gate on a second row"
    source: "Image: SynthMaker"
    permission: "official site, https://synthmaker.com/ (img/landing/filament.webp), downloaded 2026-12-18"
  - src: /images/tools/synthmaker/module.webp
    alt: "A SynthMaker patch with an Acid module showing its own panel of patch points, between Voice and Output nodes and a Delay, Reverb and Master chain"
    source: "Image: SynthMaker"
    permission: "official site, https://synthmaker.com/ (img/landing/cables.webp), downloaded 2026-12-18"
demos:
  - title: "One cable makes this acid line squelch: two OTA chips, built from parts"
    youtube_id: esz_lAowczI
    source: "SynthMaker (YouTube)"
    official: true
  - title: "A steel-string guitar from physics: a stiff string, a pick and a big body (Built from Physics S2 E2)"
    youtube_id: -bDlr2X-1W4
    source: "SynthMaker (YouTube)"
    official: true
  - title: "Your synth as code: see it, edit it, share it | SMPL"
    youtube_id: Tirig0pHhN4
    source: "SynthMaker (YouTube)"
    official: true
  - title: "How to share a patch on the SynthMaker forum, so it plays right in your post"
    youtube_id: 7k7MuCun1aA
    source: "SynthMaker (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "SynthMaker Returns As A Modular Synthesis & Circuit Simulation Environment For Mac & Your Web Browser"
    url: https://www.synthtopia.com/content/2026/11/17/synthmaker-returns-as-a-modular-synthesis-circuit-simulation-environment-for-mac-your-web-browser/
    date: "2026-11"
    note: "Launch news: the original SynthMaker's creator rewrote it for the web and Mac around component-level circuit simulation."
  - outlet: "Synthtopia"
    title: "SynthMaker Adds Classic ICs As Circuit Components, With Playable Atari Punk Console"
    url: https://www.synthtopia.com/content/2026/11/26/synthmaker-adds-classic-ics-circuit-components-atari-punk-console/
    date: "2026-11"
    note: "Logic chips, the 555 and synth ICs such as the 3340 and 2164 added as parts, entered by part number."
  - outlet: "Synthtopia"
    title: "SynthMaker Filament Is A Browser-Based Modular Synthesizer With Real Circuit Simulation"
    url: https://synthtopia.com/content/2026/12/07/synthmaker-filament-is-a-browser-based-modular-synthesizer-with-real-circuit-simulation
    date: "2026-12"
    note: "Filament, a modular case inside SynthMaker with lessons that build it unit by unit."
  - outlet: "Rekkerd.org"
    title: "SynthMaker Filament: Browser-based modular synth where every unit is a real circuit"
    url: https://rekkerd.org/synthmaker-filament-browser-based-modular-synth-where-every-unit-is-a-real-circuit/
    date: "2026-12"
    note: "News on Filament and its circuit-simulated units."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/p6MW67DcsK
      note: "Linked from synthmaker.com"
    - type: Forum
      status: official
      url: https://synthmaker.com/forum/
      note: "SynthMaker forum; patches can play inside posts"
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?p=9331664
      note: "KVR thread where the developer announced the new SynthMaker"
  channels:
    - label: YouTube
      url: https://youtube.com/@synthmaker
    - label: Instagram
      url: https://www.instagram.com/synthmakerapp
    - label: TikTok
      url: https://www.tiktok.com/@synthmakerapp
    - label: X
      url: https://x.com/SynthMakerApp
used_by: []
---

## Summary
SynthMaker is a sound lab that runs in the browser and as an app for Mac, Windows, Linux, iPhone and iPad. You build instruments and effects by typing a circuit's parts list, patching modules with cables or writing code, and it simulates each circuit part by part as it plays; it also has physics-modelled strings and bodies, the Filament modular case and a set of lessons. It's for people who want to understand how synth circuits and sounds are made, and playing and looking inside everything is free.
