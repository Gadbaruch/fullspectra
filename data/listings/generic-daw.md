---
schema_version: 14
name: "Generic DAW"
slug: generic-daw
developer: "Generic DAW project"
category: workstations/full-daws
platforms: [macOS, Windows, Linux]
platforms_note: "64-bit Windows and Linux, Macs with Apple silicon · hosts CLAP plug-ins"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0). Builds need a GitHub sign-in, or the nightly.link address in the README"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "Early software with no manual, no numbered releases and test builds to fetch from GitHub."
first_release: "2024-08"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Latest code change, 30 December 2026 (GitHub); there are no numbered releases"
added: 2026-12-30
keywords:
  - k: minimal
    why: "A playlist, a piano roll and a mixer, and little else yet."
  - k: linear
    why: "Clips sit on a left-to-right playlist above the mixer."
  - k: experimental
    why: "The makers call it early in development."
differentiators:
  - text: "Hosts CLAP plug-ins, the open format, so a plug-in needs a CLAP version to load."
  - text: "Every change to the code makes new test builds, in place of numbered releases."
  - text: "One swing setting moves the whole grid, on eighth or sixteenth notes."
  - text: "Written in Rust under GPL-3.0, with its audio graph, CLAP host and widgets as separate parts of the code."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-30
url: https://github.com/generic-daw/generic-daw
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/generic-daw/generic-daw
  - label: "Roadmap"
    url: https://github.com/orgs/generic-daw/projects/1
  - label: "Codeberg mirror"
    url: https://codeberg.org/generic-daw/generic-daw
images:
  - src: /images/tools/generic-daw/ui.webp
    alt: "Generic DAW: a file browser, a playlist full of audio and MIDI clips, and a mixer with many channels, all in blue"
    source: "Image: Generic DAW project"
    permission: "official GitHub repository, https://github.com/generic-daw/generic-daw, downloaded 2026-12-30"
demos: []
mentions:
  - outlet: "LinuxLinks"
    title: "Generic DAW – cross-platform digital audio workstation"
    url: https://www.linuxlinks.com/generic-daw-cross-platform-digital-audio-workstation/
    date: "2026-07"
    note: "Short entry with a feature list."
community: {"places": [{"type": "GitHub Discussions", "status": "official", "url": "https://github.com/generic-daw/generic-daw/discussions"}]}
used_by: []
---

## Summary
An open-source DAW at an early stage. You place audio and MIDI clips on a playlist, edit notes in a piano roll and mix on a channel strip mixer, with CLAP plug-ins for sounds and effects. For people who like to follow, test or help build a new DAW, not for work with a deadline.
