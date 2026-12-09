---
schema_version: 13
name: "miRack"
slug: mirack
developer: mifki
developer_note: "mifki Pty Ltd (Vitaly Pronkin); started as a fork of VCV Rack 0.6"
category: workstations/modular-patching
platforms: [iOS, macOS]
platforms_note: "iPad and iPhone (iOS 15 or later) and Mac, one App Store purchase · Audiobus and IAA on iOS · Expert Sleepers ES-8/ES-9 support"
formats: [Standalone, AUv3, AU, VST3]
price_usd: 14.99
price_model: paid
price_note: "$14.99 on the US App Store (7 Dec 2026) · optional in-app modules (e.g. AUv3 hosting) · the Mac VST3 plugin is a free download that needs the App Store app"
difficulty: advanced
difficulty_reason: "Starter patches and tutorials help, but it is a full Eurorack-style modular."
first_release: "2019-09"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v4.56, 4 Dec 2026 (App Store); Mac version added May 2020"
added: 2026-12-07
differentiators:
  - text: "A Eurorack-style rack tuned to run big patches on iPad and iPhone."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, native-instruments-reaktor, patchworld, plogue-bidule, plugdata, pure-data, symbolic-sound-kyma, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Runs as an AUv3, with 700+ modules included."
    vs: *peers
keywords:
  - k: modular
    why: "A Eurorack-style rack with 700+ included modules."
  - k: hardware-like
    why: "Modules look, feel and work like Eurorack hardware; some are direct ports."
  - k: hands-on
    why: "Touch patching on iPad and iPhone, with MIDI and multichannel audio I/O."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://mirack.app/
stores:
  - label: App Store
    url: https://apps.apple.com/us/app/mirack/id1468259834
links:
  - label: Developer
    url: https://mirack.app/
  - label: "Included modules"
    url: https://mirack.app/modules/
  - label: "VST3 plugin (Mac)"
    url: https://mirack.app/vst/
  - label: "Learn (tutorials)"
    url: https://mirack.app/learn/
images:
  - src: /images/tools/mirack/ui-1.webp
    alt: "miRack rack with patched Eurorack-style modules"
    source: "Image: mifki"
    permission: "official site, https://mirack.app/, downloaded 2026-12-07"
  - src: /images/tools/mirack/ui-2.webp
    alt: "miRack running on a Mac, iPad and iPhone"
    source: "Image: mifki"
    permission: "official site, https://mirack.app/, downloaded 2026-12-07 (device mock-up showing the app)"
demos:
  - title: "Getting Started in miRack for iPad"
    youtube_id: "CvNuSQ-p6_M"
    source: "Field Tone Audio (YouTube)"
    official: false
  - title: "miRack - iOS port of VCV Rack | Techno patch Demo & Review"
    youtube_id: "ETqj2nN-494"
    source: "VCV Rack Ideas (YouTube)"
    official: false
  - title: "MiRack Midi setup, synth basics tutorial"
    youtube_id: "L9v0_qMXvHs"
    source: "Monodux (YouTube)"
    official: false
  - title: "Mutable Instruments Clouds for the iPad (miRack app)"
    youtube_id: "ido4_iQKU1M"
    source: "maasijam (YouTube)"
    official: false
  - title: "mifki miRack AUv3Host - Tutorial: It is now Polyphonic!"
    youtube_id: "Rr_ru8Uf7Cw"
    source: "SoundForMore (YouTube)"
    official: false
  - title: "30 miRACK Patch Demos - Sound Design & Practice Pack"
    youtube_id: "W4VOYQLmEF8"
    source: "SATURATA MODULAR (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "miRack, 'VCV Rack For iPad', Now Available"
    url: https://www.synthtopia.com/content/2019/09/20/mirack-vcv-rack-for-ipad-now-available/
    date: "2019-09"
    note: "Launch news: a VCV Rack fork for the iPad."
  - outlet: "gearnews"
    title: "Get some Eurorack modular action on your iPad with miRack"
    url: https://www.gearnews.com/get-some-eurorack-modular-action-on-your-ipad-with-mirack/
    note: "Surprisingly good performance and a zoomable touch interface."
  - outlet: "Synthtopia"
    title: "miRack Now Available For Mac As A Free Download"
    url: https://www.synthtopia.com/content/2020/05/28/mirack-now-available-for-mac-as-a-free-download/
    date: "2020-05"
    note: "Mac version arrives."
community:
  places:
    - type: Forum
      status: official
      url: https://discuss.mirack.app
      note: "'Discuss' in the mirack.app menu"
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Users like the performance and the Mutable Instruments ports; some find patching hardware-style panels on a touchscreen fiddly. Early on, some VCV module authors objected to their code being used; Fundamentals modules were removed."
used_by: []
---

## Summary
A Eurorack-style modular for iPad, iPhone and Mac, grown from VCV Rack's code, with more than 700 modules from many developers included. It runs standalone or as an AUv3 (AU and VST3 on the Mac), connects to hardware over MIDI and multichannel audio, and is tuned to run big patches on mobile.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Filed under Workstations › Modular & patching, like VCV Rack. The developer's line is "Eurorack-style modular synthesizer, fx, and playground"; alternative: Instruments › Synths › Modular synths.
- 2020 news says the Mac version was a free download; the App Store now lists one $14.99 app with the same ID. Check whether the Mac version is still free.
- Formats: Mac AU and VST3 from mirack.app; AUv3 on iOS.
- Licensing history (2019): reported in KVR threads and gearnews; worth a reviewer look, but VCV's Andrew Belt was quoted as calling it resolved.
- No official YouTube channel found. Used by: none found. Reddit, Equipboard not checked.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: "Eurorack-style modular synthesizer, fx, and playground for iOS and macOS" (mirack.app), a VCV Rack fork
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
