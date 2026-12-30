---
schema_version: 14
name: SnapTune
slug: snaptune
developer: Nico Fernandez
category: effects/pitch-vocal
platforms:
- macOS
- Windows
- Linux
platforms_note: 'macOS 11+ (Intel and Apple silicon) · Windows 10+ · Linux x64 and ARM, also LV2 · not notarised or signed: macOS and Windows warn at install'
formats:
- VST3
- AU
- LV2
- Standalone
price_usd: 0
price_model: open-source
price_note: Free, no account · source code under GNU AGPLv3 · tips through Ko-fi
difficulty: beginner
difficulty_reason: Set the key, choose a preset and turn Retune Speed.
first_release: 2026-10
first_release_confidence: high
last_update: 2026-12
last_update_note: Version 2.6.1, 20 December 2026 (GitHub)
added: 2026-12-28
peers_checked: 2026-12-30
keywords:
- k: real-time
  why: A Live mode with 2.7 ms delay for singing through it.
- k: scale-locked
  why: Snaps the voice to a key, one of 13 scales or your own notes.
- k: transparent
  why: Slower settings keep slides and vibrato.
- k: visual
  why: Draws the sung pitch and the corrected one on note lanes.
differentiators:
- text: Runs in the browser on its own site, so you can try it on your voice before installing.
- text: 'Two modes: Live answers in 2.7 ms for recording, Studio takes about 62 ms and keeps the voice’s character.'
- text: Keeps your own vibrato even at the hardest setting, or adds one to held notes.
- text: Follows notes from a MIDI track as well as a key or scale, and can suggest the key by listening.
tags:
- open-source
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-28
url: https://getsnaptune.com
stores: []
links:
- label: Developer
  url: https://getsnaptune.com
- label: Source and releases (GitHub)
  url: https://github.com/NicoFerni/snaptune
images:
- src: /images/tools/snaptune/ui.webp
  alt: 'SnapTune: a green window with a tuner dial, a pitch graph and a row of correction knobs'
  source: 'Image: SnapTune'
  permission: official GitHub repository, https://github.com/NicoFerni/snaptune, downloaded 2026-12-28
demos: []
mentions:
- outlet: Hip Hop Makers
  title: 10 Free Autotune VST Plugins
  url: https://hiphopmakers.com/free-autotune-vst-plugins-best-autotune-software
  date: 2026-12
  note: Includes SnapTune in a roundup of free pitch-correction plug-ins, updated in December 2026.
community:
  places:
  - type: GitHub Issues
    status: official
    url: https://github.com/NicoFerni/snaptune/issues
    note: Bug reports and requests
  channels:
  - label: X
    url: https://x.com/getsnaptune
used_by: []
---

## Summary
A free pitch-correction plug-in for a single voice, from the hard robotic snap to gentle tuning. It finds the sung note, moves it to your key or to notes from a MIDI track, and shows both pitches on a graph. For singers and producers who want tuned vocals without a subscription.
