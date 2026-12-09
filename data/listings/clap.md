---
schema_version: 13
name: "CLAP (CLever Audio Plug-in)"
slug: clap
developer: Bitwig
developer_note: "Developed jointly by Bitwig and u-he with a community of developers; started in 2014 by Alexandre Bique, who holds the copyright on the MIT-licensed headers"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux]
platforms_note: "A C header-only interface (no runtime library) · plugins and hosts built with it run on Mac, Windows and Linux · C++, Rust and other bindings are listed in the README"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source under the MIT licence, including for closed-source plugins and hosts"
licence: "MIT"
difficulty: expert
difficulty_reason: "You implement a C interface by hand or through a framework; it assumes you know plugin and real-time audio programming."
first_release: "2022-06"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 1.2.11 tagged on 5 Dec 2026 (git tags of free-audio/clap)"
added: 2026-12-09
keywords:
  - k: low-level
    why: "It defines the binary interface itself: the structs and functions that plugins and hosts call."
  - k: modular
    why: "Most features are optional extensions (parameters, note ports, GUI, presets, thread pool) that you add as needed."
  - k: lightweight
    why: "A set of C headers with a very small example plugin; no SDK library to link."
differentiators:
  - text: "A plugin format in its own right: a C ABI that plugins and hosts implement, under MIT, rather than a framework that exports other formats."
    vs: &peers [ableton-link, audiokit, cabbage, dpf, dplug, hise, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Includes polyphonic parameter modulation, timestamped event queues and a host-provided thread pool as standard extensions."
    vs: *peers
  - text: "Started by Alexandre Bique in 2014; Bitwig and u-he released 1.0 in June 2022, and hosts include Bitwig Studio, REAPER, FL Studio and Studio One."
    vs: *peers
  - text: "Its plugin binaries stay compatible across 1.x: a plugin built with CLAP 1.x loads in any host supporting another 1.y."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://cleveraudio.org/
stores: []
links:
  - label: "Developer"
    url: https://cleveraudio.org/
  - label: "Source code and headers (GitHub)"
    url: https://github.com/free-audio/clap
  - label: "Developers: getting started"
    url: https://cleveraudio.org/developers-getting-started/
  - label: "Hosts and plug-ins"
    url: https://cleveraudio.org/hosts-and-plug-ins/
  - label: "clap-wrapper (CLAP to other formats)"
    url: https://github.com/free-audio/clap-wrapper
  - label: "CLAP database of plugins and hosts"
    url: https://clapdb.tech
images: []
demos:
  - title: "Introducing CLAP, the new open standard for audio plug-ins and hosts"
    youtube_id: "B2mywWyI9es"
    source: "u-he (YouTube)"
    official: true
  - title: "An Introduction to CLAP, a New Plug-In Standard - Alexandre Bique - ADC23"
    youtube_id: "9kuP87ZMHJo"
    source: "ADC - Audio Developer Conference (YouTube)"
    official: false
  - title: "CLAP - I Have High Hopes For This New Audio Software Standard"
    youtube_id: "tGw9nZXEEJA"
    source: "HAINBACH (YouTube)"
    official: false
  - title: "Lets Talk CLAP - the new Plug-in Format, With the Developers"
    youtube_id: "BrLdgemE92Q"
    source: "sonicstate (YouTube)"
    official: false
  - title: "CLAP plugins 👏 in Bitwig, better than VST plugins? U-HE Hive Clap!"
    youtube_id: "UktuhuADRuA"
    source: "Polarity Music (YouTube)"
    official: false
  - title: "Introduction to the CLAP Standard - June 21st @ 18:00 BST"
    youtube_id: "H_03JJ7Ca5g"
    source: "The Audio Programmer (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Bitwig and u-he announce new CLAP plugin standard: is the writing on the wall for VST and AU?"
    url: https://musicradar.com/news/bitwig-u-he-clap-plugin-standard
    date: "2022-06-15"
    note: "Launch news: faster scanning through readable metadata, multi-threading and MIDI 2.0-ready design; lists companies evaluating it."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/free-audio/clap/issues
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=583501
      note: "KVR thread used to submit entries to the CLAP database (linked from cleveraudio.org)"
  channels: []
  sentiment: "Launch coverage presented it as an open challenger to VST and AU; by November 2024 the CLAP site listed 13 hosts and dozens of plugin makers."
used_by: []
---

## Summary
An open plugin standard for audio software: a set of C headers that define how DAWs and plugins (synths and effects) talk to each other. Plugin and host developers implement it directly or through frameworks such as the JUCE CLAP extension or iPlug2, and add features like per-voice modulation, note expressions and thread-pool support as extensions. It's for developers who want to ship plugins or hosts in an MIT-licensed format alongside or instead of VST3 and AU.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- plugin format / standard → function, not a Feel

## Missing / to check
- Judgement call: CLAP is a plugin format (an ABI), not a framework; it sits on Plugin & app frameworks next to the VST3 SDK, the nearest match on the tree.
- Developer field: listed as Bitwig (with u-he in the note) so it maps to an existing developers.yaml entry; the project lives under the free-audio GitHub organisation and the copyright line names Alexandre Bique.
- "Note expressions" in the summary comes from cleveraudio.org's story page (it lists note expressions among modern features); per-voice modulation from the README's voice-info extension.
- Mentions: CDM (2022-06-15), SynthAnatomy, LWN, Beat and c't are listed on cleveraudio.org's news page but couldn't be opened here.
- Images: none (code tool exception; the site and repo only have the logo).
- Famous use: n/a (a format).
- Reddit not searchable from this session.

## History
- 2026-12-09 created and published by agent (batch 15A); filed under Plugin & app frameworks: it's the code developers build plugins and hosts against, like the VST3 SDK. Facts from cleveraudio.org (home, story, hosts and plug-ins, news), the free-audio/clap README, ChangeLog, LICENSE and git tags, and MusicRadar; demos checked with YouTube oEmbed; no images.
