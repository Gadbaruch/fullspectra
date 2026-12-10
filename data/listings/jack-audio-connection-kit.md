---
schema_version: 13
name: "JACK Audio Connection Kit"
slug: jack-audio-connection-kit
developer: JACK contributors
developer_note: "Open-source project started by Paul Davis (Ardour) in 2002; JACK2, the current implementation, was led by Stéphane Letz (Grame)"
category: utilities/routing
platforms: [Linux, macOS, Windows]
platforms_note: "Linux through your distribution's package manager · macOS 10.12+ installer (Intel and universal builds) · Windows 7+ installers that bundle the QjackCtl control app · a sound server with no interface of its own: most people start and patch it with QjackCtl, Cadence or a DAW · on modern Linux desktops PipeWire also offers a JACK-compatible server"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source: the server is GPL and the library LGPL"
licence: "GPL (server) / LGPL (library)"
difficulty: advanced
difficulty_reason: "You choose sample rate, buffer size and driver yourself and patch connections between apps by hand; troubleshooting xruns and device conflicts needs some system knowledge."
first_release: "2002"
first_release_confidence: medium
last_update: "2023-02"
last_update_note: "JACK2 1.9.22 released 2 Feb 2023 (changelog on GitHub); 1.9.23 listed as work in progress"
added: 2026-12-07
differentiators:
  - text: "The only routing tool on this shelf that runs on Linux, macOS and Windows, carrying both audio and MIDI between programs and the audio interface."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, offscript-plugin-viewer, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper]
  - text: "A sound server with no interface of its own: you set sample rate, buffer and driver and patch apps by hand, usually in QjackCtl, Cadence or a DAW."
    vs: *peers
  - text: "Free and open source since 2002 (GPL server, LGPL library); on modern Linux desktops PipeWire can stand in as a JACK-compatible server."
    vs: *peers
keywords:
  - k: low-level
    why: "A sound server and API rather than an app: it sits between your audio interface and every program that uses it."
  - k: real-time
    why: "Built for low-latency, sample-accurate audio and MIDI connections between running programs."
  - k: modular
    why: "Any program's outputs can be patched to any other program's inputs, like cables between hardware boxes."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://jackaudio.org/
stores: []
links:
  - label: "Project site"
    url: https://jackaudio.org/
  - label: "Downloads"
    url: https://jackaudio.org/downloads/
  - label: "Applications"
    url: https://jackaudio.org/applications/
  - label: "FAQ"
    url: https://jackaudio.org/faq/
  - label: "Source code"
    url: https://github.com/jackaudio
images: []
demos:
  - title: "Jack and QJackCtl - a primer for beginners"
    youtube_id: "tqzyjDeEAw4"
    source: "Linux Music (YouTube)"
    official: false
  - title: "How to route audio using JACK (DAW, Ableton, Reaper, OBS, Jacktrip)"
    youtube_id: "_OX1N1-xTNQ"
    source: "Paul Kang (YouTube)"
    official: false
  - title: "Simple Jack Setup HOWTO"
    youtube_id: "XVTtnEu0vGQ"
    source: "CrocoDuck O'Ducks (YouTube)"
    official: false
  - title: "Music on Linux: #11 || Managing Audio in Linux, Audiodriver, Qjackctl"
    youtube_id: "kkT1tn-hL5s"
    source: "Eirael Myrn (YouTube)"
    official: false
mentions:
  - outlet: Linux Journal
    title: "Linux Gets Loud"
    url: https://www.linuxjournal.com/content/linux-gets-loud
    note: "Feature on Linux audio in which JACK is the backbone connecting applications."
  - outlet: Linux Journal
    title: "A JACK Sync Primer for Linux Users"
    url: https://www.linuxjournal.com/content/jack-sync-primer-linux-users
    note: "Explains JACK transport and syncing applications to each other."
  - outlet: LWN.net
    title: "Realtime group scheduling doesn't know JACK"
    url: https://lwn.net/Articles/420554/
    date: "2010-12"
    note: "Kernel coverage of how Linux real-time group scheduling affects JACK."
  - outlet: MusicRadar
    title: "JACK Audio Connection Kit for iOS: a rival to Audiobus?"
    url: https://www.musicradar.com/news/tech/jack-audio-connection-kit-for-ios-a-rival-to-audiobus-572544
    date: "2013"
    note: "On the short-lived iOS port of JACK for routing audio between iPad apps."
community:
  places:
    - type: Mailing list
      status: official
      url: https://jackaudio.org/community.html
      note: "jackaudio@lists.linuxaudio.org; sign-up and archives linked from the Community page"
    - type: Chat
      status: official
      note: "IRC: #jack on irc.libera.chat (jackaudio.org Community page)"
    - type: Forum
      status: unofficial
      url: https://linuxmusicians.com/
      note: "LinuxMusicians forum, recommended on jackaudio.org for Linux audio questions including JACK"
    - type: GitHub Issues
      status: official
      url: https://github.com/jackaudio/jack2/issues
  channels: []
  sentiment: "Long the standard for pro audio on Linux and valued for its low latency and flexible routing; often described as fiddly to set up, and many Linux users now reach JACK applications through PipeWire instead."
used_by: []
---

## Summary
A sound server that lets audio and MIDI programs connect to each other and to your audio interface with very low latency. Instead of each app grabbing the sound card, they all plug into JACK, and you can route any program's output into any other, for example a synth into a DAW and the DAW into a streaming app. It is the long-standing backbone of pro audio on Linux and also runs on macOS and Windows.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- sound server / inter-app audio → function, not a Feel

## Missing / to check
- Images: none. JACK has no interface of its own (jackaudio.org only shows a logo); a screenshot of QjackCtl's patchbay would show how it's used, but QjackCtl is a separate project, so it was left out. Decide whether to use an official QjackCtl screenshot.
- Licence: GPL server / LGPL library from search results; github.com couldn't be opened to read the COPYING files.
- First release: 2002 per the project's history (search results); the mailing list dates from 27 Nov 2001 (jackaudio.org Community page). Medium confidence.
- Last update: from the JACK2 changelog (raw.githubusercontent.com). Whether 1.9.23 has been released since wasn't checked (GitHub releases blocked).
- Demos: no official project videos; all four are community tutorials (n5BzyN95NfQ failed oEmbed).
- LWN (lwn.net blocked by the proxy) and MusicRadar items known from search results; their dates come from search results too. LWN note summarises the headline only; check the article.
- Developer: listed as "JACK contributors"; Paul Davis and Stéphane Letz from search results and the project's history.
- Famous use: none sought beyond the project pages; it underpins Ardour, Qtractor and other Linux tools rather than artists naming it.
- Reddit (r/linuxaudio) not checked.

## History
- 2026-12-07 created and published by agent (batch 4, thin shelves), requested by Gad; filed under Routing: jackaudio.org describes it as "a professional sound server API ... to provide real-time, low-latency connections for both audio and MIDI data between applications". Facts from jackaudio.org (home, downloads, community, FAQ) and the JACK2 changelog. Demos checked with YouTube oEmbed (4).
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 3 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields.
