---
schema_version: 13
name: "3D GammaDelay"
slug: photondsp-3d-gammadelay
developer: PhotonDSP
developer_note: "Kyiv-based maker of Windows audio plug-ins (3D GammaDelay, 3D WideEngine, free TapeEngine)"
category: effects/delay
platforms: [Windows]
platforms_note: "Windows 10 or 11, 64-bit only, x86-64 (no Windows on ARM) · OpenGL 3.3 graphics driver needed for both views · min. 1920 × 1080 display · macOS, AU and AAX not available yet (developer says support is planned)"
formats: [VST3]
price_usd: 49
price_model: paid
price_note: "List price on photondsp.com (9 Dec 2026), perpetual licence for up to three activations, local tax may apply · 14-day free trial, no credit card · KVR Marketplace lists it at $50"
difficulty: intermediate
difficulty_reason: "A delay with familiar time, feedback and mode controls; the tape model, unmasking and width sections take some learning."
first_release: "2026-09"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "3D version (v1.5.x) released 4 Dec 2026; GammaDelay first launched as a 2D plug-in in Sept 2026"
added: 2026-12-09
differentiators:
  - text: "Its interface is a 3D model of a tape machine you can rotate and zoom inside the DAW while it plays, with a flat 2D view as an option."
    vs: &peers [arturia-delay-brigade, arturia-delay-tape-201, arturia-delay-eternity, audio-damage-other-desert-cities, baby-audio-comeback-kid, brainworx-bx-pulsar, brainworx-bx-delay-2500, d16-sigmund-2, fabfilter-timeless, minimal-audio-cluster-delay, native-instruments-psyche-delay, native-instruments-replika-xt, native-instruments-replika, psp-audioware-psp-285, roland-re-201-space-echo, rob-papen-delsane, soundtoys-echoboy, sinevibes-skew-v2, sonic-charge-permut8, soundtoys-primaltap, u-he-colour-copy, u-he-mfm2, unfiltered-audio-sandman-pro, valhalla-delay, valhalla-freq-echo, valhalla-ubermod, waves-h-delay-hybrid-delay, waves-manny-marroquin-delay, waves-rogue-bbd, waves-supertap, d16-repeater, uvi-relayer, aas-objeq-delay-2, izotope-cascadia, klevgrand-parrot, cocoa-delay]
  - text: "Spectral unmasking: 32 detectors per channel cut only the frequencies in the repeats that clash with the dry signal, instead of ducking the whole echo."
    vs: *peers
  - text: "A 20-process tape model whose Tape Character multiplier (1x to 5x) scales the tape artefacts together."
    vs: *peers
  - text: "Windows-only, as a 64-bit VST3; there is no macOS, AU or AAX build yet."
    vs: *peers
keywords:
  - k: hardware-like
    why: "Played as a virtual tape machine on a desk, in 3D."
  - k: vintage
    why: "Built around a tape-delay model with wow, flutter, drift and dropouts."
  - k: visual
    why: "The rotatable 3D device is the main draw of the interface."
  - k: spacey
    why: "Ping-pong, Haas and detune width, diffusion and wash for wide, smeared repeats."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://photondsp.com/3d-gammadelay
stores:
  - label: KVR Marketplace
    url: https://www.kvraudio.com/product/3d-gammadelay-by-photondsp
links:
  - label: Developer
    url: https://photondsp.com/3d-gammadelay
  - label: FAQ
    url: https://photondsp.com/faq
  - label: Downloads & manuals
    url: https://photondsp.com/downloads
images:
  - src: /images/tools/photondsp-3d-gammadelay/front.webp
    alt: "3D GammaDelay: the 3D tape machine with its front control panel"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-gammadelay, downloaded 2026-12-09"
  - src: /images/tools/photondsp-3d-gammadelay/overhead.webp
    alt: "3D GammaDelay seen from above, with the tape path and reel"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-gammadelay, downloaded 2026-12-09"
  - src: /images/tools/photondsp-3d-gammadelay/modes.webp
    alt: "3D GammaDelay zoomed in on the delay mode buttons and tape heads"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-gammadelay, downloaded 2026-12-09"
demos:
  - title: "How Do 20 Tape Processes Sound? | 3D GammaDelay"
    youtube_id: "-1FH7jWDtJQ"
    source: "PhotonDSP Audio Plugins (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "PhotonDSP Intros 3D GammaDelay & WideEngine Interactive 3D Audio Plugins"
    url: https://www.synthtopia.com/content/2026/12/08/photondsp-intros-3d-gammadelay-wideengine-interactive-3d-audio-plugins/
    date: "2026-12"
    note: "Launch news for the 3D versions: tape model, unmasking, delay modes and effects."
  - outlet: "KVR Audio"
    title: "PhotonDSP releases 3D GammaDelay and 3D WideEngine"
    url: https://www.kvraudio.com/news/photondsp-releases-3d-gammadelay-and-3d-wideengine-70376
    date: "2026-12"
    note: "Release news for the 3D interface update, with price and trial."
  - outlet: "rekkerd.org"
    title: "PhotonDSP releases GammaDelay and WideEngine for Windows"
    url: https://rekkerd.org/photondsp-releases-gammadelay-and-wideengine-for-windows/
    date: "2026-09"
    note: "News on the original 2D release and its feature set."
  - outlet: "KVR Audio"
    title: "PhotonDSP Releases GammaDelay and WideEngine (VST3 Windows)"
    url: https://www.kvraudio.com/news/photondsp-releases-gammadelay-and-wideengine-vst3-windows-68593
    date: "2026-09"
    note: "First release announcement of GammaDelay."
community:
  places:
    - type: Support
      status: official
      url: https://photondsp.com/support
      note: "PhotonDSP support form"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@PhotonDSP
used_by: []
---

## Summary
A tape delay for Windows whose controls sit on a 3D model of a tape machine: rotate it, zoom in on the panel and turn knobs while the track plays, or switch to a flat 2D view. Under the hood are a 20-process tape model, Classic, Dual and Ping Pong modes with a Flow option, effects on the repeats (diffusion, wash, drive, modulation, colour, squeeze, pitch shift) and spectral unmasking that clears space for the dry signal. For producers on Windows who want a characterful tape echo that stays out of the way of vocals and leads.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Price: photondsp.com shows $49 (9 Dec 2026), KVR Marketplace lists $50 (with a 60%-off launch sale to 11 Dec 2026). The developer's price is used. No euro price published.
- First release: GammaDelay launched as a 2D plug-in in Sept 2026 (KVR news, 16 Sept 2026; launch price $65); the 3D version followed on 4 Dec 2026. Treated as the same product line; confirm if PhotonDSP sees them as separate products.
- Demos: only one official GammaDelay video found (PhotonDSP's channel also has WideEngine and TapeEngine videos); no independent demos or reviews yet.
- Used-by search: nothing found (new product, no SOS/MusicTech/MusicRadar/Equipboard hits). Reddit, Instagram and TikTok: nothing found in search results.
- No social accounts beyond YouTube are linked from photondsp.com.

## History
- 2026-12-09 created and published by agent loop (listings task; queue from scout), filed under Delay: developer page title "Tape Delay VST3 for Windows" and description "a feature-rich tape delay with spectral unmasking and stereo width control".
- 2026-12-09 differentiators re-checked against new shelf peers (d16-repeater, uvi-relayer, aas-objeq-delay-2, izotope-cascadia); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (klevgrand-parrot); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (cocoa-delay); still hold, `vs` updated (Claude).
