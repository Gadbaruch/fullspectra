---
schema_version: 13
name: "Comprexxor"
slug: ik-multimedia-comprexxor
developer: IK Multimedia
developer_note: "Maker of AmpliTube, TONEX, T-RackS and the iRig interfaces"
category: effects/dynamics
platforms: [macOS, Windows]
platforms_note: "64-bit plug-in on Mac (Apple Silicon and Intel, macOS 10.15+) and Windows 10+ · also runs in the T-RackS 6 app · internet needed for authorisation"
formats: [VST3, AU, AAX]
price_usd: 99.99
price_eur: 99.99
price_model: paid
price_note: "€99.99 excl. VAT on IK's EU store (no sale price shown), 2026-12-09 · $99.99 at Plugin Boutique and KVR · launched in May 2021 at $129.99 / €129.99 regular, $99.99 intro · also in larger T-RackS bundles"
difficulty: intermediate
difficulty_reason: "A hardware-style panel with fixed thresholds per ratio; easy to get compression, but the GB, Dist and opto modes take some learning."
first_release: "2021-05"
first_release_confidence: high
last_update: "2021"
last_update_note: "Release year shown; later update dates not found. KVR lists version 6.3.2 (date not found)"
added: 2026-12-09
tags: [emulation]
differentiators:
  - text: "IK's model of the Empirical Labs Distressor, a 1990s VCA compressor; no other tool on this shelf models it."
    vs: &peers [arturia-bus-peak, arturia-bus-transient, arturia-comp-diode-609, arturia-comp-fet-76, arturia-comp-tube-sta, arturia-comp-vca-65, audio-damage-evil-otto, baby-audio-beat-slammer, baby-audio-i-heart-ny, baby-audio-ihny-2, baby-audio-parallel-aggressor, brainworx-bx-clipper, brainworx-bx-glue, brainworx-bx-limiter-true-peak, brainworx-bx-townhouse-buss-compressor, brainworx-bx-xl, elysia-alpha-compressor, fabfilter-pro-c, fabfilter-pro-ds, fabfilter-pro-g, fabfilter-pro-l, fabfilter-pro-mb, mastering-the-mix-limiter, minimal-audio-fuse-compressor, native-instruments-solid-bus-comp, native-instruments-solid-dynamics, native-instruments-supercharger-gt, native-instruments-supercharger, native-instruments-transient-master, native-instruments-vc-160, native-instruments-vc-2a, native-instruments-vc-76, pulsar-audio-1178, relab-176, shadow-hills-mastering-compressor, softube-vca-compressor, soundtoys-devil-loc-deluxe, spl-iron, spl-transient-designer-plus, u-he-presswerk, unfiltered-audio-g8, unfiltered-audio-zip, vertigo-vsc-2, waves-abbey-road-rs124, waves-api-2500, waves-bass-rider, waves-bss-dpr-402, waves-c1-compressor, waves-c4-multiband-compressor, waves-c6-multiband-compressor, waves-cla-2a, waves-cla-3a, waves-cla-76, waves-dbx-160, waves-deesser, waves-emo-d5-dynamics, waves-h-comp-hybrid-compressor, waves-idx-intelligent-dynamics, waves-kramer-pie-compressor, waves-l1-ultramaximizer, waves-l2-ultramaximizer, waves-l3-16-multimaximizer, waves-l3-multimaximizer, waves-l4-ultramaximizer, waves-linear-phase-multiband-compressor, waves-magma-stressbox, waves-manny-marroquin-tone-shaper, waves-manny-marroquin-triple-d, waves-maxxvolume, waves-mv2, waves-oneknob-louder, waves-oneknob-pressure, waves-oneknob-pumper, waves-playlist-rider, waves-pse, waves-puigchild-compressor, waves-renaissance-axx, waves-renaissance-compressor, waves-renaissance-deesser, waves-renaissance-vox, waves-sibilance, waves-smack-attack, waves-spherix-immersive-compressor-limiter, waves-ssl-g-master-buss-compressor, waves-trans-x, waves-v-comp, waves-vocal-rider, xfer-ott, zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2, techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000]
  - text: "Eight ratio curves from 1:1 (colour with no compression) to MAX (brickwall), each with its own fixed threshold, so you drive the input instead of setting a threshold."
    vs: *peers
  - text: "An Optical mode, a GB mode for heavy distortion-style squashing, and Dist 2 / Dist 3 switches that add 2nd (tube-like) or 3rd (tape-like) harmonics with a tone control."
    vs: *peers
  - text: "Sidechain high-pass and band-pass filters, mid/side or left/right modes and a dry/wet knob on one hardware-style panel."
    vs: *peers
keywords:
  - k: gritty
    why: "Dist modes and GB mode add distortion on purpose."
  - k: warm
    why: "The 1:1 setting and 2nd-order harmonics add colour without compressing."
  - k: aggressive
    why: "IK's demos include room squash and GB-mode drums."
  - k: hardware-like
    why: "A one-panel model of a rack compressor, LEDs and toggles included."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.ikmultimedia.com/products/trcomprexxor/
links:
  - label: Developer
    url: https://www.ikmultimedia.com/products/trcomprexxor/
  - label: Plugin Boutique
    url: https://www.pluginboutique.com/products/13223-Comprexxor
  - label: KVR Audio
    url: https://www.kvraudio.com/product/t-racks-comprexxor-by-ik-multimedia
