---
schema_version: 13
name: "Dexed"
slug: dexed
developer: Digital Suburban
developer_note: "Open-source project maintained by asb2m10 on GitHub (Digital Suburban on KVR); sound engine from Google's music-synthesizer-for-android, with contributions from the Surge Synth Team"
category: instruments/synths/fm-additive
platforms: [macOS, Windows, Linux]
platforms_note: "Builds for macOS, Windows and Linux (x86-64) on GitHub Releases · Linux build ships VST3, CLAP and a standalone app · microtuning and MPE support contributed by the Surge Synth Team"
formats: [VST3, AU, CLAP, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0); free download on the developer page and GitHub Releases · donations discontinued (README)"
licence: "GPL-3.0"
tags: [open-source, emulation]
difficulty: advanced
difficulty_reason: "DX7 cartridges play instantly, but programming six-operator FM from 144 parameters on one panel takes real study."
first_release: "2014-06"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v1.1.1, 27 Nov 2026 (GitHub Releases); v1.1.0 (Oct 2026) rewrote event handling for better automation. Repo created Dec 2013; v0.5 announced June 2014 (Rekkerd)."
added: 2026-12-08
differentiators:
  - text: "The only free, open-source synth on this shelf, and the only one that runs on Linux."
    vs: &peers [air-music-technology-loom-ii, arturia-cz-v, arturia-dx7-v, arturia-synclavier-v, audio-damage-phosphor-3, gforce-halogen-fm, korg-opsix-native, native-instruments-fm8, nektar-bolt, psorvia-fm, rob-papen-blade-2, sugar-bytes-aparillo, unfiltered-audio-lion, waves-flow-motion-fm-synth, isivisi-slurp, opna-fm-synth]
  - text: "Doubles as an editor and librarian for a hardware DX7 or TX7: it sends and receives SysEx and manages .syx cartridges."
    vs: *peers
  - text: "Three engine modes: a clean modern engine, Mark I tuned to the original DX7's limits, and an experimental 8-bit OPL chip mode."
    vs: *peers
keywords:
  - k: vintage
    why: "Modelled on the 1983 Yamaha DX7 and loads its original patches."
  - k: glassy
    why: "Bell, electric piano and metallic FM tones."
  - k: bright
    why: "Sharp, harmonically rich FM attacks."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://asb2m10.github.io/dexed/
stores: []
links:
  - label: "Developer"
    url: https://asb2m10.github.io/dexed/
  - label: "Downloads (GitHub Releases)"
    url: https://github.com/asb2m10/dexed/releases
  - label: "Wiki"
    url: https://github.com/asb2m10/dexed/wiki
  - label: "Source code (GitHub)"
    url: https://github.com/asb2m10/dexed
images:
  - src: /images/tools/dexed/ui-1.webp
    alt: "Dexed: the six operator panels above the global section with algorithm, LFO and pitch envelope, and the on-screen keyboard"
    source: "Image: MusicRadar"
    permission: "third-party, no official image found: MusicRadar, 'Fantastic (free) synths and how to use them: Dexed', https://www.musicradar.com/news/fantastic-free-synths-dexed, downloaded 2026-12-08; layout matches the current release's UI assets on GitHub"
