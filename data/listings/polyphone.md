---
schema_version: 14
name: "Polyphone"
slug: polyphone
developer: "Davy Triponney"
category: instruments/sample-based/samplers
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 12+ (Apple Silicon and Intel), 64-bit Windows, Linux on x64 and ARM, Raspberry Pi · the macOS plug-ins are not notarized and may need a Terminal command"
formats: [Standalone, VST3, AU, CLAP, LV2]
price_usd: 0
price_model: open-source
price_note: "The editor and the plug-in are free; open source (GPL-3.0). An optional one-time $10 Premium account on the site adds unlimited soundfont downloads"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Opening and playing soundfonts is easy; building one means learning about key ranges, loops and envelopes."
first_release: "2013-01"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 2.7.4, 14 Dec 2026 (GitHub releases)"
added: 2026-12-16
peers_checked: 2026-12-22
keywords:
  - k: detailed
    why: "Every parameter of every sample, instrument and preset is in editable tables."
  - k: automatic
    why: "More than 30 tools loop, trim, map and tune samples in bulk."
  - k: visual
    why: "Waveforms, ranges and envelopes are edited as graphics, and harmonics shown as a colour map."
differentiators:
  - text: "Edits and saves the soundfont file itself: SF2, SF3, SFZ and DLS in and out, so it also converts between them."
  - text: "The Timbre page shows the level of each harmonic on every key, to find and correct jumps between neighbouring samples."
  - text: "More than 200 historical and world tunings, or your own set note by note, in the editor and its companion plug-in."
  - text: "A built-in MCP server, off by default, lets an AI assistant browse and edit the open soundfont."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-16
url: https://www.polyphone.io/en/software
stores: []
links:
  - {label: "Developer", url: "https://www.polyphone.io/"}
  - {label: "Plug-in", url: "https://www.polyphone.io/software/plugin"}
  - {label: "Manual", url: "https://www.polyphone.io/documentation"}
  - {label: "Soundfont library", url: "https://www.polyphone.io/soundfonts"}
  - {label: "Source code (GitHub)", url: "https://github.com/davy7125/polyphone"}
images:
  - src: /images/tools/polyphone/screen-1.webp
    alt: "Polyphone sample editor: a list of samples, a blue waveform with its loop, and tuning analysis below"
    source: "Image: Polyphone"
    permission: "official repo, https://github.com/davy7125/polyphone (screenshots/SampleConfiguration.png), downloaded 2026-12-16"
  - src: /images/tools/polyphone/screen-2.webp
    alt: "Polyphone Timbre page: a red and blue grid of harmonics per key for a clarinet, with correction tools"
    source: "Image: Polyphone"
    permission: "official repo, https://github.com/davy7125/polyphone (screenshots/TimbreView.png), downloaded 2026-12-16"
  - src: /images/tools/polyphone/screen-3.webp
    alt: "Polyphone plug-in: preset list, temperament, envelope, reverb and chorus controls above a keyboard"
    source: "Image: Polyphone"
    permission: "official repo, https://github.com/davy7125/polyphone (screenshots/Plugin.png), downloaded 2026-12-16"
demos:
  - {title: "Turn ANY Sound into a Custom MIDI Instrument (Fast & Free)", youtube_id: "u_mlqcQgiwA", source: "Simphony (YouTube)", official: false}
  - {title: "Making your own custom sound font using Polyphone!", youtube_id: "S70oNif09ns", source: "Azakaela (YouTube)", official: false}
  - {title: "how to make a soundfont sf2 with Polyphone software", youtube_id: "lLX2AsoDB7U", source: "Arya Production (YouTube)", official: false}
  - {title: "Polyphone - Création d'une petite banque de sons SF2", youtube_id: "EKUbFAlzYgg", source: "Mayumi YAMANAKA (YouTube)", official: false}
mentions:
  - outlet: "LinuxLinks"
    title: "Polyphone – powerful SoundFont editor"
    url: https://www.linuxlinks.com/polyphone-powerful-soundfont-editor/
    date: "2026-08"
    note: "Overview of the editing views, the soundfont explorer and the link to the online library."
community:
  places:
    - {type: Forum, status: official, url: "https://www.polyphone.io/forum"}
    - {type: GitHub Issues, status: official, url: "https://github.com/davy7125/polyphone/issues"}
  channels: []
used_by: []
---

## Summary
A free editor that turns recordings into soundfonts, the files that hold a sampled instrument. You import samples, spread them over the keyboard, set loops and envelopes, then play the result in the app or in a DAW with the companion plug-in. It's for people who build sampled instruments, and for anyone who wants to look inside existing ones.
