---
schema_version: 13
name: "Bome MIDI Translator Pro"
slug: bome-midi-translator-pro
developer: Bome Software
developer_note: "German company (copyright since 1997) that also makes the BomeBox MIDI hub, Bome Network and the BMIDI virtual MIDI driver"
category: utilities/routing
platforms: [Windows, macOS]
platforms_note: "Windows 10 and 11, 64-bit Intel or AMD (virtual MIDI ports don't work on Windows on ARM; 32-bit builds in the download archive) · macOS 11 to 26, Apple silicon and Intel · standalone app; projects can also run on the BomeBox hardware hub"
formats: [Standalone]
price_usd: 86
price_eur: 79
price_model: paid
price_note: "€79 incl. VAT (Bome shows approx. US$86) · one licence covers Windows and macOS, one machine at a time · free trial runs 20 minutes at a time and can't be unlocked · educational pricing on request · paid add-ons: Bome Network Pro, Allen & Heath TCP-MIDI, unlimited named MIDI ports"
difficulty: advanced
difficulty_reason: "Simple MIDI-to-MIDI or MIDI-to-keystroke mappings are quick, but rules, variables, timers and presets work like a small scripting language; Bome's tutorials and forum help."
first_release: "2008"
first_release_confidence: medium
last_update: "2025-12"
last_update_note: "v1.9.2, released 30 Dec 2025 (bome.com download section). The Pro edition's public beta was covered by CDM in 2008."
added: 2026-12-09
differentiators:
  - text: "Translates between MIDI, keystrokes, mouse moves, timers, serial-port data and AppleScript, with rules and variables deciding what is sent."
    vs: &peers [audinate-dante-virtual-soundcard, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Its projects can run with no computer on Bome's BomeBox MIDI, USB and Wi-Fi hardware hub."
    vs: *peers
  - text: "Handles MIDI and control data only, no audio: it creates virtual MIDI ports and routes them between apps and devices on Windows and macOS."
    vs: *peers
keywords:
  - k: low-level
    why: "Works on raw MIDI messages with rules such as 'if pp > 7 then exit rules', down to bytes on a serial port."
  - k: live
    why: "Bome lists DJs, controllerists, theatres and lighting engineers running it on stage for show control."
  - k: real-time
    why: "Translates incoming MIDI, keys and timers into new messages as they happen."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.bome.com/products/miditranslator
stores: []
links:
  - label: "Developer"
    url: https://www.bome.com/products/miditranslator
  - label: "Bome Forum"
    url: https://forum.bome.com/
images:
  - src: /images/tools/bome-midi-translator-pro/ui-1.webp
    alt: "Bome MIDI Translator Pro main window: presets and translators listed on the left, a translator's incoming trigger, rules and outgoing action on the right, and the event monitor below"
    source: "Image: Bome Software"
    permission: "official site, https://www.bome.com/products/miditranslator (MT_main_window_2024.png), downloaded 2026-12-09; not cropped"
  - src: /images/tools/bome-midi-translator-pro/ui-2.webp
    alt: "Bome MIDI Translator Pro outgoing action set to MIDI Router, adding a route from one MIDI port to a synth"
    source: "Image: Bome Software"
    permission: "official site, https://www.bome.com/products/miditranslator (screenshot gallery, MT1.9-Action_MIDIRouter_Outgoing.png), downloaded 2026-12-09; not cropped"
demos:
  - title: "Tutorial: Introduction to the Bome MIDI Translator Pro user interface"
    youtube_id: "bXpxPbDRz8M"
    source: "Bome Software (YouTube)"
    official: true
  - title: "Tutorial: Send one MIDI Stream to multiple Applications or MIDI devices"
    youtube_id: "AlLtCBtRkrU"
    source: "Bome Software (YouTube)"
    official: true
  - title: "Tutorial: Add Keyboard Split with Bome MIDI Translator Pro"
    youtube_id: "dhvqEsALU5A"
    source: "Bome Software (YouTube)"
    official: true
  - title: "Tutorial: Convert Serial Port to MIDI with Bome MIDI Translator Pro"
    youtube_id: "tVUPPRJ3erw"
    source: "Bome Software (YouTube)"
    official: true
  - title: "Tutorial: Control a Video Editor with a MIDI Controller using injected Mouse Clicks in Bome MT Pro"
    youtube_id: "IHzJZ0r7NDE"
    source: "Bome Software (YouTube)"
    official: true
mentions:
  - outlet: CDM
    title: "Bome Midi Translator Pro, for MIDI-to-Keystroke Goodness, in Beta on Mac"
    url: https://cdm.link/2008/06/bome-midi-translator-pro-for-midi-to-keystroke-goodness-in-beta-on-mac
    date: "2008-06"
    note: "News on the Mac beta: MIDI-to-keystroke mapping and rules for performance."
  - outlet: CDM
    title: "12 Free and Cheap Must-Have Music Utilities for Windows"
    url: https://cdm.link/2008/09/12-free-and-cheap-must-have-music-utilities-for-windows
    date: "2008-09"
    note: "Round-up that calls it very capable but fairly confusing to learn."
  - outlet: Rekkerd
    title: "Bome MIDI Translator Pro updated + BomeBox released"
    url: https://rekkerd.org/bome-software-updates-bome-midi-translator-pro-to-v1-8-1-bomebox-now-shipping/
    note: "Version 1.8.1 news alongside the launch of the BomeBox hub."
  - outlet: DJ TechTools
    title: "BomeBox: Advanced MIDI/USB/WiFi Hub Now Available"
    url: https://djtechtools.com/amp/2016/09/26/bomebox-standalone-midi-hub-now-available
    date: "2016-09"
    note: "Covers the hardware hub that runs MIDI Translator Pro projects without a computer."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.bome.com/
      note: "Bome's recommended support channel; the team answers there"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Bome
  sentiment: "Forum users on DJ TechTools say nothing compares for MIDI translation but warn of a learning curve."
used_by: []
---

## Summary
A MIDI mapping, routing and scripting tool for Windows and macOS. You build translators that listen for incoming MIDI, keystrokes, timers or serial data, run them through rules and variables, and send out MIDI, keystrokes, mouse moves or program actions; it also adds virtual MIDI ports and a MIDI router. It's for musicians, DJs, controllerists and show technicians who need hardware and software to talk to each other in ways they weren't built for.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- mapping / scripting → suggest: new (function words, probably not Feels)

## Missing / to check
- Famous use: bome.com quotes Madeon ("the bedrock of my DJing setup") and Ableton's head of hardware, Jesse Terry (Push 1 prototypes). Both are developer testimonials, so industry_use stays "none found" until an independent source is read (a Resolume interview with Madeon may mention it; resolume.com not reachable here).
- Demos: all five are Bome's own tutorials; no independent video review was found in search.
- Mentions: summaries from search results; the pages weren't opened. No recent full review found.
- First release: 2008 from CDM's beta coverage; the exact 1.0 release date wasn't found.
- Reddit, Instagram and TikTok: nothing specific found.

## History
- 2026-12-09 created and published by agent (batch 13b, thin shelves), requested by Gad. Filed under Utilities › Routing rather than MIDI tools: Bome calls it a "MIDI mapping, processing, and scripting tool" to "create custom MIDI routings", and the MIDI tools shelf is for generators, arpeggiators and chord helpers. Facts from bome.com/products/miditranslator (features, price, trial, system requirements, v1.9.2 date), CDM, Rekkerd and DJ TechTools (search results) and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).
