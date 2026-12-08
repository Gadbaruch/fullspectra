---
schema_version: 13
name: "Dexed"
slug: dexed
developer: Digital Suburban
developer_note: "Open-source project maintained by GitHub user asb2m10 (released as Digital Suburban on KVR); engine from Google's music-synthesizer-for-android, with contributions from the Surge Synth Team"
category: instruments/synths/fm-additive
platforms: [macOS, Windows, Linux]
platforms_note: "Official downloads for Windows and macOS; Linux from source or distribution packages; macOS builds are notarized"
formats: [VST3, AU, CLAP, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free, GPL v3 (the msfa engine stays Apache 2.0); donations have ended"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Loading DX7 patches is easy; programming six-operator FM from scratch takes study (the wiki points to Yamaha's DX7 manual)."
first_release: "2014"
first_release_confidence: medium
last_update: "2024-09"
last_update_note: "The official site offers version 1.1.1 (undated; 1.1.0 rewrote event handling); the latest dated build found is 0.9.7 from Sep 2024 (KVR forum)"
added: 2026-12-08
keywords:
  - k: vintage
    why: "Closely modelled on the 1983 Yamaha DX7 and its sound."
  - k: hardware-like
    why: "Uses the DX7's own parameters and sysex, so it can act as an editor and librarian for a real DX7 or TX7."
  - k: bright
    why: "Its home turf is DX-style bells, electric pianos and glassy keys."
  - k: low-level
    why: "All 144 DX7 parameters are edited directly on one panel."
differentiators:
  - text: "Free and open source (GPL v3), and the only synth on this shelf with a Linux version."
    vs: &peers [air-music-technology-loom-ii, arturia-cz-v, arturia-dx7-v, arturia-synclavier-v, korg-opsix-native, native-instruments-fm8, unfiltered-audio-lion, waves-flow-motion-fm-synth]
  - text: "Sends and receives DX7 sysex, so it doubles as a patch editor and cartridge librarian for a hardware DX7 or TX7."
    vs: *peers
  - text: "Three engine types let you switch between a modern 24-bit engine and approximations of the DX7 and OPL chips' limits."
    vs: *peers
tags: [emulation, open-source]
industry_use: none found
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
  - label: "Source code"
    url: https://github.com/asb2m10/dexed
  - label: "Wiki"
    url: https://github.com/asb2m10/dexed/wiki
images: []
demos:
  - title: "Get started with Dexed, the Free VST FM synths based on the Yamaha DX7"
    youtube_id: "y-JMZxbiNRE"
    source: "The Fellow Passenger (YouTube)"
    official: false
  - title: "Free Synths: Dexed - Yamaha DX7 Emulating VST Synth"
    youtube_id: "bW_WiuVBA_s"
    source: "musictechtuition (YouTube)"
    official: false
  - title: "DEXED VST Tutorial (FM Synthesis)"
    youtube_id: "toqNpSShSFo"
    source: "Synthwave Dojo (YouTube)"
    official: false
  - title: "Free VST - Dexed FM Synthesizer (DX-7)"
    youtube_id: "DY5p4c-VJlg"
    source: "HRS Courses (YouTube)"
    official: false
  - title: "FM pads - Sound design tutorial, Dexed VST"
    youtube_id: "I-QBF-NLDzQ"
    source: "The Fellow Passenger (YouTube)"
    official: false
  - title: "DEXED - loading DX7 patches"
    youtube_id: "AT65zDt55Bc"
    source: "abominable music (YouTube)"
    official: false
mentions:
  - outlet: MusicTech
    title: "Learn FM synthesis basics with free DX7 plug-in Dexed"
    url: https://musictech.com/tutorials/fm-synthesis-basics-dexed/
    note: "Tutorial using Dexed to teach FM basics; the Dexed wiki links to it."
  - outlet: MusicRadar
    title: "Fantastic (free) synths and how to use them: Dexed"
    url: https://www.musicradar.com/news/fantastic-free-synths-dexed
    note: "Free-synth feature with patch-making tips."
  - outlet: "Bedroom Producers Blog"
    title: "Dexed - Free FM Synthesizer VSTi Plugin Released By Digital Suburban"
    url: https://bedroomproducersblog.com/2014/06/15/digital-suburban-dexed/
    date: "2014-06"
    note: "Early release news."
  - outlet: Synthtopia
    title: "Free Yamaha DX-7 Patch Editor & Virtual Synthesizer"
    url: https://www.synthtopia.com/content/2014/12/29/free-yamaha-dx-7-patch-editor-virtual-synthesizer/
    date: "2014-12"
    note: "Covers its use as a DX7 patch editor as well as a synth."
  - outlet: MusicRadar
    title: "6 of the best FM synth plugins"
    url: https://www.musicradar.com/news/6-of-the-best-fm-synth-plugins
    note: "Included in a round-up of FM plugins."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?t=413885
      note: "Long-running KVR thread 'Free FM Synthesizer Dexed', where the developer posts builds"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Widely recommended as a free DX7 stand-in in round-ups and tutorials; the main caveat is that DX7-style programming is hard."
---

## Summary
A free, open-source FM synth modelled on the Yamaha DX7. It puts all 144 DX7 parameters on one panel, loads original DX7 cartridges and patches, and can talk to a hardware DX7 as an editor. It's for anyone who wants classic DX sounds or a free way to learn FM synthesis.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- DX7 → suggest: vintage
- librarian / sysex → suggest: hardware-like

## Missing / to check
- Images: none. The official site (asb2m10.github.io/dexed) has no screenshots, and github.com (README images, releases) is refused from this session. Next step: get an interface image from the GitHub repo or wiki when github.com is reachable.
- last_update: 1.1.1 is the current version on the official site, but no date was found (GitHub releases page blocked). Changelog read from README via raw.githubusercontent.com.
- first_release: 2014 from Bedroom Producers Blog release news (June 2014); asb2m10 reportedly said 1.0 was released on 5 Jan 2015 (KVR forum, search result).
- Formats: the site lists VST, AU and LV2; CLAP added in 0.9.7 (README); a 2024 KVR forum post says the Mac zip contains AU, CLAP, VST3 and standalone. LV2 is for Linux.
- Developer name: KVR and press list it as "Dexed by Digital Suburban"; the site only says "maintained by asb2m10".
- An iOS port, "Dexed Synth", exists on the App Store (different product, not checked).
- Famous use: none found. Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 7, thin shelves); filed under FM & additive: "a multi platform, multi format plugin synth that is closely modeled on the Yamaha DX7" (official site)