demos:
  - title: "DEXED - Open source DX7 librarian / emulator VSTi demo"
    youtube_id: "wSs1-020nNY"
    source: "artofdreammusic (YouTube)"
    official: false
  - title: "How To Learn Dexed Part 1 - Unboxing and Comparing Yamaha DX7 Synthesizer Parameters"
    youtube_id: "-lfG2AubBsQ"
    source: "Power DX7 (YouTube)"
    official: false
  - title: "How To Learn Dexed Part 2 - Accurate & Definitive Sound Comparison With Yamaha DX7 Synthesizer"
    youtube_id: "FjsJeybu85I"
    source: "Power DX7 (YouTube)"
    official: false
  - title: "DEXED VST Tutorial (FM Synthesis)"
    youtube_id: "toqNpSShSFo"
    source: "Synthwave Dojo (YouTube)"
    official: false
  - title: "Get started with Dexed, the Free VST FM synths based on the Yamaha DX7"
    youtube_id: "y-JMZxbiNRE"
    source: "The Fellow Passenger (YouTube)"
    official: false
  - title: "FM pads - Sound design tutorial, Dexed VST"
    youtube_id: "I-QBF-NLDzQ"
    source: "The Fellow Passenger (YouTube)"
    official: false
  - title: "Digital Suburban Dexed [Free DX7 Style Synth Plugin]"
    youtube_id: "mUz7DmcCq2w"
    source: "Higher Hz (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "Fantastic (free) synths and how to use them: Dexed"
    url: https://www.musicradar.com/news/fantastic-free-synths-dexed
    date: "2022-10"
    note: "Feature: what Dexed is and how to get sounds out of it."
  - outlet: "MusicTech"
    title: "Learn FM synthesis basics with free DX7 plug-in Dexed"
    url: https://musictech.com/tutorials/fm-synthesis-basics-dexed/
    date: "2020-05"
    note: "Tutorial: FM basics taught in Dexed."
  - outlet: "Synthtopia"
    title: "Hardware vs Software: Yamaha DX7 vs Arturia DX7 V vs Dexed VST"
    url: https://www.synthtopia.com/content/2017/12/22/hardware-vs-software-yamaha-dx7-vs-arturia-dx7-v-vs-dexed-vst/
    date: "2017-12"
    note: "Video comparison against the hardware and Arturia's DX7 V."
  - outlet: "Rekkerd.org"
    title: "Dexed free synth plugin closely modeled on the Yamaha DX7"
    url: https://rekkerd.org/dexed-free-fm-synthesizer-plugin-v0-5-released/
    date: "2014-06"
    note: "Release news for v0.5."
  - outlet: "Bedroom Producers Blog"
    title: "Dexed - Free FM Synthesizer VSTi Plugin Released By Digital Suburban"
    url: https://bedroomproducersblog.com/2014/06/15/digital-suburban-dexed/
    date: "2014-06"
    note: "Release news."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/asb2m10/dexed/discussions
      note: "Discussions enabled on the official repository"
    - type: GitHub Issues
      status: official
      url: https://github.com/asb2m10/dexed/issues
      note: "Bug reports"
    - type: Discord
      status: none-found
      note: "No Discord, forum or subreddit linked from the developer page (8 Dec 2026)"
  channels: []
used_by:
  - who: "Temporex (artist and producer)"
    what: "Uses it on 'pretty much every song' of the album Bowling and since his 2017 album Care, MusicTech 'Plug-ins I Actually Use', May 2021"
    source_url: https://musictech.com/features/plug-ins-i-actually-use-temporex/
  - who: "Max Tundra (artist and producer)"
    what: "Names it as the plugin he uses without fully understanding it, MusicTech 'Plugins I Actually Use', Nov 2022"
    source_url: https://musictech.com/features/interviews/plugins-i-actually-use-max-tundra-hyperpop/
---

## Summary
A free, open-source FM synth closely modelled on the Yamaha DX7, with six operators, the DX7's 32 algorithms and all 144 of its parameters on one panel. It loads original DX7 patch cartridges and can also edit and back up a hardware DX7 or TX7 over MIDI. For anyone after 1980s FM electric pianos, bells and basses, and for DX7 owners who want a patch editor.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Feels list)

## Missing / to check
- Image is third-party (MusicRadar, 2022). Official origins checked first: developer page, GitHub README, repo files (only UI sprite assets), wiki, gh-pages site; no press kit or store page. Swap it for an official screenshot if the developer publishes one.
- LV2: the developer page still says "VST, AU, LV2", but the current Linux release ships VST3, CLAP and standalone only, so LV2 is left out. AU is per KVR and the macOS build; the macOS DMG contents weren't inspected.
- First release: repo created Dec 2013; v0.5 announced June 2014. Earlier public builds may exist.
- Used by: Four Tet and Barely Alive appear on Equipboard; their cited sources weren't read. MusicRadar's Aphex Twin feature only notes Dexed has the same DX7 preset; not a use claim.
- Reddit not searched (not reachable from the search tool).

## History
- 2026-12-08 created and published by agent (Claude), requested by Gad; filed under instruments/synths/fm-additive: the developer describes "an FM plugin synth closely modeled on the Yamaha DX7". Differentiators checked against all 6 other live listings on the shelf. Free edition check: the developer page (url) shows the free download.
- 2026-12-08 image added under the new image rule (Claude): no official screenshot exists, so MusicRadar's interface screenshot is used, credited.
- 2026-12-08 differentiators re-checked against new shelf peers (rob-papen-blade-2); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (air-music-technology-loom-ii, korg-opsix-native) after merging main; still hold (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (gforce-halogen-fm); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (air-music-technology-loom-ii); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (psorvia-fm); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (audio-damage-phosphor-3, nektar-bolt); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sugar-bytes-aparillo); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (isivisi-slurp, opna-fm-synth); still hold, `vs` updated (Claude).
