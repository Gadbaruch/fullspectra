---
schema_version: 13
name: "plugdata"
slug: plugdata
developer: plugdata
developer_note: "Open-source project led by Timothy Schoen (App Store seller); built on Pure Data (pd-vanilla)"
category: workstations/modular-patching
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "macOS, Windows, Linux and BSD desktop apps · iPad and iPhone app (iOS 12 or later) · exports C/C++ for Electro-Smith Daisy and other hardware via Heavy/hvcc"
formats: [Standalone, VST3, AU, CLAP, LV2]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0), no account needed · optional paid patches in the plugdata store"
difficulty: expert
difficulty_reason: "Friendlier than plain Pd, but it is still visual programming from objects up."
first_release: "2022-01"
first_release_confidence: high
last_update: "2026-03"
last_update_note: "v0.9.3-2, 6 Mar 2026 (GitHub); v0.9.4-test1 pre-release 25 Nov 2026; iOS app v0.9.3 (Feb 2026)"
added: 2026-12-07
differentiators:
  - text: "Pure Data with a modern interface, as a plugin and an iOS app."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plogue-bidule, pure-data, symbolic-sound-kyma, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Exports patches as C/C++ for hardware like the Daisy."
    vs: *peers
keywords:
  - k: low-level
    why: "Pd objects down to single oscillators and math, plus ELSE and cyclone libraries."
  - k: modular
    why: "Drop objects on a canvas and connect them with cables."
  - k: educational
    why: "The developers pitch it for classrooms as well as stages."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://plugdata.org/
licence: "GPL-3.0"
stores:
  - label: App Store (iOS)
    url: https://apps.apple.com/us/app/plugdata/id6473122351
links:
  - label: Developer
    url: https://plugdata.org/
  - label: "Patch store"
    url: https://plugdata.org/store.html
  - label: GitHub
    url: https://github.com/plugdata-team/plugdata
  - label: "Pure Data (the engine)"
    url: https://puredata.info/
images:
  - src: /images/tools/plugdata/ui-1.webp
    alt: "plugdata editor with a patch, object browser and console"
    source: "Image: plugdata"
    permission: "official site, https://plugdata.org/, downloaded 2026-12-07"
demos:
  - title: "Pure Data as a VST Plugin! [PlugData]"
    youtube_id: "s0Gr2YmHz1A"
    source: "Sound Simulator (YouTube)"
    official: false
  - title: "PLUGDATA - Max & PureData in your DAW"
    youtube_id: "dyHyEkOp_Ic"
    source: "Lionel - kalikay - Hubert (YouTube)"
    official: false
  - title: "How to set up and use Daedalus in plugdata | Guide for Absolute Beginners"
    youtube_id: "aoaxnIyOtoM"
    source: "Sound Codex (YouTube)"
    official: false
  - title: "Create your own synths and pedals with plugdata, Daisy Seed and Hothouse"
    youtube_id: "45YNmjSBS_8"
    source: "Floyd Steinberg (YouTube)"
    official: false
  - title: "PlugData: Exporting VST Clap Plugins"
    youtube_id: "tNIF09KX5Vk"
    source: "Polarity Music (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "plugdata, cyclone get major updates - free stuff for patchers and end users"
    url: https://cdm.link/plugdata-cyclone-get-major-updates-free-stuff-for-patchers-and-end-users/
    note: "Covers the 0.9.3 update and what the plugin wrapper takes."
  - outlet: "KVR Audio"
    title: "Octagon Audio releases PlugData v0.6.1 as a plugin, with a new GUI"
    url: https://www.kvraudio.com/news/octagon-audio-releases-plugdata-v0-6-1-as-a-plugin-with-a-new-gui-55708
    note: "Release news for the redesigned GUI."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/eT2RxdF9Nq
      note: "invite from plugdata.org, 7 Dec 2026"
    - type: GitHub
      status: official
      url: https://github.com/plugdata-team/plugdata
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=589614
      note: "KVR thread 'plugdata - pure data'"
  channels: []
  sentiment: "KVR users welcome Pd inside a DAW with a modern look; older posts report crashes and broken externals in early versions."
used_by: []
---

## Summary
Pure Data with a modern interface, as a standalone app, an iOS app and a VST3, AU, CLAP or LV2 plugin. It opens and saves normal Pd patches, bundles the ELSE and cyclone libraries (the latter for Max users), and can export patches as C/C++ for hardware like the Daisy or as plugins through the Heavy compiler.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Filed under Workstations › Modular & patching: "A visual programming environment for audio… a free, open-source patching environment based on Pure Data" (plugdata.org).
- Developer name: the site doesn't name a company; the GitHub org is plugdata-team and the App Store seller is Timothy Schoen. KVR's old news credits Octagon Audio.
- No official YouTube channel found. Used by: none found. Reddit, Equipboard not checked.
- Store patches are add-ons for this host: not listed.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: "a free, open-source patching environment based on Pure Data" (plugdata.org)
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
