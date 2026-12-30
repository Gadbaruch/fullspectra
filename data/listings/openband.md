---
schema_version: 14
name: "OpenBand"
slug: openband
developer: "iltempe and contributors"
category: workstations/browser-daws
platforms: [Web, macOS, Windows, Linux]
platforms_note: "Runs in Chrome, Edge or Safari and installs as an offline app · desktop app for macOS 11+, Windows 10+ and Linux, not signed yet, so the system warns on first opening · VST3, AU and CLAP plug-ins load in the desktop app only"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT), no account · AI services such as ElevenLabs Music or Claude need your own account or key; built-in tools and local models don’t"
difficulty: beginner
difficulty_reason: "Starts from a random loop, a hummed idea or an example song, with a short tour; code, plug-ins and AI connections go deeper."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "v0.7.29, 19 Dec 2026 (GitHub releases)"
added: 2026-12-26
peers_checked: 2026-12-30
keywords:
  - k: linear
    why: "Tracks on a timeline with a piano roll, mixer and automation."
  - k: generative
    why: "Built-in tools write parts, suggest the next bar and arrange a loop into a song."
  - k: collaborative
    why: "Share a link and edit the same song live."
  - k: experimental
    why: "Songs can be written as code that changes while it plays."
differentiators:
  - text: "An AI app you already use, such as Claude or ChatGPT, can work the studio itself: write, mix and undo, over the open MCP standard."
  - text: "Write a whole song as a few lines of code, one part per line; each line becomes an editable track and changes land on the next bar."
  - text: "The desktop version loads the CLAP, VST3 and Audio Unit plug-ins on your computer, each in its own process."
  - text: "Songs have versions and branches, as code does in git, that you can compare and merge."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-26
url: https://www.openband.it/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://www.openband.it/
  - label: "Open the studio"
    url: https://iltempe.github.io/openband/
  - label: "Source code"
    url: https://github.com/iltempe/openband
images:
  - src: /images/tools/openband/mixer.webp
    alt: "OpenBand: a sound library beside a timeline with drum, bass, piano and pad tracks, and a mixer below"
    source: "Image: OpenBand"
    permission: "official GitHub repository (MIT), https://github.com/iltempe/openband/blob/main/docs/mixer.png, downloaded 2026-12-26"
  - src: /images/tools/openband/song-code.webp
    alt: "OpenBand’s Code tab: a song written in a few lines under the tracks it created"
    source: "Image: OpenBand"
    permission: "official GitHub repository (MIT), https://github.com/iltempe/openband/blob/main/docs/song-code.png, downloaded 2026-12-26"
demos: []
mentions: []
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/iltempe/openband/issues
      note: "Issues: ideas, votes and bug reports"
  channels: []
used_by: []
---

## Summary
A music studio that opens in a browser tab, laid out like a simple desktop DAW: a sound library, tracks, a piano roll, a mixer and effects. You can play and record by hand, write the song as code, or let a connected AI assistant do steps you can undo. For beginners sketching songs, and for coders and AI tinkerers.
