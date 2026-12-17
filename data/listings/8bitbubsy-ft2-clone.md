---
schema_version: 14
name: "Fasttracker II clone (ft2-clone)"
slug: 8bitbubsy-ft2-clone
developer: 8bitbubsy
developer_note: "Olav Sørensen, who also makes the ProTracker 2 clone; releases on 16-bits.org"
category: workstations/trackers
platforms: [Windows, macOS, Linux]
platforms_note: "Windows 7 SP1 and later (64-bit, plus a 32-bit build), macOS 10.11 and later (Intel and Apple silicon) · Linux: 64-bit packages linked from the download page, community packages (Repology) or compile from source; the author doesn't support Linux builds · written in C with SDL 2 · standalone app"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download on 16-bits.org; donations accepted · source on GitHub"
licence: "BSD-3-Clause"
difficulty: advanced
difficulty_reason: "A faithful copy of a 1990s DOS tracker: hexadecimal pattern editing, effect commands and keyboard shortcuts you need to learn, with no modern onboarding."
first_release: "2016"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "v2.31, 12 Dec 2026 (16-bits.org changelog); several releases a month in Oct–Nov 2026. First stable v1.00 was 25 Sep 2019; the release year 2016 is from the licence's copyright line."
added: 2026-12-09
differentiators:
  - text: "Recreates the MS-DOS FastTracker II screen for screen, with its XM replayer ported directly from the original FT2 source code."
  - text: "Its mixer offers cubic-spline and 8- or 16-point windowed-sinc interpolation, and it loads AIFF, FLAC, OGG, MP3 and SNES BRR samples."
  - text: "Released often: six versions, 2.25 to 2.30, came out between 2 October and 30 November 2026."
peers_checked: 2026-12-17
keywords:
  - k: vintage
    why: "Looks and behaves like the 1990s DOS tracker, down to its fonts, buttons and key commands."
  - k: low-level
    why: "Notes, instruments and effects are typed as hexadecimal values in a pattern grid."
  - k: lightweight
    why: "A small standalone C/SDL program, downloaded as a zip, with no plug-in hosting."
  - k: hands-on
    why: "Driven mostly from the computer keyboard, with live recording into patterns."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://16-bits.org/ft2.php
stores: []
links:
  - label: "Developer (downloads)"
    url: https://16-bits.org/ft2.php
  - label: "Source (GitHub)"
    url: https://github.com/8bitbubsy/ft2-clone
  - label: "Changelog"
    url: https://16-bits.org/ft2-clone-changelog.txt
  - label: "Linux packages (Repology)"
    url: https://repology.org/project/fasttracker2/versions
images:
  - src: /images/tools/8bitbubsy-ft2-clone/ui-1.webp
    alt: "Fasttracker II clone playing a module: instrument list, channel scopes and a 14-channel pattern editor in the classic blue FT2 interface"
    source: "Image: Olav Sørensen (8bitbubsy)"
    permission: "official GitHub README, https://github.com/8bitbubsy/ft2-clone (ft2-clone-3.png on 16-bits.org), downloaded 2026-12-09; not cropped; screenshot shows v1.07, the interface is unchanged in v2.30"
  - src: /images/tools/8bitbubsy-ft2-clone/ui-2.webp
    alt: "Fasttracker II clone sample editor with a yellow waveform, loop range and the editing buttons below"
    source: "Image: Olav Sørensen (8bitbubsy)"
    permission: "official GitHub README, https://github.com/8bitbubsy/ft2-clone (ft2-clone-4.png on 16-bits.org), downloaded 2026-12-09; not cropped; screenshot shows v1.07"
demos: []
mentions:
  - outlet: LinuxLinks
    title: "ft2-clone - Fasttracker II music tracker"
    url: https://www.linuxlinks.com/ft2-clone-fasttracker-ii-music-tracker/
    note: "Overview of the clone, its BSD licence and its additions over the DOS original."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/VxVYXMJZ9G
      note: "Linked from 16-bits.org"
    - type: Issue tracker
      status: official
      url: https://github.com/8bitbubsy/ft2-clone/issues
  channels: []
used_by: []
---

## Summary
A free, open-source recreation of Fasttracker II, the classic MS-DOS tracker, for Windows, macOS and Linux. You write music in the classic way: notes, instruments and effects typed into vertical patterns, with instrument and sample editors and XM, MOD and S3M module support. The playback engine is ported from the original FT2 source for accurate XM playback, and it adds modern touches such as better interpolation, more sample formats, drag and drop and a Trim tool. It's for tracker musicians and demoscene fans who learned on FT2 or want its exact workflow today.
