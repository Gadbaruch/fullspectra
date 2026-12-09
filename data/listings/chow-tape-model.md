---
schema_version: 13
name: "CHOW Tape Model"
slug: chow-tape-model
developer: Chowdhury DSP
developer_note: "Jatin Chowdhury's open-source plugin project (ChowDSP); began as a Stanford CCRMA class project"
category: effects/saturation-distortion
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "Desktop installers for macOS, Windows and Linux (x64 .deb; also Open Build Service builds) on the developer page · iPhone and iPad as a standalone app and AUv3 (App Store) · also VST2"
formats: [VST3, AU, AAX, CLAP, LV2, AUv3, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0; the iOS version is dual-licensed GPL and MPL-2.0) · free downloads on the developer page, free on the App Store · optional support via Patreon"
licence: "GPL-3.0"
tags: [open-source, emulation]
difficulty: intermediate
difficulty_reason: "Input gain and the tape controls give results quickly; the loss, degrade and hysteresis settings take longer to learn."
first_release: "2019-03"
first_release_confidence: high
last_update: "2023-11"
last_update_note: "v2.11.4, 5 Nov 2023 (GitHub Releases and App Store). v2.11.0 (Jul 2022) added CLAP. Repo last pushed Apr 2025; no newer release found (8 Dec 2026)."
added: 2026-12-08
differentiators:
  - text: "The only open-source plugin on this shelf, and free on every platform it runs on, including Linux and iPhone or iPad."
    vs: &peers [ampeg-svt-vr, arturia-dist-coldfire, arturia-dist-opamp-21, arturia-dist-tube-culture, arturia-pre-1973, arturia-pre-v76, arturia-tape-j-37, baby-audio-taip, black-box-hg-2, brainworx-bx-rockrack, brainworx-bx-saturator, brainworx-bx-subsynth, elysia-karacter, fabfilter-saturn, izotope-trash, kiive-tape-face, native-instruments-dirt, native-instruments-driver, native-instruments-kolor, neold-wunderlich, output-thermal, soundtoys-decapitator, soundtoys-radiator, u-he-satin, unfiltered-audio-dent-2, waves-abbey-road-j37, waves-abbey-road-saturator, waves-aphex-vintage-aural-exciter, waves-berzerk-distortion, waves-cobalt-saphira, waves-greg-wells-tonecentric, waves-gtr-solo, waves-gtr3, waves-kramer-master-tape, waves-loair, waves-magma-bb-tubes, waves-manny-marroquin-distortion, waves-maserati-hmx, waves-maxxbass, waves-mdmx-distortion-modules, waves-multimod-rack, waves-nls-non-linear-summer, waves-oneknob-driver, waves-prs-supermodels, waves-renaissance-bass, waves-rogue-brutewall, waves-rogue-overdrive, waves-rogue-pre-focus, waves-submarine, waves-vitamin-sonic-enhancer, waves-voltage-amps, xfer-8-bit-shaper, minimal-audio-rift, ik-multimedia-tape-machine-80, ik-multimedia-tape-machine-99, ik-multimedia-tape-machine-24, ik-multimedia-tape-machine-440, newfangled-audio-obliterate, universal-audio-vibe-analog-machines, eventide-crushstation, sinevibes-corrosion, softube-tape, izotope-plasma, antelope-audio-reel-to-reel, nimble-misstortion-2, plasmatic-cogg, direktdsp-fuzzboy, replicat-dolos, ohm-force-ohmicide-s]
  - text: "A physical model of how tape magnetises, from a 2019 DAFx research paper, with a choice of solver modes."
    vs: *peers
  - text: "Sets the tape's physics directly: head gap, tape thickness, spacing, azimuth and speed, plus a section for worn, degraded tape."
    vs: *peers
keywords:
  - k: warm
    why: "Tape saturation and head bump on anything from single tracks to the mix."
  - k: lo-fi
    why: "Wow, flutter and degrade settings for worn-tape sounds; a lo-fi favourite in tutorials."
  - k: vintage
    why: "Models reel-to-reel machines, starting from the Sony TC-260."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://chowdsp.com/products.html#tape
stores:
  - label: App Store
    url: https://apps.apple.com/us/app/chowtapemodel/id1557806564
links:
  - label: "Developer"
    url: https://chowdsp.com/products.html#tape
  - label: "User manual (PDF)"
    url: https://chowdsp.com/manuals/ChowTapeManual.pdf
  - label: "Source code (GitHub)"
    url: https://github.com/jatinchowdhury18/AnalogTapeModel
  - label: "Research paper (DAFx 2019)"
    url: http://dafx2019.bcu.ac.uk/papers/DAFx2019_paper_3.pdf
