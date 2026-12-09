---
schema_version: 13
name: "RTcmix"
slug: rtcmix
developer: RTcmix
developer_note: "Open-source project led by Brad Garton (Columbia University) with John Gibson, Doug Scott and David Topper; derived in 1995 from Paul Lansky's cmix (Princeton, 1985)"
category: code/audio-languages
platforms: [macOS, Linux, Windows]
platforms_note: "Builds from source on Linux, macOS and other Unix-like systems · on Windows only inside Max or Pd (the rtcmix~ object) or John Gibson's RTcmixShell app (Mac and Windows) · also iRTcmix for iOS apps and uRTcmix for Unity"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (Apache 2.0) · source on GitHub; RTcmixShell is a free app with the engine built in"
licence: "Apache-2.0"
difficulty: expert
difficulty_reason: "You write scores in the Minc scripting language (or Perl or Python) and, for the full system, build from source."
first_release: "1995"
first_release_confidence: high
last_update: "2026-03"
last_update_note: "README on GitHub master: RTcmix version 5.9.0, March 2026"
added: 2026-12-09
keywords:
  - k: low-level
    why: "You call synthesis and processing instruments with numbers in a text score, down to start times and amplitudes."
  - k: real-time
    why: "Scores render live with a sample-accurate scheduler, and can be steered over a network socket."
  - k: generative
    why: "Minc, Perl or Python control code lets scores make algorithmic decisions as they run."
  - k: experimental
    why: "A computer-music language from academic electroacoustic composition, in the MUSIC-N family."
differentiators:
  - text: "Scores are scripts in Minc, a C-like language, or in Perl or Python, that call ready-made instruments such as WAVETABLE."
    vs: &peers [chuck, ciaramella, cmajor, csound, faust, mimium, nyquist, sapf, supercollider, vult]
  - text: "The whole engine, scheduler included, embeds in C/C++ apps, in Max and Pd as the rtcmix~ object, and in Unity as uRTcmix."
    vs: *peers
  - text: "Descends from Paul Lansky's cmix (1985), made real-time at Columbia in 1995."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://rtcmix.org/
stores: []
links:
  - label: "Developer"
    url: https://rtcmix.org/
  - label: "Source (GitHub)"
    url: https://github.com/rtcmix
  - label: "Tutorials"
    url: https://rtcmix.org/tutorials
  - label: "Reference"
    url: https://rtcmix.org/reference
  - label: "rtcmix~ for Max"
    url: https://rtcmix.org/rtcmix_
  - label: "History"
    url: https://rtcmix.org/about
images:
  - src: /images/tools/rtcmix/ui-1.webp
    alt: "RTcmixShell on macOS with a STRUM2 score in the editor and the console output below"
    source: "Image: Neil Thornock (YouTube)"
    permission: "third-party video frame, https://www.youtube.com/watch?v=bbamU5YUQUw (Neil Thornock), cropped to the interface, downloaded 2026-12-09; credited per image policy, removed on request"
demos:
  - title: "uRTcmixviditut3"
    youtube_id: "8yfFbqZX-Og"
    source: "Bradford Garton (YouTube)"
    official: true
  - title: "uRTcmixviditut5"
    youtube_id: "0YVFTNfVsIo"
    source: "Bradford Garton (YouTube)"
    official: true
  - title: "RTcmix PVOC"
    youtube_id: "EicYjd9Nwhg"
    source: "Akihiko Matsumoto (YouTube)"
    official: false
  - title: "RTcmix loop counter"
    youtube_id: "bbamU5YUQUw"
    source: "Neil Thornock (YouTube)"
    official: false
mentions:
  - outlet: Cycling '74
    title: "[rtcmix~], v 1.8"
    url: https://cycling74.com/tools/rtcmix-v-1-8
    note: "Tools listing for the Max object that wraps RTcmix."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
    - type: GitHub
      status: official
      url: https://github.com/rtcmix
      note: "Source and issues; linked from rtcmix.org"
  channels: []
  sentiment: "Used mostly in university computer-music teaching (Columbia, Indiana); little general-audience discussion found."
---

## Summary
A computer-music language and real-time engine for synthesizing and processing sound. You write a short score in the Minc scripting language (or Perl or Python) that calls built-in instruments, and RTcmix schedules and renders it, either from the command line, inside Max or Pd, or embedded in your own app. It suits composers, students and developers working in algorithmic and electroacoustic music.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- MUSIC-N / score language → function, not a Feel

## Missing / to check
- Developer name: no company; "RTcmix" used as the project name, with the development team from the AUTHORS file in the note. Needs a developers.yaml entry (kind open-source).
- Demos: only 3 found that clearly show RTcmix (two of Brad Garton's uRTcmix tutorials for Unity, one PVOC demo). A "RTcmix Tutorial 0: Introduction" video appeared in search but failed the oEmbed check.
- Platforms: Windows support is only through rtcmix~ and RTcmixShell; the command-line build is Unix-only.
- Mentions: no reviews in music-tech outlets; the Cycling '74 page wasn't opened (search text); a LinuxLinks overview (linuxlinks.com) exists but its title wasn't seen. Wikipedia has an article ("Real-time Cmix").
- Famous use: Paul Lansky's cmix lineage is documented, but no sourced use of RTcmix itself by notable artists found. A 2002 realisation of John Cage's Variations III was made with it (YouTube description, search text) — not used.

## History
- 2026-12-09 created and published by agent (batch 12A, thin shelves), requested by Gad; filed under Audio languages: rtcmix.org calls it "a real-time software system for synthesizing and processing digital audio" with scores "written using the Minc language". Facts from rtcmix.org (home, about) and the GitHub README, AUTHORS and LICENSE via raw.githubusercontent.com, and YouTube oEmbed.
- 2026-12-09 images added (third-party YouTube frame of RTcmixShell from Neil Thornock's video) (Claude).
- 2026-12-09 independent video demo(s) added: Neil Thornock (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
