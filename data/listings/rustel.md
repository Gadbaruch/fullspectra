---
schema_version: 14
name: "Rustel"
slug: rustel
developer: "TZFM"
category: code/live-coding
platforms: [macOS, Windows, Linux, Web]
platforms_note: "macOS on Apple silicon and Intel · Windows 10 or later (x86_64) · Linux x86_64 with glibc 2.39 or later, and ARM64 · the browser version is a beta"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (AGPL-3.0), installed from the developer’s site, 24 Dec 2026"
licence: "AGPL-3.0"
difficulty: advanced
difficulty_reason: "You work in a terminal and write patterns as code; knowing Strudel or Tidal helps."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "Version 0.1.13, 3 Dec 2026 (GitHub releases)"
added: 2026-12-24
peers_checked: 2026-12-30
keywords:
  - k: "live"
    why: "Change a pattern and it updates while the music plays."
  - k: "loop-based"
    why: "Music is written as repeating patterns."
  - k: "audiovisual"
    why: "Draws scopes, a piano roll and Hydra visuals with the code."
  - k: "lightweight"
    why: "One program in a terminal, with no browser or server."
differentiators:
  - text: "Runs patterns written for Strudel natively in a terminal, with a built-in editor, mixer, piano roll and scope."
  - text: "Plays Strudel, Tidal and Mondo code, plus experimental SuperCollider, and can switch between them in one set."
  - text: "Hosts VST3 instruments and effects from inside a pattern, and syncs over Ableton Link and MIDI clock."
  - text: "Keeps a history of each session and exports WAV, MP3 and stems."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-24
url: https://rustel.cc/
stores: []
links:
  - label: "Developer"
    url: "https://rustel.cc/"
  - label: "GitHub"
    url: "https://github.com/tzfm/rustel"
  - label: "Browser version (beta)"
    url: "https://app.rustel.cc/"
  - label: "Strudel compatibility"
    url: "https://github.com/tzfm/rustel/blob/main/docs/compatibility.md"
images:
  - src: "/images/tools/rustel/studio.webp"
    alt: "Rustel Studio in a terminal: three lines of pattern code with a scope, a piano roll and a spectrum drawn under them"
    source: "Image: TZFM"
    permission: "official site, https://rustel.cc/, frame from the studio video, 2026-12-24"
  - src: "/images/tools/rustel/browser.webp"
    alt: "Rustel’s browser beta: a two-line pattern in the editor, with play controls above and a level meter below"
    source: "Image: TZFM"
    permission: "official web app, https://app.rustel.cc/, our screenshot, 2026-12-24"
demos: []
mentions:
  - outlet: "LinuxLinks"
    title: "rustel – live-code music in your terminal"
    url: "https://www.linuxlinks.com/rustel-live-code-music-terminal/"
    date: "2026-11"
    note: "Overview of the terminal studio, editor workflow and features."
community:
  places:
    - {type: "Discord", status: "official", url: "https://discord.gg/C8kAUU48gR"}
used_by: []
---

## Summary
Rustel is a live-coding program that plays Strudel patterns in a terminal instead of a web page. You write patterns in its Studio or your own editor, and the sound follows as you change them. It’s for live coders who already use Strudel or TidalCycles and want a native program with plug-ins and MIDI.
