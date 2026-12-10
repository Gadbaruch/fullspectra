---
schema_version: 13
name: "BlackHole"
slug: existential-audio-blackhole
developer: Existential Audio
developer_note: "Makes Mac audio tools (BlackHole, Dipper) and the SwiftOSC framework; copyright notice names Existential Audio Inc."
category: utilities/routing
platforms: [macOS]
platforms_note: "Virtual Core Audio driver, no app of its own: devices appear in Audio MIDI Setup and in every app's audio settings · macOS 10.10 Yosemite or later, Intel and Apple Silicon · no kernel extension needed · a Windows version is announced but not ready"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free, GPL-3.0 · the installer page asks for an optional donation ($5–20) or sends a download link for free; also installable with Homebrew (2, 16 and 64 channel versions) · non-GPL projects that build on the code need a commercial licence"
licence: "GPL-3.0 (commercial licence available from Existential Audio)"
difficulty: intermediate
difficulty_reason: "Installing is quick, but recording system audio or monitoring while routing means building Multi-Output or Aggregate devices in Audio MIDI Setup."
first_release: "2019-10"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "v0.7.2 tag, 7 Oct 2026 (GitHub); repository commits continue into Nov 2026"
added: 2026-12-07
differentiators:
  - text: "Free and open source (GPL-3.0), with an optional donation; projects that build on its code outside the GPL need a commercial licence."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, jack-audio-connection-kit, offscript-plugin-viewer, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper]
  - text: "A driver with no app of its own: its 2, 16 or 64 channel devices are set up in macOS's Audio MIDI Setup and can be installed with Homebrew."
    vs: *peers
  - text: "Recording and monitoring at the same time means building Multi-Output or Aggregate devices by hand in Audio MIDI Setup."
    vs: *peers
keywords:
  - k: transparent
    why: "Passes audio between apps untouched, with no added driver latency and 32-bit float throughout."
  - k: real-time
    why: "Sound moves live from one app to another, e.g. a DAW into a stream, call or second DAW."
  - k: minimal
    why: "No window or settings of its own: it just appears as an audio device with 2, 16 or 64 channels."
  - k: lightweight
    why: "A small driver that needs no kernel extension or changes to macOS security settings."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://existential.audio/blackhole/
links:
  - label: "Developer"
    url: https://existential.audio/blackhole/
  - label: "Source code (GitHub)"
    url: https://github.com/ExistentialAudio/BlackHole
  - label: "Help and support"
    url: https://existential.audio/blackhole/support/
  - label: "Wiki"
    url: https://github.com/ExistentialAudio/BlackHole/wiki
images:
  - src: /images/tools/existential-audio-blackhole/ui-1.webp
    alt: "BlackHole has no window of its own: here its 16-channel device is selected in macOS Audio MIDI Setup, at 48 kHz, 32-bit float"
    source: "Image: Existential Audio"
    permission: "official GitHub repository, https://github.com/ExistentialAudio/BlackHole (README image Images/audio-midi-setup.png, via raw.githubusercontent.com), downloaded 2026-12-07; screenshot of Apple's Audio MIDI Setup showing the BlackHole device"
