---
schema_version: 13
name: "loopMIDI"
slug: tobias-erichsen-loopmidi
developer: Tobias Erichsen
developer_note: "Developer in Wolfsburg, Germany; also makes rtpMIDI (network MIDI for Windows) and the virtualMIDI driver that loopMIDI is built on"
category: utilities/routing
platforms: [Windows]
platforms_note: "Windows 7 up to Windows 10, 32 and 64 bit (developer page) · current download 1.0.16.27 · works on Windows 11 for many users, but not stated by the developer"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free download on the product page for private, non-commercial use · commercial use by arrangement with the author · donations via PayPal"
difficulty: beginner
difficulty_reason: "Type a port name, press +, and pick that port as MIDI out in one app and MIDI in in another."
first_release: "2010"
first_release_confidence: low
last_update: "2020-01"
last_update_note: "Version 1.0.16.27 (installer uploaded January 2020) is the current download"
added: 2026-12-09
keywords:
  - k: minimal
    why: "One small window to create and name ports; it then sits in the tray."
  - k: lightweight
    why: "A tiny tray app on top of a kernel driver, with no mixer or audio engine."
  - k: real-time
    why: "MIDI passes live from one program to another, e.g. a sequencer driving a synth app."
differentiators:
  - text: "Carries MIDI unchanged rather than audio: each virtual port it creates shows up as a MIDI input and output in every Windows app."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Ports are created and named from a tray app and exist only while it runs, for the signed-in user."
    vs: *peers
  - text: "Free for private, non-commercial use only; commercial use needs the author's permission."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.tobias-erichsen.de/software/loopmidi.html
stores: []
links:
  - label: "loopMIDI (free download)"
    url: https://www.tobias-erichsen.de/software/loopmidi.html
  - label: "virtualMIDI driver"
    url: https://www.tobias-erichsen.de/software/virtualmidi.html
  - label: "All software by Tobias Erichsen"
    url: https://www.tobias-erichsen.de/software.html
images:
  - src: /images/tools/tobias-erichsen-loopmidi/ui-1.webp
    alt: "loopMIDI's Setup window on Windows 7 with one loopback port and the new port-name field"
    source: "Image: theretouchcontrolTV (YouTube)"
    permission: "third-party video frame, https://www.youtube.com/watch?v=37j33Oy6tg0 (theretouchcontrolTV), cropped to the interface, downloaded 2026-12-09; credited per image policy, removed on request"
demos:
  - title: "Advanced routing of loopMIDI and MIDI OX with Windows"
    youtube_id: "_QqlmD-uWG4"
    source: "AURA Plugins (YouTube)"
    official: false
  - title: "Using Cantabile and loopMIDI to route a MIDI Keyboard to two programs"
    youtube_id: "6D8dlivMAwA"
    source: "cantabilesoftware (YouTube)"
    official: false
  - title: "Midi port configuration for Stream Deck Midi/Cubase/Nuendo plugins in Windows"
    youtube_id: "MrAK2OD7l2o"
    source: "Trevliga Spel (YouTube)"
    official: false
  - title: "Use MIDI Sounds With Chordie, loopMIDI & Ableton Live"
    youtube_id: "jr8LU9hfKzU"
    source: "Piano Tone (YouTube)"
    official: false
mentions:
  - outlet: Ableton
    title: "Setting up a virtual MIDI bus"
    url: https://help.ableton.com/hc/en-us/articles/209774225
    note: "Ableton's help article notes Windows has no built-in virtual MIDI driver and names loopMIDI as a free option."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: X (Twitter)
      url: http://twitter.com/TobiasErichsen
  sentiment: "Widely recommended in DAW help pages, forums and tutorials as the standard free virtual MIDI cable on Windows; occasional reports of ports disappearing after Windows 11 updates."
---

## Summary
A free Windows utility that creates virtual MIDI ports, so one program can send MIDI to another as if they were connected by a cable. You name and add ports in a small window; they then appear as MIDI inputs and outputs in your DAW, sequencers, controllers and creative-coding tools. It suits Windows musicians linking apps such as a generative tool and a DAW, or one keyboard to several programs.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- virtual MIDI cable → function, not a Feel

## Missing / to check
- first_release: the site's copyright starts in 2010 and a KVR forum post from February 2011 (search text) reports it working; exact first version date unknown. Multi-client support came in August 2012 (developer blog).
- Windows 11: the developer page still says "Windows 7 up to Windows 10"; a Steinberg forum thread (March 2026, search text) reports a Windows 11 problem that was solved. Microsoft's Windows MIDI Services now includes its own loopback endpoints (microsoft.github.io/MIDI, search text), an alternative to check.
- Mentions: no dedicated reviews found. A Sound On Sound PC Notes column (soundonsound.com/techniques/pc-notes-16) appeared in search but its title and content weren't seen, so it isn't listed. Ableton help article not opened.
- Famous use: none found.
- Equipboard: not checked.

## History
- 2026-12-09 created and published by agent (batch 12A, thin shelves), requested by Gad; filed under Routing: the developer calls it a "virtual loopback MIDI cable" to "interconnect applications on Windows"; first MIDI tool on the shelf. Facts from tobias-erichsen.de (loopMIDI, software, about pages, loopMIDI tag archive) and YouTube oEmbed.
- 2026-12-09 images added (third-party YouTube frame from theretouchcontrolTV's installation tutorial) (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `bome-midi-translator-pro` (batch 13b): one claim no longer set it apart and was reworded minimally; the rest still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).
