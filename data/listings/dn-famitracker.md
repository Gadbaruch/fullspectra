---
schema_version: 13
name: "Dn-FamiTracker"
slug: dn-famitracker
developer: Dn-Programming-Core-Management
developer_note: "D.P.C.M., the open-source group that continues the 0CC-FamiTracker fork"
category: workstations/trackers
platforms: [Windows]
platforms_note: "Windows · runs on macOS and Linux through Wine (not an official build)"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPLv3 or later)"
difficulty: advanced
difficulty_reason: "A hex-style tracker for the NES sound chip and its expansions; the effect commands and chip limits take study."
first_release: "2020-08"
first_release_confidence: high
last_update: "2026-05"
last_update_note: "Dn0.5.3 released 25 May 2026 (GitHub releases); unreleased changes dated 8 Dec 2026 in the changelog; first release Dn0.1.0 on 5 Aug 2020"
added: 2026-12-09
differentiators:
  - text: "Writes only for the NES/Famicom: the 2A03 chip plus the VRC6, VRC7, MMC5, FDS, N163 and Sunsoft 5B expansion chips."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, deflemask, furnace, klystrack, lsdj, milkytracker, openmpt, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Exports NSF, NSF 2.0 and NSFe files that play in NES music players and on real hardware, plus a WAV per channel."
    vs: *peers
  - text: "A maintained fork of 0CC-FamiTracker (itself derived from FamiTracker) that adds OPLL-as-VRC7, new effect commands and full text import and export."
    vs: *peers
keywords:
  - k: chiptune
    why: "Made for NES/Famicom music, within the real chip's channel and sound limits."
  - k: hardware-like
    why: "Its exports play back on the original console and in NSF players."
  - k: low-level
    why: "Notes, volumes, instruments and hex effect commands are entered row by row for each chip channel."
  - k: lightweight
    why: "A small Windows program with no plug-ins or sample libraries to install."
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/Dn-Programming-Core-Management/Dn-FamiTracker
licence: "GPL-3.0-or-later"
stores: []
links:
  - label: "GitHub"
    url: https://github.com/Dn-Programming-Core-Management/Dn-FamiTracker
  - label: "Help"
    url: https://dn-programming-core-management.github.io/Dn-help/hlp/main_index.htm
images:
  - src: /images/tools/dn-famitracker/ui-1.webp
    alt: "Dn-FamiTracker main window: pattern editor with 2A03 and Namco 163 channels, instrument list and frame list"
    source: "Image: controlleronahanger (YouTube video frame)"
    permission: "third-party video frame, https://www.youtube.com/watch?v=yUhnqKu8E4o (controlleronahanger), cropped to the interface, downloaded 2026-12-09; the official help shows only small dialogs, not the main window; credited per image policy, removed on request"
  - src: /images/tools/dn-famitracker/ui-2.webp
    alt: "Dn-FamiTracker DPCM sample editor dialog with a sample waveform and pitch and play controls"
    source: "Image: Dn-Programming-Core-Management"
    permission: "official help, https://dn-programming-core-management.github.io/Dn-help/hlp/dpcm_editor.htm (img/dpcm_editor.png), downloaded 2026-12-09; not cropped"
demos:
  - title: "At First (DN-Famitracker 3xN163 Original)"
    youtube_id: "yUhnqKu8E4o"
    source: "controlleronahanger (YouTube)"
    official: false
  - title: "【2A03+VRC7+FDS+MMC5+N163】 Battle 1【Dn-FamiTracker Original Song】"
    youtube_id: "aa41kbCURjs"
    source: "蒲山(Kabayama) (YouTube)"
    official: false
  - title: "Super Mario World - Underwater/Swimming (SMB3 Style) [Dn-FamiTracker, MMC5]"
    youtube_id: "mVARRtW296U"
    source: "GP8BIT (YouTube)"
    official: false
  - title: "Green Hill Zone - Sonic the Hedgehog - Dn-Famitracker (2A03 only)"
    youtube_id: "Hcm9rFURHWU"
    source: "LandisSeralian (YouTube)"
    official: false
  - title: "Primera vez usando Dn-FamiTracker (2A03 NES)"
    youtube_id: "UOBe3DekVN8"
    source: "N-Mux Corrscope (YouTube, Spanish)"
    official: false
  - title: "TUTORIAL: Adding .ftm FamiTracker Music into Mega Man 2 (NES)"
    youtube_id: "TFUid3IjN3M"
    source: "CousinCatnip (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: unofficial
      url: https://discord.gg/3fBEEyKfMn
      note: "FamiTracker.org community server (found via search; not linked from the README)"
    - type: GitHub issues
      status: official
      url: https://github.com/Dn-Programming-Core-Management/Dn-FamiTracker/issues
  channels: []
used_by: []
---

## Summary
A free, open-source tracker for writing NES and Famicom music. Songs are typed into a vertical pattern grid, one column per sound channel of the console's 2A03 chip, and can add the extra channels of Famicom expansion chips such as the VRC6, VRC7, FDS, MMC5, Namco 163 and Sunsoft 5B. It exports NSF files that play on real hardware and in game-music players, plus WAV audio, and accepts MIDI input. It's for chiptune musicians and homebrew game developers on Windows who want the classic FamiTracker way of working in a version that is still updated.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- retro (not in the Feels list)

## Missing / to check
- No press coverage read directly; Battle of the Bits has a Lyceum page (https://battleofthebits.com/lyceum/View/Dn-FamiTracker), seen only in search results.
- Whether the FamiTracker.org Discord is run by the D.P.C.M. team: not confirmed (marked unofficial).
- Whether it opens FamiTracker (.ftm) and 0CC modules: expected for a fork, but not stated in the README; not claimed.
- The project adopted a no-LLM-generated-content policy in Dn0.5.3 (contributions); not relevant to users but noted.
- Official images: the help pages show only dialogs; the main window image is a third-party video frame.
- No sourced famous use found.

## History
- 2026-12-09 created and published by agent (batch 15B), requested by Gad; filed under Workstations › Trackers: the README describes it as a fork of 0CC-FamiTracker, a tracker for the NES/Famicom 2A03 and expansion chips. Facts from the GitHub repo (README, releases, changelog), the official help site, search results and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
