---
schema_version: 14
name: "Anklang"
slug: anklang
developer: "Anklang Project"
category: workstations/new-experimental
platforms: [Linux]
platforms_note: "AppImage and Debian packages for 64-bit PCs · ALSA, PulseAudio and JACK"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source, downloads on GitHub, 24 Dec 2026"
licence: "MPL-2.0"
difficulty: intermediate
difficulty_reason: "Clips, a piano roll and a device chain are familiar if you know a DAW; the documentation is short."
first_release: "2021-11"
first_release_confidence: high
last_update: "2024-06"
last_update_note: "Version 0.3.0, 30 Jun 2024, the latest stable release; test builds of the next version are newer (17 Oct 2026)"
added: 2026-12-24
peers_checked: 2026-12-30
keywords:
  - k: "experimental"
    why: "Its makers call it an experimental workstation."
  - k: "loop-based"
    why: "Tracks are made of clips you fill in a piano roll."
  - k: "live"
    why: "Meant for composing and shaping sound while it plays."
differentiators:
  - text: "The sound engine is a separate C++ program, and the interface is a web page shown in its own window or in a browser."
  - text: "The stable version has its own small set of devices: BlepSynth, an SFZ and Hydrogen drumkit player, reverb and saturation."
  - text: "In the stable version, outside instruments and effects load as CLAP plug-ins."
  - text: "It is changing engines: test builds use Tracktion Engine and can’t yet save tracks and clips, so 0.3.0 is the one to make music with."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://tim-janik.github.io/anklang/
stores: []
links:
  - label: "Developer"
    url: "https://tim-janik.github.io/anklang/"
  - label: "Downloads"
    url: "https://github.com/tim-janik/anklang/releases/tag/v0.3.0"
  - label: "GitHub"
    url: "https://github.com/tim-janik/anklang"
  - label: "First tutorial"
    url: "https://tim-janik.github.io/anklang/tut-play.html"
  - label: "Release news"
    url: "https://anklang.testbit.eu/"
images:
  - src: "/images/tools/anklang/devices.webp"
    alt: "Anklang 0.3.0: a track of clips above the BlepSynth device, with its filter menu open"
    source: "Image: Polysynth (YouTube)"
    permission: "official video, https://www.youtube.com/watch?v=jfhsWH5wFEk (Anklang 0.3.0 screencast), video thumbnail, 2026-12-24"
  - src: "/images/tools/anklang/piano-roll.webp"
    alt: "Anklang: coloured clips on the master track and notes in the piano roll below"
    source: "Image: Anklang Project"
    permission: "official site, https://anklang.testbit.eu/, downloaded 2026-12-24"
demos:
  - title: "Anklang 0.3.0"
    youtube_id: "jfhsWH5wFEk"
    source: "Polysynth (YouTube)"
    official: true
mentions: []
community:
  places:
    - {type: "IRC", status: "official", url: "https://web.libera.chat/#Anklang"}
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/tim-janik/anklang/discussions"}
used_by: []
---

## Summary
Anklang is a free music program for Linux with clips, a piano roll and built-in synth and effect devices. It comes from the makers of BEAST, an earlier Linux synthesizer and composer. It’s for Linux users who like following a young project and don’t need a finished DAW yet.
