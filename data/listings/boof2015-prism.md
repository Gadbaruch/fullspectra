---
schema_version: 14
name: Prism
slug: boof2015-prism
developer: Boof2015
category: utilities/metering-analysis
platforms:
- macOS
- Windows
- Linux
platforms_note: Intel and Apple silicon Macs, 64-bit Windows, Linux on x64 and ARM · capturing a Mac’s own output needs macOS 14.2+ · the plug-ins are AU on Mac only
formats:
- VST3
- AU
- CLAP
- Standalone
price_usd: 0
price_model: open-source
price_note: Free and open source (GPL-3.0)
difficulty: beginner
difficulty_reason: Open it and it shows what is playing; the deeper settings can wait.
first_release: 2026-04
first_release_confidence: high
last_update: 2026-12
last_update_note: v0.5.0, 11 December 2026 (GitHub releases); its files are still named beta
added: &id001 2027-01-01
peers_checked: 2027-01-02
keywords:
- k: visual
  why: Eight scopes and meters you arrange into a rack.
- k: real-time
  why: Draws whatever your computer is playing as it plays.
- k: detailed
  why: Frequency, level and pitch can be read straight off the display.
differentiators:
- text: Meters everything your computer plays, from a browser or music app too, not only a track in a DAW.
- text: Scopes can be resized, popped out into windows or docked along the edge of the screen.
- text: A small Bridge plug-in sends one DAW track to the desktop app, so the meters stay outside the session.
- text: Also runs in a terminal window, for a light text-based view.
tags:
- open-source
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://astramusic.dev/prism
stores: []
links:
- label: Developer
  url: https://astramusic.dev/prism
- label: Source code (GitHub)
  url: https://github.com/Boof2015/prism
- label: Downloads
  url: https://github.com/Boof2015/prism/releases
- label: itch.io page
  url: https://boof2015.itch.io/prism
images:
- src: /images/tools/boof2015-prism/ui-1.webp
  alt: 'Prism: a dark rack with a red spectrum, spectrogram, waveform, loudness bars, oscilloscope, vectorscope and VU needle'
  source: 'Image: Boof2015'
  permission: official source, https://github.com/Boof2015/prism, downloaded 2027-01-01
demos: []
mentions: []
community:
  places:
  - type: GitHub issues
    status: official
    url: https://github.com/Boof2015/prism/issues
used_by: []
---

## Summary
Prism is a rack of scopes and meters: spectrum, oscilloscope, vectorscope, waterfall, spectrogram, VU, loudness and waveform. It watches your computer’s sound or an input, and each scope also comes as a plug-in. For anyone who wants to see levels and tone while mixing or just listening.
