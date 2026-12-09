---
schema_version: 13
name: "Bidule"
slug: plogue-bidule
developer: Plogue
developer_note: "Plogue Art et Technologie, Montreal (founded 2000 by David Viens and Sébastien Beaulieu); also makes the chipsynth line and sforzando"
category: workstations/modular-patching
platforms: [macOS, Windows]
platforms_note: "Windows 10 (x64) or later · macOS 10.15 or later, Intel or Apple Silicon (native) · one key covers all of an individual's own computers"
formats: [Standalone, VST3, AU]
price_usd: 95
price_model: paid
price_note: "$95 one-time on Plogue's store (7 Dec 2026), free trial · the plugin version needs the registered standalone"
difficulty: advanced
difficulty_reason: "Hosting and routing plugins is straightforward; building your own instruments from DSP and FFT blocks takes real patching skill."
first_release: "2002-04"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "v0.9793, 26 Oct 2026 (plogue.com downloads); first public beta v0.4500 for Windows, Apr 2002 (KVR); an alpha existed in 2001"
added: 2026-12-07
differentiators:
  - text: "Wires its own modules together with your VST, AU and CLAP plugins in one patch."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plugdata, pure-data, symbolic-sound-kyma, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Handles multichannel files up to 64 channels."
    vs: *peers
keywords:
  - k: modular
    why: "Connect 'bidules' (modules) and plugins with cables; one output can feed many inputs."
  - k: low-level
    why: "DSP and FFT building blocks for your own instruments and spectral effects."
  - k: experimental
    why: "Plogue pitches it at artists looking for a new environment to experiment in."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://www.plogue.com/products/bidule.html
stores:
  - label: "Plogue store (FastSpring)"
    url: https://plogue.onfastspring.com/bidule
links:
  - label: Developer
    url: https://www.plogue.com/products/bidule.html
  - label: Downloads
    url: https://www.plogue.com/downloads.html#bidule
  - label: "User manual"
    url: https://plogue.com/bidule/help/index.html
images:
  - src: /images/tools/plogue-bidule/ui-1.webp
    alt: "Bidule patch routing MIDI through an arpeggiator, a file looper and hosted plugins"
    source: "Image: Plogue"
    permission: "official site, https://www.plogue.com/products/bidule.html (bidule_screenshot_01.png), downloaded 2026-12-07"
  - src: /images/tools/plogue-bidule/ui-2.webp
    alt: "Bidule FFT patch with Bin Delay and Feedback curve editors"
    source: "Image: Plogue"
    permission: "official site, https://www.plogue.com/products/bidule.html (bidule_screenshot_02.png), downloaded 2026-12-07"
  - src: /images/tools/plogue-bidule/ui-3.webp
    alt: "Bidule with three audio file players feeding a multichannel panner and recorder"
    source: "Image: Plogue"
    permission: "official site, https://www.plogue.com/products/bidule.html (bidule_screenshot_04.png), downloaded 2026-12-07"
demos:
  - title: "Bidule: basic connections and key shortcuts"
    youtube_id: "uH3pF3esMj0"
    source: "Plogue (YouTube)"
    official: true
  - title: "Custom Modulation Tools using BIDULE"
    youtube_id: "9MG_eCY1RwE"
    source: "Vincent Fliniaux (YouTube)"
    official: false
  - title: "Sugar Bytes Turnado | Part 2: Control Using Plogue Bidule and M"
    youtube_id: "9y_UpLj3rKQ"
    source: "Music Marketing TV (YouTube)"
    official: false
  - title: "Using Bidule to automate gain/volume from a single CC"
    youtube_id: "RoeiZHARlAY"
    source: "nando.audio (YouTube)"
    official: false
  - title: "Using Novation LaunchKey to drive plugins through Plogue Bidule"
    youtube_id: "9H-mLYz9eLk"
    source: "Marco Valtas (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Plogue Bidule Modular Music App: Get Started, Meet the Creators"
    url: https://cdm.link/2009/03/plogue-bidule-modular-music-app-get-started-meet-the-creators
    date: "2009-03"
    note: "Interview with the developers: built to be easier to learn than Max or AudioMulch."
  - outlet: "MusicRadar"
    title: "Meet the Programmers: Plogue"
    url: https://www.musicradar.com/news/tech/meet-the-programmers-plogue-621146
    note: "Profile of the company."
  - outlet: "rekkerd.org"
    title: "Plogue Bidule, modular audio software updated with many improvements and fixes"
    url: https://rekkerd.org/plogue-bidule-modular-audio-software-updated-to-v0-9705/
    note: "Update news."
  - outlet: "KVR Audio"
    title: "Bidule by Plogue"
    url: https://www.kvraudio.com/product/bidule-by-plogue
    note: "Product page: modular environment that hosts VST, VST3, AU and CLAP plugins."
community:
  places:
    - type: Forum
      status: official
      url: https://www.plogue.com/plgfrms/
      note: "Plogue forums, linked in the site menu"
    - type: Discord
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@Plogue
  sentiment: "Long-time users value it as a flexible plugin host and router (also for running old plugins and odd routings); most coverage is older."
used_by: []
---

## Summary
A modular environment and plugin host from Plogue: wire its own modules ("bidules"), from step sequencers and loop players down to oscillators, envelopes and FFT spectral tools, together with your VST, AU and CLAP plugins in one patch. It runs standalone or as a plugin, handles multichannel files up to 64 channels, and saves reusable groups you can share.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Images: three of the four official screenshots on the product page, saved through a browser (the site refuses plain downloads) and converted to WebP. Screenshot 03 is only 298×169 px and was left out. All four show an older Windows interface; ask Plogue for current macOS/Windows screenshots or a press kit.
- Filed under Workstations › Modular & patching: the product page says "modular audio software"; Plogue's store calls it "A modular plug-in host". Alternative: Workstations › Plugin hosts.
- Formats: plugin downloads are "AU" and "VST/VSTi/VST3" (VST2 also); the plugin needs the registered standalone.
- Platforms note "one key covers all of an individual's computers" from the store's licence text ("One key… for any of your stations"); schools need one key per station.
- Changelog: plogue.com/bidule/help returns 403 to automated fetches; version and date taken from the downloads page.
- Used by: none found. Reddit, Equipboard (stub page) not checked further.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: "Bidule: The new standard in modular audio software" (plogue.com product page)
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
