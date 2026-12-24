---
schema_version: 14
name: "Infinite"
slug: infinite
developer: "Infinite Devices"
category: workstations/modular-patching
platforms: [macOS, Windows, Linux]
platforms_note: "The builds are unsigned, so each system asks for a one-time confirmation · Windows on ARM is a preview · Linux: x86-64, glibc 2.35 or newer"
formats: [Standalone, VST3, AU]
prices:
  - { label: "App", usd: 0, note: "full app, no account" }
  - { label: "Plug-in", usd: 149, note: "VST3 and AU, two computers" }
price_model: "freemium"
price_note: "The app is a free download on the developer’s site. The plug-in is a one-off purchase, sold for $99 at launch (seen 17 Dec 2026), with no trial of its own"
licence: "MIT (source code); the default Linux build is GPL-3.0"
difficulty: "advanced"
difficulty_reason: "Starter patches help, but there are 372 node types across sound, video, 3D and code."
first_release: "2026-08"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "Version 2.3.2, 17 Dec 2026 (GitHub)"
added: 2026-12-17
peers_checked: 2026-12-24
keywords:
- k: modular
  why: "Everything is a node, and any control can be driven by any other."
- k: audiovisual
  why: "Sound, video, 3D and shaders share one canvas and one clock."
- k: real-time
  why: "Pictures and sound run live, for VJ sets and performances."
- k: experimental
  why: "You can write what a node does in its own language, Field."
differentiators:
- text: "Puts a layer-based image editor and a 3D scene with a path tracer next to the synths, all on the same canvas and tempo."
- text: "Field, its own small language, runs the same kind of script as a shader, a mesh deformer or an audio effect, depending on what the code touches."
- text: "A Timeline and a clip-launching Session view sit beside the node canvas, for arranging a piece or playing it live."
- text: "The app is free and open source; running the same canvas as a plug-in in a DAW is the paid part."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://infinitedevices.org/
stores: []
links:
- label: "Developer (free app)"
  url: https://infinitedevices.org/
- label: "Plug-in (paid)"
  url: https://infinitedevices.org/plugin
- label: "GitHub"
  url: https://github.com/n1m21n/Infinite
- label: "Releases"
  url: https://github.com/n1m21n/Infinite/releases
images:
- src: /images/tools/infinite/ui-1.webp
  alt: "Infinite with a synth node open, a panel of performance controls on the right and a grid of clips below"
  source: "Image: Infinite Devices"
  permission: "official GitHub repo, https://github.com/n1m21n/Infinite (docs/screenshots/v2/performance-session.webp), downloaded 2026-12-17"
- src: /images/tools/infinite/ui-2.webp
  alt: "The node canvas: dozens of small modules joined by cables"
  source: "Image: Infinite Devices"
  permission: "official GitHub repo, https://github.com/n1m21n/Infinite (docs/screenshots/v2/node-graph.png), downloaded 2026-12-17"
- src: /images/tools/infinite/ui-3.webp
  alt: "Four sound nodes side by side: Piano, Analog, Granular and Generate Samples"
  source: "Image: Infinite Devices"
  permission: "official GitHub repo, https://github.com/n1m21n/Infinite (docs/screenshots/v2/gallery-sound.png), downloaded 2026-12-17"
demos:
- title: "Introduction to Infinite: Modular DAW, 2D Compositor, 3D Playground"
  youtube_id: "vXRjrDhSq24"
  source: "naman (YouTube)"
  official: true
- title: "Infinite: A DAW for Artists"
  youtube_id: "fgqLZ-0q9wY"
  source: "naman (YouTube)"
  official: true
mentions:
- outlet: "Synthtopia"
  title: "Free Infinite DAW Combines Modular Synthesis, Visuals, and Creative Coding"
  url: https://www.synthtopia.com/content/2026/10/30/free-infinite-daw-combines-modular-synthesis-visuals-and-creative-coding/
  date: "2026-10"
  note: "News piece that walks through the node canvas, the synths and the modulation."
community:
  places:
  - type: "Discord"
    status: official
    url: https://discord.gg/GMeQTyJqkH
  channels:
  - label: YouTube
    url: https://www.youtube.com/@infinite.devices
  - label: Instagram
    url: https://www.instagram.com/infinite.devices/
used_by: []
---

## Summary
Infinite is a workstation where music, video, 3D graphics and code are built as nodes on one canvas. You connect synths, effects, pictures and modulators with cables, then arrange the result on a timeline or play it live from clips and knobs. It’s for audiovisual artists, VJs and musicians who like to build their own tools.