images:
  - src: /images/tools/chow-tape-model/ui-1.webp
    alt: "CHOW Tape Model: gain, tape, loss and flutter sections with the input/output display"
    source: "Image: Chowdhury DSP"
    permission: "official site, screenshot linked from https://chowdsp.com/products.html (hosted in the developer's GitHub repo), downloaded 2026-12-08"
demos:
  - title: "This FREE Tape Plugin SLAPS | Chow Tape"
    youtube_id: "B3stcX8PwIE"
    source: "Venus Theory (YouTube)"
    official: false
  - title: "Chow Tape Model FREE Tape Distortion VST Plugin By Chowdhury DSP Review And Demo"
    youtube_id: "gwzL5wmbBik"
    source: "SumnSumnSumn HTK (YouTube)"
    official: false
  - title: "Comparing The Best Free Tape Plugins (VST/AU) and Using Them in a Lofi Hip Hop Track!"
    youtube_id: "ApVY8Loh4I8"
    source: "Matthew B. Carter (YouTube)"
    official: false
  - title: "Chow Tape Model: the king of lo fi sound"
    youtube_id: "qnhG76_D9g4"
    source: "Mirko ClangLab (YouTube)"
    official: false
  - title: "Chow Tape Model - FREE Plugin"
    youtube_id: "cm1k7t0og3E"
    source: "NF Estúdio (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "CHOW Tape Model - The Best FREE Tape Saturation Plugin?"
    url: https://bedroomproducersblog.com/2020/07/14/chow-tape-model/
    date: "2020-07"
    note: "Review of the free tape emulation as both a saturator and a lo-fi effect."
  - outlet: "Gearnews"
    title: "Best free plug-ins this week: CHOW Tape Model, 2B Clipped and Psyscope"
    url: https://www.gearnews.com/best-free-plug-ins-this-week-chow-tape-model-2b-clipped-and-psyscope/
    date: "2020-07"
    note: "Free plugin roundup."
  - outlet: "Rekkerd.org"
    title: "Chowdhury DSP updates Chow Tape Model free tape plugin to v2.11.0"
    url: https://rekkerd.org/chowdhury-dsp-updates-chow-tape-model-free-tape-plugin-to-v2-11-0/
    date: "2022-07"
    note: "Update news: CLAP support, multi-channel processing, stereo and mid-side balance."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/jatinchowdhury18/AnalogTapeModel/issues
      note: "Bug reports and feature requests on the official repository"
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=536112
      note: "Long-running KVR Effects Forum thread about the plugin (20+ pages)"
    - type: Discord
      status: none-found
      note: "No Discord or subreddit linked on chowdsp.com (8 Dec 2026)"
  channels:
    - label: Patreon
      url: https://patreon.com/chowdsp
used_by: []
---

## Summary
A free, open-source emulation of a reel-to-reel tape machine, built as a physical model of how tape records and distorts. Controls cover input drive and bias, tape speed and geometry, wow and flutter, and worn-tape degradation, so it works as a subtle saturator or a heavy lo-fi effect. For mixing engineers and producers after tape colour, and for lo-fi and chill-hop styles.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Feels list)

## Missing / to check
- Used by: searched 8 Dec 2026 (Sound On Sound, MusicTech, MusicRadar, Attack, Equipboard). Candidate interviews from the search (Grace Davies, CHYL, AG Cook, Lone, Catching Flies, Sigala) were read and don't mention it. None found.
- The README credits a "Chew" section; its exact behaviour wasn't read in the manual, so it isn't described.
- Two YouTube results (DK4s2A86uCE, NeeCpnpui8s) failed the oEmbed check and are left out.
- Reddit not searched (not reachable from the search tool).

## History
- 2026-12-08 created and published by agent (Claude), requested by Gad; filed under effects/saturation-distortion: the developer calls it "a digital emulation of a reel-to-reel analog tape machine" and KVR files it as a "Tape Distortion Plugin". Differentiators checked against all 52 other live listings on the shelf; u-he Satin's and Xfer 8-Bit Shaper's "the only…" claims rewritten as a result. Free edition check: the developer page (url) shows free downloads.
- 2026-12-08 differentiators re-checked against new shelf peers (minimal-audio-rift); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (ik-multimedia-tape-machine-80, ik-multimedia-tape-machine-99, ik-multimedia-tape-machine-24, ik-multimedia-tape-machine-440); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (newfangled-audio-obliterate); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (universal-audio-vibe-analog-machines); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (eventide-crushstation, sinevibes-corrosion, softube-tape, izotope-plasma); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (antelope-audio-reel-to-reel); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nimble-misstortion-2, plasmatic-cogg, direktdsp-fuzzboy, replicat-dolos); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): ohm-force-ohmicide-s joined the shelf; differentiators still hold, added to `vs`.
