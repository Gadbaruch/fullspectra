---
schema_version: 14
name: "osci-render"
slug: osci-render
developer: "James H Ball"
category: instruments/experimental
platforms: [macOS, Windows, Linux]
platforms_note: "Plug-in or standalone app on macOS, Windows and Linux · AU on macOS"
formats: [VST3, AU, Standalone]
prices:
  - { label: "Free", usd: 0, note: "the basics: 3D objects, images, text and Lua" }
  - { label: "Premium", usd: 40, note: "adds video input, recording and more effects" }
price_model: freemium
price_note: "Prices from the developer's site, 16 Dec 2026 · the source code is public (GPL-3.0)"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Drop in a file and it plays; making it musical takes MIDI, effects and some trial and error."
first_release: "2021"
first_release_confidence: medium
last_update: "2026-09"
last_update_note: "Version 2.9.9.3, 20 Sep 2026 (GitHub releases)"
added: 2026-12-16
peers_checked: 2026-12-25
keywords:
  - k: audiovisual
    why: "The sound and the picture on the oscilloscope are the same signal."
  - k: experimental
    why: "Tones come from outlines of objects, images and text."
  - k: playful
    why: "Load almost any picture or 3D model to hear what it sounds like."
  - k: live
    why: "Everything can be moved by MIDI or automation while it draws."
differentiators:
  - text: "Draws with sound: the left and right channels steer an oscilloscope beam, so the waveform you hear is the picture you see."
  - text: "Turns 3D objects, SVGs, images, GIFs, text and Blender scenes into audio; the premium version adds video files and live video."
  - text: "Write your own shapes, sounds and effects in Lua, with sliders the DAW can automate."
  - text: "Has its own simulated oscilloscope on screen, and the output also drives a real one in X-Y mode."
tags: [open-source]
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://osci-render.com/
stores: []
links:
  - {label: "Developer", url: "https://osci-render.com/"}
  - {label: "Source code (GitHub)", url: "https://github.com/jameshball/osci-render"}
  - {label: "sosci, the oscilloscope-only plug-in", url: "https://osci-render.com/sosci/"}
  - {label: "osci-motion, the animation app for oscilloscopes", url: "https://osci-render.com/motion/"}
images:
  - src: /images/tools/osci-render/screen-1.webp
    alt: "osci-render: three green wireframe cubes on a simulated oscilloscope beside a grid of audio effects"
    source: "Image: James H Ball"
    permission: "official site, https://osci-render.com/, downloaded 2026-12-16"
  - src: /images/tools/osci-render/screen-2.webp
    alt: "osci-render drawing the words hello world in green, with effect sliders and a text editor"
    source: "Image: James H Ball"
    permission: "official site, https://osci-render.com/, downloaded 2026-12-16"
  - src: /images/tools/osci-render/screen-3.webp
    alt: "osci-render drawing a spiral from a Lua script shown in the code editor"
    source: "Image: James H Ball"
    permission: "official site, https://osci-render.com/, downloaded 2026-12-16"
demos:
  - {title: "Osci-Render Tutorial - Basic Overview", youtube_id: "iSv9I2Qj-rQ", source: "James H Ball (YouTube)", official: true}
  - {title: "Osci-Render Tutorial - Effects", youtube_id: "A3dYV_r-xPk", source: "James H Ball (YouTube)", official: true}
  - {title: "Announcing osci-render 2.0 - an audio plugin for oscilloscope music", youtube_id: "qQIYtuoDx3w", source: "James H Ball (YouTube)", official: true}
  - {title: "James H Ball - Energy", youtube_id: "hBGXEOhuTAU", source: "James H Ball (YouTube)", official: true}
  - {title: "you have to see this plugin!", youtube_id: "OjRFsQxnKLc", source: "Polarity Music (YouTube)", official: false}
  - {title: "Free/Pay What You Want Synth - osci-render by jameshball (No Talking)", youtube_id: "wb0eT1B0wFk", source: "Elektronick Musick (YouTube)", official: false}
mentions:
  - outlet: "Hackaday"
    title: "Amazing Oscilloscope Demo Scores The Win At Revision 2025"
    url: https://hackaday.com/2025/04/26/amazing-oscilloscope-demo-scores-the-win-at-revision-2025
    date: "2025-04"
    note: "On Primer, a prize-winning piece of oscilloscope music made partly with osci-render."
community:
  places:
    - {type: Discord, status: official, url: "https://discord.gg/ekjpQvT68C"}
    - {type: GitHub Issues, status: official, url: "https://github.com/jameshball/osci-render/issues"}
  channels:
    - {label: "YouTube", url: "https://www.youtube.com/@JamesHBall"}
used_by:
  - who: "DJ_Level_3 and Marv1994 (BUS ERROR Collective)"
    what: "Primer, the oscilloscope demo that won the Wild category at Revision 2025 (DJ_Level_3 also contributes code to osci-render)"
    source_url: https://hackaday.com/2025/04/26/amazing-oscilloscope-demo-scores-the-win-at-revision-2025
---

## Summary
A synthesizer that makes sound by drawing. Give it a 3D model, an image, some text or a script, and it traces the outline as a stereo signal that shows the picture on an oscilloscope. It's for audiovisual artists, and for producers who want tones from an unusual source.