images:
  - src: /images/tools/ik-multimedia-comprexxor/product-1.webp
    alt: "Comprexxor interface: gain-reduction LEDs, eight ratio buttons, sidechain HP and frequency knobs, input, attack, release and output knobs, Optical and GB mode, Dist 2/3 colour section with tone, dry/wet and M/S link controls"
    source: "Image: IK Multimedia"
    permission: "official site, https://www.ikmultimedia.com/products/trcomprexxor/, downloaded 2026-12-09 (product gallery: tr6_module_comprexxor.jpg)"
  - src: /images/tools/ik-multimedia-comprexxor/product-2.webp
    alt: "Comprexxor running as a T-RackS 6 plug-in over a Pro Tools session on a laptop screen"
    source: "Image: IK Multimedia"
    permission: "official site, https://www.ikmultimedia.com/products/trcomprexxor/, downloaded 2026-12-09 (product gallery: mac_tr6_pt2020_module_comprexxor.png)"
demos:
  - title: "T-RackS Comprexxor - The Swiss Army knife of compressors"
    youtube_id: "FNlwZDrUA_I"
    source: "ikmultimedia (YouTube)"
    official: true
  - title: "T-RackS Comprexxor - The BIG One! (review/tutorial)"
    youtube_id: "oxQwPI8cil8"
    source: "dancetech (YouTube)"
    official: false
  - title: "IK Multimedia - Comprexxor Review"
    youtube_id: "UkCYUxbna0A"
    source: "Home Studio Simplified (YouTube)"
    official: false
  - title: "Free Plugin! - T-Racks Comprexxor - Distressor Emulation"
    youtube_id: "F8mV04ThI-0"
    source: "John Marshall - Artist & Musician (YouTube)"
    official: false
  - title: "IK Multimedia / T-RackS Comprexxor の特徴と使い方を解説！"
    youtube_id: "oC6vuQBxaS4"
    source: "DAW LESSON (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "IK Multimedia releases the T-RackS Comprexxor plugin, so does it distress or impress?"
    url: https://musicradar.com/news/ik-multimedia-releases-the-t-racks-comprexxor-plugin-so-does-it-distress-or-impress
    date: "2021-05"
    note: "Launch news: a take on the Distressor with eight ratio curves, opto mode, tube- and tape-like colour and sidechain filters, for mixing and mastering."
  - outlet: "Gearnews"
    title: "T-RackS Comprexxor: IK Multimedia models the Empirical Labs Distressor"
    url: https://www.gearnews.com/t-racks-comprexxor-ik-multimedia-models-the-empirical-labs-distressor/
    date: "2021-05"
    note: "Launch news: each ratio has its own threshold, from no compression to brickwall limiting; recreates the 2nd and 3rd order distortion."
  - outlet: "KVR Audio"
    title: "IK Multimedia releases T-RackS Comprexxor"
    url: https://www.kvraudio.com/news/ik-multimedia-releases-t-racks-comprexxor-51767
    date: "2021-05"
    note: "Release announcement with formats, launch pricing and the GB mode for distortion-style use."
  - outlet: "Bedroom Producers Blog"
    title: "T-RackS Comprexxor Plugin (€129.99 Value) Is FREE For A Limited Time"
    url: https://bedroomproducersblog.com/2022/07/31/comprexxor-free/
    date: "2022-07"
    note: "News of a 2022 giveaway (long ended); notes the Distressor-style fixed threshold and input gain."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://gearspace.com/board/new-product-alert-2-older-threads/1351879-ik-multimedia-releases-t-racks-comprexxor-10.html
      note: "Gearspace launch thread, many pages of user discussion"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@ikmultimedia
  sentiment: "Gearspace users praise the range from mild compression to heavy distortion; others find the interface toy-like, the GB-mode distortion not to their taste and CPU use high in some setups."
used_by: []
used_by_note: "No sourced use found. Equipboard's page lists no artists."
---

## Summary
IK Multimedia's model of the Empirical Labs Distressor, released in 2021 as part of the T-RackS range. Like the hardware, each of its eight ratio curves has a fixed threshold, so you push the input until it compresses; an Optical mode, a GB mode for crushed, distorted dynamics and switchable 2nd or 3rd order harmonics add colour, and the sidechain has high-pass and band-pass filters. For mixing engineers and producers who want one compressor that goes from gentle levelling to obvious squash and grit, in any DAW or inside T-RackS.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- USD list price: IK's EU page shows €99.99 excl. VAT with no strikethrough (2026-12-09, during IK's Black Friday / Christmas promos); $99.99 from Plugin Boutique and KVR (KVR still calls it the intro price). Launch regular price was $129.99 / €129.99: re-check IK's US store.
- IK's page lists AU, VST3 and AAX; Plugin Boutique and KVR also list VST2. VST2 left out, following IK.
- Last update date not found (KVR: version 6.3.2).
- Reddit couldn't be searched (blocked to the research tools); sentiment comes from Gearspace threads.
- Famous use: searched Sound On Sound (only a 2022 giveaway news item), MusicTech, Mix, Tape Op, Equipboard (no artists); YouTube session-breakdown series not searched in depth. Nothing sourced.
- "GB mode" name not explained on IK's page; described here from KVR's launch text (distortion-style use).

## History
- 2026-12-09 created and published by agent loop (listings run); filed under Dynamics: IK calls it a compressor and Plugin Boutique files it under Effects > Compressor; other compressor emulations (VC 160, CLA-76, Comp VCA-65) are on this shelf.
- 2026-12-09 differentiators checked against all 88 approved shelf peers; no other Distressor model on the shelf (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000); still hold, `vs` updated (Claude).
