---
schema_version: 14
name: "Maolan"
slug: maolan
developer: "Maolan"
category: workstations/full-daws
platforms: [Linux, Windows, macOS]
platforms_note: "Builds on GitHub releases for Linux (deb, rpm, tarball, x86-64), Windows (x86-64) and macOS (Apple silicon); other Unix systems build from source. Plugins: CLAP, VST3 and LV2 on Unix, CLAP and VST3 on Windows, AU, CLAP, VST3 and LV2 on macOS. The developer says plugin compatibility is still evolving."
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source on GitHub under the BSD-2-Clause licence, installers on the releases page (checked 18 Dec 2026)."
licence: "BSD-2-Clause. AI audio generation uses HeartMuLa and HeartCodec models (Apache-2.0, per their Hugging Face pages)."
difficulty: advanced
difficulty_reason: "A full DAW with routing, automation and plugin hosting, at an early version whose interface still changes between releases."
first_release: "2026-03"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "0.4.3, 17 Dec 2026 (GitHub releases)"
added: 2026-12-18
peers_checked: 2026-12-22
keywords:
  - k: linear
    why: "Built around a multitrack timeline for recording, editing and arranging."
  - k: loop-based
    why: "A clip-launch session grid sits beside the arrangement."
  - k: modular
    why: "A routing view wires tracks, hardware ports and MIDI devices with cables."
differentiators:
  - text: "Written in Rust and released under the permissive BSD-2-Clause licence, with builds for Linux, Windows and Apple-silicon Macs."
  - text: "Has a clip-launch grid of tracks and scenes beside the arrangement timeline, and can record a session performance into the arrangement."
  - text: "Runs AI tools locally from the timeline: HeartMuLa text-to-audio generation and RVC voice conversion on selected clips."
  - text: "A routing canvas shows tracks as boxes wired to hardware inputs, outputs and MIDI devices, alongside LFO modulators that can drive track and plugin parameters."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://maolan.rs/
stores: []
links:
  - label: "Developer"
    url: https://maolan.rs/
  - label: "Downloads (GitHub releases)"
    url: https://github.com/maolan/maolan/releases
  - label: "Source (GitHub)"
    url: https://github.com/maolan/maolan
  - label: "Docs"
    url: https://doc.maolan.rs
images:
  - src: /images/tools/maolan/ui.webp
    alt: "Maolan workspace: transport bar, a timeline with a folder, a Synth track holding three audio clips and a Drums MIDI clip, and a mixer with channel strips and a master fader below"
    source: "Image: Maolan"
    permission: "official site, https://maolan.rs/img/workspace.gif (first frame), downloaded 2026-12-18"
  - src: /images/tools/maolan/routing.webp
    alt: "Maolan routing view: vocal, guitar, bass and drums tracks as boxes wired by cables to numbered hardware inputs and outputs and to MIDI devices"
    source: "Image: Maolan"
    permission: "official site, https://maolan.rs/img/routing.png, downloaded 2026-12-18"
demos: []
mentions: []
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/maolan/maolan/issues
    - type: Discord
      status: none-found
used_by: []
---

## Summary
Maolan is a free, open-source DAW written in Rust for Linux, Windows and macOS. It records and arranges audio and MIDI on a timeline with a piano roll, hosts CLAP, VST3, LV2 and AU plugins with automation and sidechain routing, adds a clip-launch session view, and exports to WAV, FLAC, MP3 and OGG. It's for people who want an open-source studio they can inspect and build on, and who don't mind an early version that still changes from release to release.
