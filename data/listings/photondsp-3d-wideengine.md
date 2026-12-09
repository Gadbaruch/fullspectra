---
schema_version: 13
name: "3D WideEngine"
slug: photondsp-3d-wideengine
developer: PhotonDSP
developer_note: "Kyiv-based maker of Windows audio plug-ins (3D GammaDelay, 3D WideEngine, free TapeEngine)"
category: effects/stereo-imaging
platforms: [Windows]
platforms_note: "Windows 10 or 11, 64-bit only, x86-64 CPU (Intel Core i5-3470S or better), 8 GB RAM · 3D view needs OpenGL 3.3 Core or later; the 2D view works without it · min. 1920 × 1080 display · no macOS, AU or AAX build"
formats: [VST3]
price_usd: 49
price_model: paid
price_note: "List price on photondsp.com (9 Dec 2026), perpetual licence, local tax may apply · 14-day free trial, no credit card · KVR Marketplace lists it at $50, with up to three active installations"
difficulty: intermediate
difficulty_reason: "Width, pan, Haas and detune per band are familiar mixing controls; the Advanced Spatial section and Mid/Side routing take some learning."
first_release: "2026-09"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "3D version (v1.5.1) released 4 Dec 2026; WideEngine first launched as a 2D plug-in in Sept 2026"
added: 2026-12-09
differentiators:
  - text: "Its interface is a 3D model of a hardware unit you can rotate and zoom inside the DAW while it plays, with a flat 2D view as an option."
    vs: &peers [auburn-sounds-panagement-2, cableguys-panshaper, brainworx-bx-stereomaker, klevgrand-haaze-2, sonnox-voxdoubler, soundtoys-microshift, waves-b360-ambisonics-encoder, waves-abbey-road-studio-3, waves-abbey-road-reel-adt, waves-center, waves-cla-nx, waves-brauer-motion, waves-doubler, waves-nx-germano-studios-new-york, waves-nx-virtual-mix-room, waves-nx-ocean-way-nashville, waves-s1-stereo-imager, waves-ps22-stereo-maker, waves-um225-um226, xfer-dimension-expander, polyverse-wider, lewitt-space-replicator, fiedler-audio-dolby-atmos-composer]
  - text: "Five bands, each with its own pan, Haas delay and detune, and a switch to process the whole band or only its Side signal."
    vs: *peers
  - text: "An Advanced Spatial section mixes asymmetric harmonics, comb filtering, micro reflections and phase decorrelation from four simple controls."
    vs: *peers
  - text: "The only Windows-only tool on this shelf: a 64-bit VST3 with no macOS, AU or AAX build."
    vs: *peers
keywords:
  - k: spacey
    why: "Built to push sounds wide, from mono to a full stereo spread."
  - k: visual
    why: "The rotatable 3D device and the Mid/Side spectrogram are central to the interface."
  - k: hardware-like
    why: "Played as a virtual hardware unit on a desk, in 3D."
  - k: detailed
    why: "Width shaped band by band, with soloing, scope and correlation meter."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://photondsp.com/3d-wideengine
stores:
  - label: KVR Marketplace
    url: https://www.kvraudio.com/product/3d-wideengine-by-photondsp
links:
  - label: Developer
    url: https://photondsp.com/3d-wideengine
  - label: Manual (v1.5.1, PDF)
    url: https://photondsp.com/documents/3d-wideengine/1.5.1/en-3d-wideengine-manual-v1.5.1.pdf
  - label: FAQ
    url: https://photondsp.com/faq
  - label: Downloads & manuals
    url: https://photondsp.com/downloads
images:
  - src: /images/tools/photondsp-3d-wideengine/front.webp
    alt: "3D WideEngine: the front panel with five band columns, spectrogram, stereo scope and Advanced Spatial section"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-wideengine, downloaded 2026-12-09"
  - src: /images/tools/photondsp-3d-wideengine/spectrum.webp
    alt: "3D WideEngine viewed at an angle, close on the Mid/Side spectrogram and band controls"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-wideengine, downloaded 2026-12-09"
  - src: /images/tools/photondsp-3d-wideengine/side.webp
    alt: "3D WideEngine rotated to show the side of the virtual unit"
    source: "Image: PhotonDSP"
    permission: "official product page, https://photondsp.com/3d-wideengine, downloaded 2026-12-09"
demos:
  - title: "How Did Mono Get This Wide? | 3D WideEngine"
    youtube_id: "-DC8HGgjUs8"
    source: "PhotonDSP Audio Plugins (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "PhotonDSP Intros 3D GammaDelay & WideEngine Interactive 3D Audio Plugins"
    url: https://www.synthtopia.com/content/2026/12/08/photondsp-intros-3d-gammadelay-wideengine-interactive-3d-audio-plugins/
    date: "2026-12"
    note: "Launch news for the 3D versions: five bands, Mid/Side processing and the 3D interface."
  - outlet: "KVR Audio"
    title: "PhotonDSP releases 3D GammaDelay and 3D WideEngine"
    url: https://www.kvraudio.com/news/photondsp-releases-3d-gammadelay-and-3d-wideengine-70376
    date: "2026-12"
    note: "Release news for the 3D update, with price and trial."
  - outlet: "rekkerd.org"
    title: "PhotonDSP releases GammaDelay and WideEngine for Windows"
    url: https://rekkerd.org/photondsp-releases-gammadelay-and-wideengine-for-windows/
    date: "2026-09"
    note: "News on the original 2D release as a five-band widener."
  - outlet: "KVR Audio"
    title: "PhotonDSP Releases GammaDelay and WideEngine (VST3 Windows)"
    url: https://www.kvraudio.com/news/photondsp-releases-gammadelay-and-wideengine-vst3-windows-68593
    date: "2026-09"
    note: "First release announcement of WideEngine."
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
A five-band stereo imager for Windows whose controls sit on a 3D model of a hardware unit: rotate it, zoom in and turn knobs while the track plays, or switch to a flat 2D view. Each band gets its own pan, Haas delay and detune, aimed at the whole band or just its Side signal, and an Advanced Spatial section adds width with harmonics, comb filtering, short reflections and decorrelation. Meant for mixing engineers and producers on Windows who want to widen or fix stereo images by frequency, including turning mono sources into stereo.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Price: photondsp.com shows $49 (9 Dec 2026); KVR Marketplace lists $50 (with a 60%-off launch sale to 11 Dec 2026). The developer's price is used. No euro price published. The 2D WideEngine launched at $125 (rekkerd, Sept 2026) and was listed at $150 on KVR.
- Activations: KVR says up to three active installations; photondsp.com doesn't state a number.
- First release: WideEngine launched as a 2D plug-in in Sept 2026 (KVR news 68593, rekkerd 28 Sept 2026); the 3D version followed on 4 Dec 2026. Treated as the same product line; confirm if PhotonDSP sees them as separate products.
- Demos: only one official video found; no independent demos or reviews yet.
- Used-by search: nothing found (new product; no SOS/MusicTech/MusicRadar/Mix/Tape Op/Attack/Equipboard hits). Reddit couldn't be searched; Instagram and TikTok: nothing found.
- No social accounts beyond YouTube are linked from photondsp.com.

## History
- 2026-12-09 created and published by Claude from the discovery queue; filed under Stereo imaging: developer page title "Five-Band Stereo Imager VST3 for Windows" and description of shaping stereo width by frequency.
- 2026-12-09 differentiators re-checked against new shelf peers (polyverse-wider); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (lewitt-space-replicator, fiedler-audio-dolby-atmos-composer); still hold, `vs` updated (Claude).
