---
schema_version: 13
name: "Cardinal"
slug: cardinal
developer: DISTRHO
developer_note: "Led by Filipe Coelho (falkTX); based on VCV Rack's open-source code"
category: workstations/modular-patching
platforms: [Windows, macOS, Linux, Web]
platforms_note: "Windows, macOS, Linux and FreeBSD, plus a browser version ('Try Live') · three plugin variants: main, Synth and FX"
formats: [VST3, AU, CLAP, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
difficulty: advanced
difficulty_reason: "Same patching model as VCV Rack: easy to load, but building patches needs modular-synthesis knowledge."
first_release: "2022-02"
first_release_confidence: high
last_update: "2026-02"
last_update_note: "Release 26.02, 28 Feb 2026 (GitHub releases); first tagged release 22.02, 14 Feb 2022"
added: 2026-12-07
differentiators:
  - text: "VCV Rack's engine as a conventional free plugin, including a browser version."
    vs: &peers [audulus, bespoke-synth, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plogue-bidule, plugdata, pure-data, symbolic-sound-kyma, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "1,382 modules built in and no external ones, so a project opens the same everywhere."
    vs: *peers
keywords:
  - k: modular
    why: "A full Eurorack-style rack, built from VCV Rack, running as a plugin."
  - k: hardware-like
    why: "Rack panels, patch cables and CV, including real CV ports in LV2 for other modular setups."
  - k: generative
    why: "Ships with the sequencers, random sources and clocks that generative patches need."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://cardinal.kx.studio/
licence: "GPL-3.0"
stores: []
links:
  - label: Developer
    url: https://cardinal.kx.studio/
  - label: "Included modules (1382 from 84 brands)"
    url: https://cardinal.kx.studio/modules
  - label: "Try it in the browser"
    url: https://cardinal.kx.studio/live
  - label: "Plugin variants"
    url: https://cardinal.kx.studio/variants
  - label: GitHub (source and downloads)
    url: https://github.com/DISTRHO/Cardinal
  - label: "VCV Rack (the project it is based on)"
    url: https://vcvrack.com/
images:
  - src: /images/tools/cardinal/ui-1.webp
    alt: "Cardinal rack with patched modules from several brands"
    source: "Image: DISTRHO / Cardinal"
    permission: "official site, https://cardinal.kx.studio/, downloaded 2026-12-07"
  - src: /images/tools/cardinal/ui-2.webp
    alt: "Cardinal sequencer and mixer modules"
    source: "Image: DISTRHO / Cardinal"
    permission: "official site, https://cardinal.kx.studio/, downloaded 2026-12-07"
demos:
  - title: "Cardinal: The Amazingly FREE Modular Synth Plugin"
    youtube_id: "GNTGF_r36lk"
    source: "Venus Theory (YouTube)"
    official: false
  - title: "Getting started with VCVRack/Cardinal: Basic UI features"
    youtube_id: "EfIWUOgHmhM"
    source: "Andrew Olney (YouTube)"
    official: false
  - title: "Cardinal Synth Tutorial - Modular Synth Tutorial"
    youtube_id: "p0QrMTMihng"
    source: "The Ground Noise (YouTube)"
    official: false
  - title: "Easy Modular Ambient Patch! (Cardinal Modular Synth)"
    youtube_id: "ubY40Foqh14"
    source: "The Ground Noise (YouTube)"
    official: false
  - title: "Install Cardinal (VCV Rack) NOW and Unlock a World of TONE"
    youtube_id: "-vZZudKz7xY"
    source: "Autodafe (YouTube)"
    official: false
  - title: "Cardinal Sound Design #3 - Sampling"
    youtube_id: "eNhhvUnDWhk"
    source: "Virtual Modular (YouTube)"
    official: false
  - title: "A DIY Virtual Modular Synth You Can Hold in Your Hand!"
    youtube_id: "iCS2q4gFtOk"
    source: "Autodafe (YouTube)"
    official: false
mentions:
  - outlet: "KVR Audio"
    title: "Cardinal by DISTRHO"
    url: https://www.kvraudio.com/product/cardinal-by-distrho
    note: "Product page: free open-source modular plugin with AU, CLAP, LV2, VST2 and VST3."
community:
  places:
    - type: "IRC (#cardinal on Libera.Chat)"
      status: official
      url: https://web.libera.chat/?nick=Guest?#cardinal
      note: "linked from cardinal.kx.studio"
    - type: GitHub
      status: official
      url: https://github.com/DISTRHO/Cardinal
      note: "development and issues"
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=576374
      note: "long-running KVR thread 'Cardinal (open source VCV)'"
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Forum users like having Rack as a free, self-contained plugin; the trade-off is that it can't load modules outside its built-in set."
used_by: []
---

## Summary
VCV Rack's open-source engine repackaged as a conventional free plugin: AU, CLAP, LV2, VST2 and VST3, a standalone app, and even a browser version. It doesn't load external modules; instead 1,382 open-source modules from 84 brands are built in, so a project opens the same on every machine.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Filed under Workstations › Modular & patching next to VCV Rack. The site calls it a "virtual modular synthesizer plugin", so Instruments › Synths › Modular synths is the alternative.
- Platforms: FreeBSD too (not a filter value). VST2 also offered (not a filter value).
- Only a KVR product page found as a mention; no reviews from the main outlets turned up (searched musicradar, SOS, musictech, gearnews, synthtopia, CDM, rekkerd, BPB).
- No official YouTube channel; the site's YouTube link points to Venus Theory's video.
- Used by: none found (searched SOS, MusicRadar, MusicTech, Attack, CDM).
- Reddit, Equipboard not checked.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: VCV Rack-based patching environment ("A fully free and self-contained modular synthesizer based on the popular VCV Rack", cardinal.kx.studio)
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
