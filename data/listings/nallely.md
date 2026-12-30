---
schema_version: 14
name: "Nallely"
slug: nallely
developer: "Dr Schlange"
category: workstations/modular-patching
platforms: [macOS, Windows, Linux]
platforms_note: "macOS on Apple silicon and Intel · the Windows build is made automatically and not tested, says the developer · runs on a Raspberry Pi · you patch in a web browser, on a phone too"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source, downloads on GitHub, 24 Dec 2026"
licence: "BSD-3-Clause"
difficulty: advanced
difficulty_reason: "You start it from a command line and need MIDI gear or software to patch; new modules are written in Python."
first_release: "2025-05"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "Version 0.6.0, 1 Jul 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-30
keywords:
  - k: "modular"
    why: "Everything is a module with ports you connect, MIDI synths included."
  - k: "experimental"
    why: "Made for trying odd connections and seeing what comes out."
  - k: "chaotic"
    why: "Modules run without a shared clock, so timing can drift."
  - k: "generative"
    why: "Sequencers, LFOs and feedback can play connected synths by themselves."
  - k: "live"
    why: "Modules can be rewritten in Python while the patch runs."
differentiators:
  - text: "Makes no sound of its own: it patches MIDI synths, controllers and software together and moves their settings."
  - text: "There is no global clock: every module runs in its own thread at its own speed, so parts can drift against each other."
  - text: "Edit a module’s Python code in the browser while it plays; running copies switch to the new version without a restart."
  - text: "Several computers on a local network can share modules and split the work, including Raspberry Pi boards."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://dr-schlange.github.io/nallely-midi/
stores: []
links:
  - label: "Developer"
    url: "https://dr-schlange.github.io/nallely-midi/"
  - label: "GitHub"
    url: "https://github.com/dr-schlange/nallely-midi"
  - label: "Downloads"
    url: "https://github.com/dr-schlange/nallely-midi/releases/latest"
  - label: "Module list"
    url: "https://github.com/dr-schlange/nallely-midi/blob/main/docs/existing-modules.md"
images:
  - src: "/images/tools/nallely/patch.webp"
    alt: "Nallely’s patching view on a phone: an envelope module with its ports, cabled to other modules"
    source: "Image: Dr Schlange"
    permission: "official GitHub repo, https://github.com/dr-schlange/nallely-midi (README), browser and phone bars cropped off, downloaded 2026-12-24"
  - src: "/images/tools/nallely/3d-view.webp"
    alt: "Nallely’s 3D view: a running patch drawn as a network of modules and their ports"
    source: "Image: Dr Schlange"
    permission: "official GitHub repo, https://github.com/dr-schlange/nallely-midi (README), browser and phone bars cropped off, downloaded 2026-12-24"
  - src: "/images/tools/nallely/scopes.webp"
    alt: "Nallely’s patching view with two scopes drawing the signals next to an LFO module"
    source: "Image: Dr Schlange"
    permission: "official GitHub repo, https://github.com/dr-schlange/nallely-midi (README), browser and phone bars cropped off, downloaded 2026-12-24"
demos:
  - title: "Nallely demo - build a patch and debug your running system"
    youtube_id: "rbMnKAdqAVI"
    source: "Dr Schlange (YouTube)"
    official: true
  - title: "Nallely MIDI beta Tlitliltzin - New interface, new way of patching"
    youtube_id: "WJSnnR3E5Ns"
    source: "Dr Schlange (YouTube)"
    official: true
  - title: "Nallely demo - listening to Lorenz Attractor"
    youtube_id: "Y93WoTeRtn0"
    source: "Dr Schlange (YouTube)"
    official: true
  - title: "Hacking a GameBoy emulator to send sound notes as MIDI to a synth using Nallely"
    youtube_id: "3lP3cipBH9U"
    source: "Dr Schlange (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "New Open-Source MIDI Meta-Synth System, Nallely"
    url: "https://www.synthtopia.com/content/2025/05/19/new-open-source-midi-meta-synth-system-nallely/"
    date: "2025-05"
    note: "Launch news: how it grew from a script for one Korg synth, with a feature list."
community:
  places:
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/dr-schlange/nallely-midi/discussions"}
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@DrSchlange"}
used_by: []
---

## Summary
Nallely is a patching environment for MIDI gear. Synths, controllers, LFOs, sequencers and sensors all become modules you connect in a browser page or from Python, and the result plays your instruments. It’s for musicians who also code and like setups that surprise them.
