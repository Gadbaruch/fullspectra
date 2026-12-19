---
schema_version: 14
name: "zam-plugins"
slug: zam-plugins
developer: "ZamAudio"
category: effects/multi-fx
platforms: [macOS, Windows, Linux]
platforms_note: "Linux builds for x86, ARM and RISC-V · Mac: universal and Intel builds · installed by copying files, except on Mac · also VST2 and LADSPA, and standalone through JACK"
formats: [VST3, CLAP, LV2, AU, Standalone]
price_usd: 0
price_model: "open-source"
price_note: "Free download; open source (GPL-2.0)"
licence: "GPL-2.0"
difficulty: "intermediate"
difficulty_reason: "Each plug-in is one panel of labelled knobs, but you need to know which processor a track calls for."
first_release: "2013-10"
first_release_confidence: "medium"
last_update: "2026-04"
last_update_note: "Version 4.5, 4 Apr 2026 (GitHub); small code changes continued to October"
added: 2026-12-17
keywords:
- k: hardware-like
  why: "Grey panels with coloured knobs and LED-style meters."
- k: hands-on
  why: "Every control of a plug-in sits on one panel."
- k: warm
  why: "ZamTube models a valve stage and ZamAutoSat adds gentle saturation."
differentiators:
- text: "19 separate plug-ins, mostly mixing tools: compressors, gates, equalisers and a limiter, plus delays, a reverb and a valve distortion."
- text: "ZaMultiCompX2 compresses three bands in stereo, with a threshold for each and the curves drawn as it works."
- text: "ZamHeadX2 places a sound around the listener’s head for headphones, and ZamPhono has filters for restoring or cutting vinyl."
- text: "Linux builds cover ARM and RISC-V boards as well as ordinary PCs."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://zamaudio.com/976/
stores: []
links:
- label: "Developer"
  url: https://zamaudio.com/976/
- label: "Downloads"
  url: https://github.com/zamaudio/zam-plugins/releases
- label: "GitHub"
  url: https://github.com/zamaudio/zam-plugins
images:
- src: /images/tools/zam-plugins/zamulticompx2.webp
  alt: "ZaMultiCompX2: meters for three bands, rows of coloured knobs and a curve display"
  source: "Image: ZamAudio"
  permission: "official product page, https://zamaudio.com/976/ (wp-content/uploads/2016/06/zamulticompx2.png), downloaded 2026-12-17"
- src: /images/tools/zam-plugins/zamdynamiceq.webp
  alt: "ZamDynamicEQ: detection, target and compressor knobs above a frequency display"
  source: "Image: ZamAudio"
  permission: "official product page, https://zamaudio.com/976/ (wp-content/uploads/2016/11/zamdynamiceq.png), downloaded 2026-12-17"
- src: /images/tools/zam-plugins/zamaximx2.webp
  alt: "ZaMaximX2: a limiter with a few knobs and level meters"
  source: "Image: ZamAudio"
  permission: "official product page, https://zamaudio.com/976/ (wp-content/uploads/2016/11/zamaximx2.png), downloaded 2026-12-17"
demos:
- title: "Dicas Produção Linux #16: Conheça o Eq Dinâmico Zam-Audio (Portuguese)"
  youtube_id: "eyDf9a8Kkes"
  source: "Ivan Melillo (YouTube)"
  official: false
mentions:
- outlet: "Libre Music Production"
  title: "LMP Asks #5: An interview with Damien Zammit"
  url: https://linuxaudio.github.io/libremusicproduction/html/node/298.html
  date: "2015-02"
  note: "The developer on free software, his recording setup and how he writes plug-ins."
- outlet: "Zynthian"
  title: "ZAM Plugins"
  url: https://zynthian.org/engines/_engine-list/engine-zam
  note: "The open-source hardware instrument Zynthian includes the collection and describes each plug-in."
community:
  places:
  - type: "GitHub Issues"
    status: official
    url: https://github.com/zamaudio/zam-plugins/issues
used_by: []
peers_checked: 2026-12-19
---

## Summary
zam-plugins is a free collection of 19 effects for mixing and mastering, written by Damien Zammit. Each one does a single job, such as compressing, limiting, gating or equalising, and loads as its own plug-in in your DAW. It’s for people who want a set of basic studio processors that works the same on Linux, Mac and Windows.
