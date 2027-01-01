---
schema_version: 14
name: Blokkily
slug: blokkily
developer: Andrew K. Fader
category: workstations/new-experimental
platforms:
- macOS
- Windows
- Linux
platforms_note: Linux is the main platform (built on Arch; needs Qt 6 and audio libraries from your system) · macOS (Intel and Apple silicon) and 64-bit Windows · the Mac app isn’t notarized, so macOS blocks the first launch
formats:
- Standalone
price_usd: 0
price_model: free
price_note: Free for personal, non-commercial or evaluation use; the code is public
difficulty: advanced
difficulty_reason: A dense single window, with limits the maker lists openly.
first_release: 2026-10
first_release_confidence: high
last_update: 2026-12
last_update_note: v0.4.3, 14 December 2026 (GitHub releases)
added: &id001 2027-01-01
peers_checked: 2027-01-01
keywords:
- k: experimental
  why: The maker calls it experimental, and it changes fast.
- k: loop-based
  why: Songs are built from short patterns placed on a timeline.
- k: detailed
  why: Each step can have its own chance, repeats, timing and plug-in settings.
differentiators:
- text: The same pattern is open as a tracker, a piano roll and a step grid at once.
- text: Writes staff notation too, with lyrics in any script, and imports and exports MusicXML.
- text: AI agents can run the open app through an MCP bridge, and measure the loudness of what they made.
- text: Exports an oscilloscope video with a trace for every track, as well as audio, stems and DAWproject files.
tags:
- experimental
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: *id001
url: https://github.com/andrewfader/blokkily
stores: []
links:
- label: Developer (GitHub)
  url: https://github.com/andrewfader/blokkily
- label: Downloads
  url: https://github.com/andrewfader/blokkily/releases
- label: Usage guide
  url: https://github.com/andrewfader/blokkily/blob/main/docs/usage.md
- label: Known limits
  url: https://github.com/andrewfader/blokkily/blob/main/docs/limitations.md
images:
- src: /images/tools/blokkily/ui-1.webp
  alt: 'Blokkily: one dark window with arrangement, step grid, tracker, piano roll, plug-in list and mixer'
  source: 'Image: Andrew K. Fader'
  permission: official source, https://github.com/andrewfader/blokkily, downloaded 2027-01-01
- src: /images/tools/blokkily/ui-2.webp
  alt: 'Blokkily’s score view: a melody on a staff with Hebrew lyrics under the notes'
  source: 'Image: Andrew K. Fader'
  permission: official source, https://github.com/andrewfader/blokkily, downloaded 2027-01-01
demos:
- title: Demo of Blokkily, a pattern-based DAW, Claude making a funky chiptune using MCP.
  youtube_id: _mbjwN5OBEg
  source: AF (YouTube)
  official: true
mentions:
- outlet: Hacker News
  title: 'Show HN: An experimental pattern-first DAW that supports MCP'
  url: https://news.ycombinator.com/item?id=50064438
  date: 2026-10
  note: The maker’s own launch post, with a discussion of about 40 comments.
community:
  places:
  - type: GitHub Discussions
    status: official
    url: https://github.com/andrewfader/blokkily/discussions
  - type: GitHub issues
    status: official
    url: https://github.com/andrewfader/blokkily/issues
used_by: []
---

## Summary
Blokkily is a DAW built around patterns. You write one in a tracker, piano roll, step grid or score, then arrange patterns and audio across tracks. It loads CLAP, VST3, LV2 and SoundFont instruments. It’s for people who like trying unfinished ideas, not for a deadline.