demos:
  - title: "Tutorial: MacOS Audio Routing with Blackhole"
    youtube_id: "YVRijTXsyA4"
    source: "epiccoleman (YouTube)"
    official: false
  - title: "Virtual Audio Routing and Setting up an aggregate virtual device with Blackhole virtual audio driver"
    youtube_id: "H5yM_rmalAk"
    source: "Groovesetter (YouTube)"
    official: false
  - title: "How to setup OBS on macOS Catalina using BlackHole"
    youtube_id: "miexiUIusts"
    source: "J. Behr (YouTube)"
    official: false
  - title: "Record Audio from Youtube for MacOS w/ Blackhole (m1 compatible)"
    youtube_id: "F67Jj5QCct8"
    source: "Seed To Stage (YouTube)"
    official: false
  - title: "Zoom Tutorial Part 5: Advanced Audio Routing Using BlackHole"
    youtube_id: "QcankfIFwZw"
    source: "JLFListen (YouTube)"
    official: false
  - title: "23. Loopback & BlackHole Audio Routing"
    youtube_id: "mmvgSvWafQE"
    source: "MacinMind Software (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Someone finally came up with a Soundflower replacement, and it's free for Mac users"
    url: https://www.musicradar.com/news/someone-finally-came-up-with-a-soundflower-replacement-and-its-free-for-mac-users
    date: "2019-10"
    note: "Launch news: a free virtual input/output that fills the gap Soundflower left, e.g. one DAW into another or browser audio into a recorder."
  - outlet: CDM
    title: "Blackhole routes audio between Mac apps, even on Catalina, as ideal Soundflower alternative"
    url: https://cdm.link/2019/10/blackhole-mac-soundflower-alternative-catalina/
    date: "2019-10"
    note: "Early coverage of BlackHole as the Soundflower successor for macOS Catalina."
  - outlet: MusicTech
    title: "OS Catalina users can now use BlackHole for free custom audio routing"
    url: https://musictech.com/news/blackhole-audio-routing/
    note: "News on the free driver as a routing option for Catalina users."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/WV8bTXRUdu
      note: "invite from the current download page (existential.audio/blackhole); the README links a different invite, https://discord.gg/y8BWfnWRnn"
    - type: Other
      status: official
      url: https://github.com/ExistentialAudio/BlackHole/issues
      note: "GitHub issues, used for bugs and feature requests"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "GitHub"
      url: https://github.com/ExistentialAudio/BlackHole
    - label: "X"
      url: https://twitter.com/ExistentialAI
    - label: "Facebook"
      url: https://www.facebook.com/Existential-Audio-103423234434751
used_by: []
---

## Summary
A free, open-source virtual audio driver for the Mac. It adds an audio device with 2, 16 or 64 channels that any app can play into and any other app can record from, so you can send a DAW into a video call or stream, record your browser, or link two music apps, with no added latency. There's no app to open: you set it up in macOS's Audio MIDI Setup. It suits Mac musicians, streamers, podcasters and teachers.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- routing / virtual audio device → function, not a Feel (same note as Loopback)

## Missing / to check
- Image: BlackHole has no interface of its own, so the only image is the README's screenshot of Apple's Audio MIDI Setup with the BlackHole device selected (decided by Gad for this listing); the banner/logo was not used. The screenshot dates from 2022 (older macOS look, "Built-in Output").
- Formats: a Core Audio driver fits none of the format values; set to Standalone like Loopback. Check whether the schema should get a "Driver" value.
- First release: repository created 27 Sep 2019; the earliest tag still present is v0.2.2 (2 Oct 2019), MusicRadar covered it on 28 Oct 2019. Confidence medium because earlier releases may have been removed.
- Price: the download page offers donation buttons and a free "I can't afford to donate" option that emails a link; Homebrew installs it directly. price_model open-source; it could also be read as donation.
- Releases page and wiki on github.com weren't opened (only the README via raw.githubusercontent.com and the git history); release dates come from git tags.
- Mentions: CDM and MusicTech titles and dates come from search results; those sites weren't reachable from this session.
- Demos: no official videos found. The Shorts clip "Route Audio Between Apps & DAWs" (Mattias Holmgren) was left out because its title doesn't name BlackHole.
- The download page also links a Mac App Store app (id6450242673); not checked which product it is.
- Famous use: none found (searches return only Eventide's unrelated Blackhole reverb). Equipboard not checked.
- Reddit, Instagram and TikTok: not searched from this session.

## History
- 2026-12-07 created and published by agent, requested by Gad; filed under Routing: Existential Audio calls it "a modern macOS virtual audio loopback driver that allows applications to pass audio to other applications with zero additional latency" and titles the page "Route Audio Between Apps". Facts from existential.audio (/blackhole/, /support/, /windows/, home page), the GitHub README and LICENSE, and git tags. Demos checked with YouTube oEmbed (6).
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 3 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields. Comparison sentence moved out of the Summary.
