---
schema_version: 14
name: Eigen
slug: lese-eigen
developer: Lese
category: effects/reverb
platforms:
  - macOS
  - Windows
platforms_note: macOS (Intel and Apple Silicon) · Windows · up to 6 computers, offline activation
formats:
  - VST3
  - AU
  - AAX
price_usd: 65
price_model: paid
price_note: $65 on lese.io (29 Dec 2026) · trial by email
difficulty: intermediate
difficulty_reason: You think in room sizes, positions and materials, and long reverbs have to be rendered first.
first_release: 2023-01
first_release_confidence: medium
last_update: 2026-08
last_update_note: Lese’s blog mentions an update to its spatial plug-ins, Eigen included, a few weeks before 24 Aug 2026
added: 2026-12-29
peers_checked: 2027-01-01
keywords:
  - k: realistic
    why: Works out reflections from room size and wall material.
  - k: visual
    why: A 3D box where you drag the sound and the listener.
  - k: experimental
    why: Builds rooms you can measure, render and export.
  - k: immersive
    why: Mono, stereo or ambisonic output.
differentiators:
  - text: You type in a room’s size, up to 30 m a side, and place the sound and the listener inside it.
  - text: Render mode makes an impulse response with up to 40 reflections and a material for every surface, to use in any convolution reverb.
  - text: Analyze mode shows which low notes the room would make boom.
  - text: The live mode does early reflections only, up to seven bounces deep.
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-29
url: https://lese.io/plugin/eigen/
stores:
  - label: Plugin Boutique
    url: https://www.pluginboutique.com/product/2-Effects/17-Reverb/11947-Eigen
links:
  - label: Developer
    url: https://lese.io/plugin/eigen/
images:
  - src: /images/tools/lese-eigen/ui.webp
    alt: "Lese Eigen: a wireframe room with a sound source and a listener as small cubes, above position sliders and a ceiling material menu"
    source: "Image: Lese"
    permission: official site, https://lese.io/plugin/eigen/, cropped to the interface, downloaded 2026-12-29
demos:
  - title: Lese - Eigen (Play Overview)
    youtube_id: QawOgaCjSrU
    source: Lese Audio Technologies (YouTube)
    official: true
  - title: Lese - Eigen (Render Overview)
    youtube_id: fdnvQOQCRSk
    source: Lese Audio Technologies (YouTube)
    official: true
  - title: Comparing Room Materials in Eigen
    youtube_id: Jij0cv4fs54
    source: Lese Audio Technologies (YouTube)
    official: true
  - title: Finally this is done right!
    youtube_id: JAEEPO3E_q8
    source: Audio Toolshed (YouTube)
    official: false
mentions:
  - outlet: Sound on Sound
    title: Eigen Space Simulator from Lese
    url: https://www.soundonsound.com/news/eigen-space-simulator-lese
    date: 2023-01
    note: Launch news explaining the materials and the Render mode.
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/YMA3HzNeqY
  channels:
    - label: YouTube
      url: https://www.youtube.com/@lese-audio
    - label: Instagram
      url: https://www.instagram.com/lese.io/
    - label: Facebook
      url: https://www.facebook.com/lese.io/
used_by: []
---

## Summary
A room simulator. You set the size of a box-shaped room, what its surfaces are made of, and where the sound and the listener stand. It plays the early reflections live, and renders full reverbs as files you can load elsewhere. For sound design, game audio and curious mixers.
