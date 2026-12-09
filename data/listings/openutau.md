---
schema_version: 13
name: "OpenUtau"
slug: openutau
developer: OpenUtau community
developer_note: "Open-source project started by stakira and maintained with community contributors, made for the UTAU singing-synthesis community"
category: instruments/real-instruments/voices
instrument: [voice]
platforms: [Windows, macOS, Linux]
platforms_note: "Windows (32 and 64 bit), macOS and Linux · desktop app, no plug-in version · voicebanks are installed separately"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT licence) · community UTAU voicebanks are free or paid depending on their makers"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "The editor is a familiar piano roll, but the project strongly recommends reading its wiki on resamplers, phonemizers and voicebanks before starting."
first_release: "2021-08"
first_release_confidence: low
last_update: "2026"
last_update_note: "Builds are produced continuously by the repository's build workflow; it targets .NET 10 and Avalonia 12.1, so it was updated in 2026. Exact release dates not read (github.com unreachable)."
added: 2026-12-08
keywords:
  - k: detailed
    why: "Pitch curves, a vibrato editor and expression lanes (dynamics, pitch deviation, colour, tension, velocity) per note."
  - k: low-level
    why: "Real-time phonetic editing, swappable resamplers and phonemizers expose how each syllable is built."
  - k: cheap-but-special
    why: "Free and open source, and it opens up the large library of community UTAU voicebanks."
differentiators:
  - text: "Free and open source under the MIT licence, and runs on Linux as well as Windows and macOS."
    vs: [ace-studio, cevio-ai, dreamtonics-synthesizer-v-studio-2-pro, eastwest-hollywood-choirs, emvoice-one, neutrino, orchestral-tools-tallinn, spitfire-audio-eric-whitacre-choir, spitfire-audio-mervyn-warren-choir, voisona, yamaha-vocaloid7]
  - text: "Sings with community-made UTAU voicebanks and most UTAU resamplers, and can also host ENUNU AI singers."
    vs: [ace-studio, cevio-ai, dreamtonics-synthesizer-v-studio-2-pro, eastwest-hollywood-choirs, emvoice-one, neutrino, orchestral-tools-tallinn, spitfire-audio-eric-whitacre-choir, spitfire-audio-mervyn-warren-choir, voisona, yamaha-vocaloid7]
  - text: "Phonemizers for VCV, CVVC and Arpasing voicebanks cover English, Japanese, Chinese, Korean, Russian and more."
    vs: [ace-studio, cevio-ai, dreamtonics-synthesizer-v-studio-2-pro, eastwest-hollywood-choirs, emvoice-one, neutrino, orchestral-tools-tallinn, spitfire-audio-eric-whitacre-choir, spitfire-audio-mervyn-warren-choir, voisona, yamaha-vocaloid7]
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/stakira/OpenUtau
stores: []
links:
  - label: "Source code and downloads (GitHub)"
    url: https://github.com/stakira/OpenUtau
  - label: "Getting started (wiki)"
    url: https://github.com/stakira/OpenUtau/wiki/Getting-Started
  - label: "Roadmap (Trello)"
    url: https://trello.com/b/93ANoCIV/openutau
images:
  - src: /images/tools/openutau/ui-1.webp
    alt: "OpenUtau piano roll with Japanese lyrics on notes, pitch curves and an expression lane"
    source: "Image: OpenUtau"
    permission: "official repository README, https://github.com/stakira/OpenUtau (frame from Misc/GIFs/editor.gif, cropped to the piano roll window), downloaded 2026-12-08"
  - src: /images/tools/openutau/ui-2.webp
    alt: "OpenUtau vibrato editor on a sung note"
    source: "Image: OpenUtau"
    permission: "official repository README, https://github.com/stakira/OpenUtau (frame from Misc/GIFs/vibrato.gif, trimmed), downloaded 2026-12-08"
demos:
  - title: "OpenUTAU Tutorial (tm)"
    youtube_id: "gzwiW2iGmFU"
    source: "123 happily (YouTube)"
    official: false
  - title: "OpenUTAU Tutorial: INSTALLING OPENUTAU ON WINDOWS"
    youtube_id: "H82ZuvBD9C0"
    source: "Jaid the Star (YouTube)"
    official: false
  - title: "VCCV English in OpenUTAU (Tutorial)"
    youtube_id: "7OuaXWeQ5oY"
    source: "Cubialpha (YouTube)"
    official: false
  - title: "Tutorial OpenUtau (cap 1): Conceptos clave, Instalación y Primeros pasos"
    youtube_id: "bFoLzGDvO-Y"
    source: "The Soda Wave (YouTube)"
    official: false
  - title: "HOW TO set up VOICE COLORS 🎶 in OpenUTAU with ANY UTAUloid!! [EASY short TUTORIAL]  + showcase! | ディファレス"
    youtube_id: "y5qeo2bNoDk"
    source: "Difaresu (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/UfpMnqMmEM
      note: "OpenUtau Discord, linked from the README for issues and feature requests"
    - type: QQ group
      status: official
      url: https://qm.qq.com/cgi-bin/qm/qr?k=8EtEpehB1a-nfTNAnngTVqX3o9xoIxmT&jump_from=webapi
      note: "QQ group 485658015, linked from the README"
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free, open-source singing-voice editor made for the UTAU community. You write notes and lyrics in a piano roll, choose a voicebank, and it renders the vocal through built-in or UTAU-compatible resamplers, with pitch curves, a vibrato editor and expression lanes to shape the performance. Phonemizers handle many languages and voicebank styles, it can host ENUNU AI singers, and it imports Vocaloid 4 tracks. It runs on Windows, macOS and Linux and suits vocal-synth hobbyists and producers who want to use community voicebanks without paying for an editor.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- vocal → not on the Feels list (it's the shelf)
- community → not on the Feels list

## Missing / to check
- `tags: [ai]`: a judgement call. The core resampler isn't machine learning, but OpenUtau "Supports ENUNU AI singers" (README), and search results report DiffSinger support too. Drop the tag if the curator wants `ai` only for tools whose main engine is ML.
- Licence: LICENSE.txt is MIT ("Copyright (c) 2014 StAkira").
- First release: a public beta around 12 Aug 2021 comes from an unofficial site (low confidence); the copyright year 2014 is when the project began, not a release.
- github.com is unreachable from this session (only raw.githubusercontent.com works), so the releases page and wiki weren't read. openutau.com (www redirects to it) didn't load either.
- The README download badges show Windows x64 and Linux x64; the macOS build is from "Runs on Windows (32/64 bit), macOS, and Linux".
- A VST3/AU bridge is proposed in pull request #2187 (search result); not confirmed as released.
- No official YouTube channel found; all demos are community tutorials.
- No press mentions found in the usual outlets (MusicRadar, SOS, gearnews); vocal-synth community wikis cover it.
- Famous use: none found.

## History
- 2026-12-08 created and published by agent (batch 7), requested by Gad. Filed under Real instruments › Voices because the README calls it "a free, open-source editor made for the UTAU community" for creating "songs and covers" with singing voicebanks. Facts come from the README and LICENSE (raw.githubusercontent.com), the repository's build workflow and project file, search results, and YouTube oEmbed.
- 2026-12-08 differentiator 1 reworded by agent (batch 8): "the only one here that runs on Linux" no longer holds now that NEUTRINO (also Linux) is on the shelf; NEUTRINO and CeVIO AI added to every `vs`.
- 2026-12-09 differentiators re-checked against new shelf peer `eastwest-hollywood-choirs` (batch 13b): still hold, `vs` updated (Claude).
