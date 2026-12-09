---
schema_version: 13
name: "Hydrogen"
slug: hydrogen
developer: Hydrogen developers
developer_note: "A volunteer open-source project (hydrogen-music on GitHub)"
category: instruments/drums-percussion/drum-samplers
platforms: [Linux, macOS, Windows]
platforms_note: "Windows 64-bit (Vista or later), macOS 10.14 or later, Linux (AppImage, and packaged by many distributions) · standalone app; no plug-in version"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv2 or later)"
difficulty: intermediate
difficulty_reason: "Pattern programming is quick to pick up; the song editor, instrument settings and MIDI/OSC setup take longer."
first_release: "2001"
first_release_confidence: low
last_update: "2026-10"
last_update_note: "1.2.7 released 2 Oct 2026 (AppStream metainfo in the repo), described as a patch release preparing for 2.0; 1.0.0 came out in Aug 2020 (LinuxMusicians thread, search result)"
added: 2026-12-09
differentiators:
  - text: "A standalone drum machine with its own pattern sequencer and song editor, so whole drum tracks are written inside it rather than in a DAW."
    vs: &peers [decomposer-sitala, gforce-icondrum, klevgrand-oneshot, native-instruments-battery, spectrasonics-stylus-rmx, steinberg-backbone, steinberg-groove-agent-6, tal-software-tal-drum, wave-alchemy-triaz, waves-intrigger-drum-replacer, xfer-nerve, xln-audio-xo, excite-audio-bloom-drum-machine, nimble-kick]
  - text: "Free and open source (GPLv2 or later), with builds for Linux, macOS and Windows."
    vs: *peers
  - text: "Can be driven over OSC as well as MIDI, for automation from other software."
    vs: *peers
keywords:
  - k: hardware-like
    why: "Works like a classic pattern-based drum machine: program patterns on a grid, then chain them into a song."
  - k: detailed
    why: "The README promises 'in-depth control of instrument, sample, and note properties'."
  - k: live
    why: "The developers pitch it as a 'drum looper on steroids for your live performance' as well as a studio drum machine."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: http://hydrogen-music.org/
licence: "GPL-2.0-or-later"
stores: []
links:
  - label: "Developer"
    url: http://hydrogen-music.org/
  - label: "GitHub"
    url: https://github.com/hydrogen-music/hydrogen
  - label: "Manual"
    url: http://hydrogen-music.org/documentation/manual/manual_en.html
images: []
demos:
  - title: "Tutorial - Hydrogen Drum Machine Tutorial Free Drum Machine for Windows, Mac, and Linux"
    youtube_id: "XfxH3VngRHI"
    source: "Mungo Darkmatter (YouTube)"
    official: false
  - title: "Hydrogen Drum Machine for Beginners"
    youtube_id: "FJtc0M7YsnM"
    source: "LearningEngineer.com (YouTube)"
    official: false
  - title: "Hydrogen Drum Mashine Tutorial - How to use Samples as Drums (Wave Files) for Free"
    youtube_id: "O9Diw5z4j9c"
    source: "Roald Sørensen (YouTube)"
    official: false
  - title: "Linux Metal Riffing with Hydrogen Drum Machine"
    youtube_id: "PdiPgpVEHfo"
    source: "SudoMetalStudio (YouTube)"
    official: false
  - title: "How to Install Additional Drumkits into Hydrogen Drum Machine Software"
    youtube_id: "541OBRFTja0"
    source: "Mungo Darkmatter (YouTube)"
    official: false
  - title: "Using Hydrogen Drum Machine With Virtual Drums (demo)"
    youtube_id: "IE9Dn36eIvQ"
    source: "Jostein Chr. Andersen (YouTube)"
    official: false
mentions:
  - outlet: Linux Journal
    title: "An Introduction to Hydrogen"
    url: https://www.linuxjournal.com/article/7846
    date: "2004-10"
    note: "Dave Phillips' tutorial on the pattern and song editors; an early, now dated, overview."
  - outlet: Opensource.com
    title: "Play the drums on Linux with Hydrogen"
    url: https://opensource.com/article/21/12/open-source-drum-hydrogen
    date: "2021-12"
    note: "Introduction to programming beats with it on Linux."
community:
  places:
    - type: Mailing list
      status: official
      url: http://lists.sourceforge.net/mailman/listinfo/hydrogen-devel
    - type: GitHub issues
      status: official
      url: https://github.com/hydrogen-music/hydrogen/issues
  channels: []
used_by: []
---

## Summary
A free, open-source drum machine for Linux, macOS and Windows. You load a sample-based drumkit, program beats on a pattern grid, then chain patterns into a full song in its song editor; instrument, sample and note properties can be edited in depth, and samples can be time-stretched and pitch-shifted. The README promises "loads of drumkits to choose from", extra kits can be installed, and it can be driven by MIDI or OSC. It suits home musicians, Linux users and live players who want a classic pattern drum machine on a computer.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- No images: the official screenshots are on hydrogen-music.org, which couldn't be fetched here (HTTPS certificate mismatch; plain HTTP not reachable through the proxy), and the GitHub repo has no screenshot. Add an official main-window screenshot (http://hydrogen-music.org/images/screenshots/main-window.png) when reachable.
- First release about 2001: from search results (Wikipedia), not read; low confidence.
- Mentions are from search results, not read in full; a CDM post on the first Mac OS X port and a LinuxMusicians 1.0.0 thread exist but titles/dates weren't confirmed.
- Whether drumkits can be downloaded from inside the app (a sound library feature) is not confirmed on a page read; check against the manual.
- Hydrogen 2.0 announced as upcoming; no date.
- No sourced famous use found.

## History
- 2026-12-09 created and published by agent (batch 15B), requested by Gad; filed under Instruments › Drums & percussion › Drum samplers: the README calls it "both a drum sequencer for pattern-based programming and a drum synth" that plays sample-based drumkits. Facts from the GitHub repo (README, AppStream metainfo), search results and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (excite-audio-bloom-drum-machine); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nimble-kick); still hold, `vs` updated (Claude).
