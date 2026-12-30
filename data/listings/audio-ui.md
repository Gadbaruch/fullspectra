---
schema_version: 14
name: "audio/ui"
slug: audio-ui
developer: "Ouest Labs"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "Components for React, Vue, Svelte or plain web pages · the styled versions need React 19 and Tailwind CSS v4 · not for native apps"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source, 24 Dec 2026"
licence: "MIT"
difficulty: advanced
difficulty_reason: "You need to build web apps in JavaScript or TypeScript; each component has its own docs page with a live preview."
first_release: "2025-12"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Command-line tool 0.4.0, 20 Dec 2026 (GitHub releases)"
added: 2026-12-24
keywords:
  - k: "visual"
    why: "It draws the controls and displays of a music app."
  - k: "modular"
    why: "Take one knob or a whole piano roll; each part installs separately."
  - k: "hands-on"
    why: "You copy the code into your project and change it."
differentiators:
  - text: "Supplies the interface rather than the audio: knobs, faders, meters, piano rolls, sequencers and arrangement timelines."
  - text: "The code is copied into your own project instead of installed as a dependency, so you can change any part of it."
  - text: "Controls are built to work with a mouse, a keyboard and a screen reader."
  - text: "Has a documentation server and a skill for AI coding agents, so they can look up and install components."
tags: [open-source]
peers_checked: 2026-12-30
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://www.audio-ui.dev/
stores: []
links:
  - label: "Developer"
    url: "https://www.audio-ui.dev/"
  - label: "Components"
    url: "https://www.audio-ui.dev/docs/components"
  - label: "Demo DAW"
    url: "https://daw.audio-ui.dev/"
  - label: "Demo instruments"
    url: "https://lab.audio-ui.dev/"
  - label: "GitHub"
    url: "https://github.com/ouestlabs/audio-ui"
images:
  - src: "/images/tools/audio-ui/daw.webp"
    alt: "A demo DAW built with audio/ui: a sound library, coloured clips on tracks, and a drum rack below"
    source: "Image: Ouest Labs"
    permission: "official GitHub repo, https://github.com/ouestlabs/audio-ui, downloaded 2026-12-24 (apps/daw)"
  - src: "/images/tools/audio-ui/fm-synth.webp"
    alt: "Nova-4, a demo FM synth panel built with audio/ui, with knobs, faders, a display and a piano keyboard"
    source: "Image: Ouest Labs"
    permission: "official GitHub repo, https://github.com/ouestlabs/audio-ui, downloaded 2026-12-24 (apps/lab)"
demos: []
mentions: []
community:
  places:
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/ouestlabs/audio-ui/discussions"}
used_by: []
---

## Summary
audio/ui is a set of ready-made controls and displays for music apps on the web, from single knobs to a full piano roll. You add the parts you need and connect them to your own sound engine, or to the Web Audio hooks it includes. It’s for web developers building synths, samplers, players or DAWs.
