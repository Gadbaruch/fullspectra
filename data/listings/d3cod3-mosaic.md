---
schema_version: 14
name: Mosaic
slug: d3cod3-mosaic
developer: "Emanuele Mazza (d3cod3)"
category: workstations/modular-patching
platforms:
- macOS
- Linux
platforms_note: "Linux through Flathub or an installer script · the newest Mac download is 0.7.2 · Windows was dropped after version 0.6.6"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free download; open source (MIT)"
licence: MIT
difficulty: expert
difficulty_reason: "You patch sound and image from basic objects, and go further with Pure Data, Lua or shader code."
first_release: "2018-08"
first_release_confidence: high
last_update: "2025-10"
last_update_note: "Version 0.7.3, Oct 2025 (GitHub releases, marked pre-release by the developer)"
added: 2026-12-17
keywords:
- k: audiovisual
  why: "Sound, video and graphics objects share one patch."
- k: modular
  why: "Everything is an object you wire to others."
- k: live
  why: "Made for performing, teaching in class and running installations."
- k: experimental
  why: "Data from video or shaders can drive oscillators, and the other way round."
differentiators:
- text: "Live-code inside the patch in Lua, GLSL shaders or Bash, and edit Pure Data patches while they run."
- text: "Sends visuals to several full-screen outputs, each warped separately, and has projection mapping built in."
- text: "Includes computer vision such as colour tracking, so a video can control a synth in the same patch."
- text: "Objects can be added as C++ plug-ins, and openFrameworks projects can be turned into objects."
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
url: https://github.com/d3cod3/Mosaic
stores: []
links:
- label: GitHub
  url: https://github.com/d3cod3/Mosaic
- label: "Download for Mac (releases)"
  url: https://github.com/d3cod3/Mosaic/releases
- label: "Flathub (Linux)"
  url: https://flathub.org/apps/org.d3cod3.Mosaic
- label: Website
  url: https://mosaic.d3cod3.org
images:
- src: /images/tools/d3cod3-mosaic/ui.webp
  alt: "Mosaic patch: oscillator, reverb, mixer and audio analyser objects wired to a sonogram"
  source: "Image: Emanuele Mazza"
  permission: "official Flathub page, https://flathub.org/apps/org.d3cod3.Mosaic (first screenshot), downloaded 2026-12-17"
- src: /images/tools/d3cod3-mosaic/ui-2.webp
  alt: "Mosaic patch: colour tracking on a video drives an oscillator and a shader"
  source: "Image: Emanuele Mazza"
  permission: "official Flathub page, https://flathub.org/apps/org.d3cod3.Mosaic (second screenshot), downloaded 2026-12-17"
demos:
- title: "Canvas Interaction in Mosaic"
  youtube_id: _hn5jUJpou4
  source: "d3cod3 (YouTube)"
  official: true
- title: "Mosaic 0.4.3 beta"
  youtube_id: D46K_myCuW0
  source: "n3m3da (YouTube)"
  official: true
mentions:
- outlet: "International Conference on Live Coding"
  title: "Mosaic, an openFrameworks based Visual Patching Creative-Coding Platform"
  url: https://zenodo.org/records/3946347
  date: "2019-01"
  note: "The developers’ own conference poster, explaining the idea behind it."
community:
  places:
  - type: Discord
    status: official
    url: https://discord.com/invite/sPJr6EEpyG
  - type: Forum
    status: official
    url: https://mosaicforum.cryptoriot.art/
  channels:
  - label: YouTube
    url: https://www.youtube.com/@d3cod3Channel
used_by: []
---

## Summary
Mosaic is a patching environment for making sound and visuals in real time. You connect objects such as oscillators, filters, video players and shaders on a canvas, and can write code inside the patch. It grew out of an art and technology research group at a Spanish university. It’s for audiovisual artists, live coders and teachers.
