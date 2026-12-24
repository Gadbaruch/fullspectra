---
schema_version: 14
name: "LV2"
slug: lv2
developer: LV2 developers (David Robillard and contributors)
developer_note: "Community-developed open standard; releases are made by David Robillard, who announced the first stable specification in Jan 2008"
category: code/plugin-app-frameworks
platforms: [Linux, macOS, Windows]
platforms_note: "A C API and data specification \"with support for all major platforms\" (lv2plug.in) · hosts include Ardour, Audacity, Carla, REAPER and Jalv (host compatibility table) · strongest on Linux"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (ISC licence)"
licence: "ISC"
difficulty: expert
difficulty_reason: "Writing a plugin means C code plus Turtle (RDF) metadata files; the site itself warns newcomers to start from the example plugins, not the specifications."
first_release: "2008-01"
first_release_confidence: medium
last_update: "2026-02"
last_update_note: "1.18.11 (NEWS, 8 Feb 2026, marked unstable); the download page offers 1.18.10 (Sep 2022) as the stable release"
added: 2026-12-10
peers_checked: 2026-12-25
differentiators:
  - text: "A plugin standard rather than a toolkit: a C API plus Turtle (RDF) metadata files that hosts read without loading any plugin code."
  - text: "Successor to the Linux LADSPA and DSSI formats; its core header, lv2.h, is essentially LADSPA's with extension hooks added."
  - text: "A plugin ships as a bundle folder holding its binary, metadata, presets and any extra files such as samples."
keywords:
  - k: low-level
    why: "A plain C header and data files; frameworks such as DPF and JUCE are often used on top to export LV2."
  - k: modular
    why: "A small core with optional extensions for UIs, state, MIDI and time, which developers can also define themselves."
  - k: lightweight
    why: "The core API is a simple C header descended from LADSPA."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://lv2plug.in/
stores: []
links:
  - label: "Developer"
    url: https://lv2plug.in/
  - label: "Why LV2?"
    url: https://lv2plug.in/pages/why-lv2.html
  - label: "Developing with LV2"
    url: https://lv2plug.in/pages/developing.html
  - label: "Host compatibility"
    url: https://lv2plug.in/pages/host-compatibility.html
  - label: "Projects using LV2"
    url: https://lv2plug.in/pages/projects.html
  - label: "Source code (GitLab)"
    url: https://gitlab.com/lv2/lv2
images:
  - src: /images/tools/lv2/logo.webp
    alt: "LV2 logo"
    source: "Image: LV2"
    permission: "official site, https://lv2plug.in/images/logo.svg (site logo, converted to WebP), downloaded 2026-12-10"
demos:
  - title: "Programming LV2 Music Production Plugins From Scratch - 01 What is LV2?"
    youtube_id: "AdB2pLCFQY4"
    source: "BMusic (YouTube)"
    official: false
  - title: "Programming LV2 Music Production Plugins From Scratch - 02 A Simple Amplifier (Part 1)"
    youtube_id: "aKN89LnmbvQ"
    source: "BMusic (YouTube)"
    official: false
  - title: "Programming LV2 Music Production Plugins From Scratch - 03 How LV2 Plugins Work"
    youtube_id: "Zg-YUbfO6ww"
    source: "BMusic (YouTube)"
    official: false
  - title: "Programming LV2 Music Production Plugins From Scratch - 07 The Simplest MIDI Synth (Part 1)"
    youtube_id: "PuOeP-ln7UA"
    source: "BMusic (YouTube)"
    official: false
  - title: "Make your own LV2 Plugins - using the Linux software modular audio processing system - \"INGEN\""
    youtube_id: "6dZm90LMvrA"
    source: "QRQcw (YouTube)"
    official: false
mentions:
  - outlet: Linux.com
    title: "LV2 audio plugin standard released"
    url: https://www.linux.com/news/lv2-audio-plugin-standard-released/
    date: "2008-01"
    note: "News of the first stable specification."
  - outlet: Libre Arts
    title: "LV2 1.0 released, what's next?"
    url: https://librearts.org/2012/04/lv2-1-0-released-what-is-next/
    date: "2012-04"
    note: "On the unified 1.0 release and its relation to LADSPA and DSSI."
  - outlet: OSnews
    title: "LV2 Specification Released"
    url: https://www.osnews.com/story/19155/lv2-specification-released/
    date: "2008-01"
    note: "Short news item on the first release."
community:
  places:
    - type: Mailing list
      status: official
      url: http://lists.lv2plug.in/listinfo.cgi/devel-lv2plug.in
    - type: IRC/Matrix chat
      status: official
      url: https://web.libera.chat/#lv2
      note: "#lv2 on Libera.Chat, linked from lv2plug.in"
    - type: GitLab issues
      status: official
      url: https://gitlab.com/lv2/lv2/-/issues
  channels:
    - label: News feed (Atom)
      url: https://lv2plug.in/feeds/all.atom.xml
used_by: []
used_by_note: "None found."
---

## Summary
An open standard for audio plugins: effects, synths and control processors. A plugin implements a small C interface, describes itself in Turtle (RDF) data files and ships as a self-contained bundle folder, and extensions add UIs, state saving, MIDI and transport sync. It's for developers who want to write plugins for Linux audio hosts such as Ardour and Carla, either by hand or through frameworks that export LV2.
