---
schema_version: 14
name: "VISTA"
slug: acustica-audio-vista
developer: "Acustica Audio"
category: utilities/metering-analysis
platforms: [macOS, Windows]
platforms_note: "Windows x64 · macOS 13.4 or later on Apple Silicon only (no Intel Macs) · standalone app that loads VST3 plugins to measure them · no account needed to download"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free download for Mac and PC from the Acustica Audio product page (checked 19 Dec 2026); no account needed (Bedroom Producers Blog, 4 Dec 2026)"
difficulty: advanced
difficulty_reason: "Easy mode gives quick measurements, but its main use (Expert mode, sweeps, Hammerstein and IMD analysis) needs measurement know-how."
first_release: "2026-12"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 0.2.9; Windows and macOS builds updated again 15 Dec 2026, bringing full Core Audio measurement to macOS (after native Core Audio on 10 Dec) (Acustica's KVR announcement thread, checked 19 Dec 2026)"
added: 2026-12-14
peers_checked: 2026-12-22
keywords:
  - k: detailed
    why: "68 analysis results across 11 measurement families."
  - k: visual
    why: "Graphs for frequency, harmonics, dynamics, reverb decay and time-frequency views."
  - k: educational
    why: "Built to show how plugins and hardware shape sound."
differentiators:
  - text: "Free, while most tools in this category are paid."
  - text: "Measures processors rather than your mix: loads up to six VST3 plugins per chain, or sends test signals out to hardware through an audio interface."
  - text: "Runs automated sweeps across frequency, input level or plugin parameter settings, and exports results as PNG, JSON or CSV."
  - text: "Includes a command-line interface for scripted measurement runs."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://www.acustica-audio.com/shop/products/VISTA
stores: []
links:
  - label: "Developer (free download)"
    url: https://www.acustica-audio.com/shop/products/VISTA
  - label: "Manuals (Acustica's Box folder)"
    url: https://app.box.com/s/sbd9z55wleirz7o9o5bxl0545kq1y7ij
images:
  - src: /images/tools/acustica-audio-vista/frequency-response.webp
    alt: "VISTA in Expert mode showing frequency response curves of a plugin chain"
    source: "Image: Acustica Audio"
    permission: "official site, product page https://www.acustica-audio.com/shop/products/VISTA, downloaded 2026-12-14"
  - src: /images/tools/acustica-audio-vista/attack-release.webp
    alt: "VISTA attack and release view measuring a compressor's gain reduction over time"
    source: "Image: Acustica Audio"
    permission: "official site, product page https://www.acustica-audio.com/shop/products/VISTA, downloaded 2026-12-14"
demos:
  - title: "FREE | Acustica Audio VISTA and TDR OD EXAMER - See Beyond What You Hear"
    youtube_id: "ulocECTNcXI"
    source: "Zany Pro (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Acustica Audio releases VISTA, a FREE plugin and hardware analyzer"
    url: https://bedroomproducersblog.com/2026/12/04/acustica-audio-vista-analyzer/
    date: "2026-12"
    note: "Release news: Easy and Expert modes, reverb analysis, automated sweeps and data export; compared with OD Examer and Plugindoctor."
  - outlet: "Synthtopia"
    title: "Acustica Audio Releases VISTA, A Free Audio Measurement Laboratory"
    url: https://www.synthtopia.com/content/2026/12/15/acustica-audio-releases-vista-a-free-audio-measurement-laboratory/
    date: "2026-12"
    note: "Release news that also covers the command-line interface for scripted measurements and comparing chains of up to six processors."
community:
  places:
    - type: Forum
      status: official
      url: https://www.kvraudio.com/forum/viewtopic.php?t=635983
      note: "Acustica's own announcement and update thread on KVR"
    - type: Discord
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@AcusticaAudioChannel
    - label: "X"
      url: https://x.com/AcusticaAudio
  sentiment: "Early KVR replies welcome it being free and its focus on automation; some users plan to move from Plugin Doctor, and requests include a live input mode and a plugin version."
used_by: []
---

## Summary
VISTA is a free standalone measurement lab from Acustica Audio for Windows and Apple Silicon Macs. You load VST3 plugins into one or two chains, or route outboard gear through an audio interface, then measure frequency response, harmonics, dynamics, reverb decay, intermodulation and more, in an Easy mode for quick checks or an Expert mode with automated sweeps. It's for engineers, developers and curious producers who want to see what a processor actually does to a signal.
