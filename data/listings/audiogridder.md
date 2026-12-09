---
schema_version: 13
name: "AudioGridder"
slug: audiogridder
developer: Andreas Pohl
category: workstations/plugin-hosts
platforms: [macOS, Windows, Linux]
platforms_note: "Server (hosts VST2, VST3 and, on macOS, AU plug-ins): macOS 10.7+, Windows 7+, Linux experimental · client plug-in (VST2, VST3, AU, AAX): macOS, Windows and Linux"
formats: [VST3, AU, AAX, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT licence); donations welcome"
difficulty: advanced
difficulty_reason: "Needs a second computer, a network setup and attention to buffer and latency settings."
first_release: "2020-05"
first_release_confidence: high
last_update: "2023-03"
last_update_note: "1.2.0 stable on 8 Mar 2023 (official site); first public alpha reported by Bedroom Producers Blog on 7 May 2020"
added: 2026-12-09
differentiators:
  - text: "Runs plug-ins on another computer on the network and streams the audio, MIDI and the plug-in's own window back into the DAW."
    vs: &peers [apple-mainstage, arctone-studio, audio-modeling-camelot, blue-cat-patchwork, cantabile, carla, ddmf-metaplugin, deskew-gig-performer, kushview-element, kymatica-aum, native-instruments-komplete-kontrol, pluginguru-unify, rackliv-free]
  - text: "Each instance in the DAW can connect to a different server, so one project's plug-in load can be spread over several computers."
    vs: *peers
keywords:
  - k: low-level
    why: "You set up servers, network buffers, channel routing and latency compensation yourself."
  - k: transparent
    why: "It passes audio and MIDI to the remote plug-in and back without adding a sound of its own."
  - k: real-time
    why: "Audio and MIDI go to the server and back over the network while the DAW plays, with latency compensation."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://audiogridder.com/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://audiogridder.com/
  - label: "GitHub"
    url: https://github.com/apohl79/audiogridder
images:
  - src: /images/tools/audiogridder/ui-1.webp
    alt: "AudioGridder client plug-in showing a remote effect's parameters in its generic editor"
    source: "Image: Andreas Pohl / AudioGridder"
    permission: "official site, https://audiogridder.com/plugin/ (plugin-genericeditor.png), downloaded 2026-12-09; not cropped; shows a 1.1-era build"
  - src: /images/tools/audiogridder/ui-2.webp
    alt: "AudioGridder plug-in monitor listing connected plug-in instances with their status, latency and load"
    source: "Image: Andreas Pohl / AudioGridder"
    permission: "official site, https://audiogridder.com/plugin/ (plugin-mon-768x938.png), downloaded 2026-12-09; not cropped; shows a 1.1-era build"
  - src: /images/tools/audiogridder/ui-3.webp
    alt: "AudioGridder server window with server settings and the list of plug-ins it hosts"
    source: "Image: Andreas Pohl / AudioGridder"
    permission: "official site, https://audiogridder.com/server/ (server.png), downloaded 2026-12-09; not cropped; shows a 1.1-era build"
demos:
  - title: "Mixing with AudioGridder (Demo)"
    youtube_id: "OCiJucM1bhI"
    source: "Andreas Pohl (YouTube)"
    official: true
  - title: "Overloading CPU in your DAW?  FREE DSP Mixing with AudioGridder!"
    youtube_id: "WLklWYvv9JI"
    source: "James North Productions (YouTube)"
    official: false
  - title: "Audio Gridder - Presets and Automation"
    youtube_id: "OJQWhdJPdmY"
    source: "AMW Music (YouTube)"
    official: false
  - title: "How to Save CPU power with Audiogridder"
    youtube_id: "49tTawM6hVw"
    source: "Knock Rio Beats & Baby Imma Star Records (YouTube)"
    official: false
  - title: "Run More Plugins!"
    youtube_id: "63_9r7jY5is"
    source: "MP Midi Controller (YouTube)"
    official: false
  - title: "AudioGridder - Convierte tu Mac en un servidor de plugins ¡GRATIS!"
    youtube_id: "Z9sffD3quMk"
    source: "Alonso Ararat (YouTube, Spanish)"
    official: false
mentions:
  - outlet: Synthtopia
    title: "Free Mac Plugin AudioGridder Lets You Offload VSTs To A Second Computer"
    url: https://www.synthtopia.com/content/2020/05/09/free-mac-plugin-audiogridder-lets-you-offload-vsts-to-a-second-computer/
    date: "2020-05-09"
    note: "News on the first alpha, which offloaded plug-in processing from one Mac to others."
  - outlet: Sound On Sound
    title: "Get More From Your DAW"
    url: https://www.soundonsound.com/techniques/get-more-your-daw
    note: "Technique article that covers spreading plug-in load across computers."
  - outlet: Gig Performer
    title: "How to offload the processing of audio plugins to remote computers using AudioGridder"
    url: https://gigperformer.com/how-to-offload-the-processing-of-audio-plugins-to-remote-computers-using-audiogridder/
    note: "A host maker's own guide to using it for live rigs."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/apohl79/audiogridder/discussions
  channels: []
used_by: []
---

## Summary
A free, open-source system for running audio plug-ins on another computer. A server app on one Mac or PC hosts VST and AU plug-ins; a client plug-in in your DAW sends audio and MIDI to it over the network, gets the processed audio back, and shows the remote plug-in's window or a generic editor. It handles latency compensation, sidechains, multichannel instruments and effects, and can sandbox plug-ins or chains in their own processes. It suits producers and engineers whose main computer runs out of CPU, or who want to use plug-ins from a second machine or another plug-in format.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- networked (not in the Feels list)

## Missing / to check
- Images on the official site show a 1.1-era build; current stable is 1.2.0.
- No release since March 2023; activity on the repo after that not checked.
- Linux server is marked experimental; exact Linux client formats not confirmed.
- VST2 is supported on both sides but isn't an allowed format value.
- SOS article content not read in full. Bedroom Producers Blog (7 May 2020, sponsored post) and gearnews coverage exist but titles weren't confirmed; not listed.
- No sourced famous use found.

## History
- 2026-12-09 created and published by agent (batch 15B), requested by Gad; filed under Workstations › Plug-in hosts: its server "hosts" VST/AU plug-ins and streams them to a client plug-in over the network. Facts from audiogridder.com (home, plugin and server pages), the GitHub repo, search results and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (rackliv-free); still hold, `vs` updated (Claude).
