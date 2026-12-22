---
schema_version: 14
name: "Carla"
slug: carla
developer: falkTX (KXStudio)
developer_note: "Filipe Coelho; part of the KXStudio project"
category: workstations/plugin-hosts
platforms: [Linux, macOS, Windows]
platforms_note: "Linux, macOS and Windows as first-class platforms · hosts LADSPA, DSSI, LV2, VST2, VST3 and AU, plus SF2/SFZ files · also runs as a plugin (LV2 and VST2 at minimum)"
formats: [Standalone, LV2]
price_usd: 0
price_model: open-source
price_note: "Free and open source"
difficulty: advanced
difficulty_reason: "A powerful, very technical host with a patchbay; best for people comfortable with Linux audio."
first_release: "2012"
first_release_confidence: low
last_update: "2025-07"
last_update_note: "v2.5.10 (31 Jul 2025, GitHub)"
added: 2026-12-07
keywords:
  - k: modular
    why: "A patchbay where plugins and audio/MIDI ports are wired together."
  - k: minimal
    why: "A no-frills rack and patchbay without a timeline."
  - k: experimental
    why: "Plugin bridges load formats and types not native to the current platform."
differentiators:
  - text: "Two ways to run plugins: a rack that processes them top to bottom, or a patchbay where you wire audio and MIDI ports yourself; with JACK, each plugin can also be its own client."
  - text: "Loads LADSPA, DSSI, LV2, VST2, VST3 and AU plugins plus SF2, SF3 and SFZ sound banks, and itself runs inside a DAW as an LV2 or VST2 plugin."
  - text: "Plugin parameters can be automated by MIDI CC, and the whole host controlled over the network with OSC."
peers_checked: 2026-12-19
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://kx.studio/Applications:Carla
licence: "GPL-2.0-or-later"
stores: []
links:
  - label: "Developer"
    url: https://kx.studio/Applications:Carla
  - label: "Source code"
    url: https://github.com/falkTX/Carla
images:
  - src: /images/tools/carla/ui-1.webp
    alt: "Carla rack view"
    source: "Image: KXStudio"
    permission: "official site, https://kx.studio/Applications:Carla (screenshots/carla.png), downloaded 2026-12-07"
  - src: /images/tools/carla/ui-2.webp
    alt: "Carla patchbay view"
    source: "Image: KXStudio"
    permission: "official site, https://kx.studio/Applications:Carla (screenshots/carla-patchbay.png), downloaded 2026-12-07"
demos:
  - title: "Sonoj 2017: Carla Plugin Host"
    youtube_id: "IPwO3NEwsMU"
    source: "Sonoj (YouTube)"
    official: false
  - title: "Carla (Audio) On Linux"
    youtube_id: "RaEdAaHiw_0"
    source: "Vensire Studios (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/falkTX/Carla
  channels: []
used_by: []
---

## Summary
A free, open-source plugin host that loads almost every plugin format, with a rack view and a patchbay for wiring plugins and ports together. It's a key tool in Linux audio, also runs on Mac and Windows, and can itself be loaded as a plugin to bring other formats into a DAW.
