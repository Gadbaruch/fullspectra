---
schema_version: 13
name: "Schism Tracker"
slug: schism-tracker
developer: Schism Tracker contributors
developer_note: "Open-source project started by Storlek and Mrs. Brisby in the early 2000s; on GitHub under shared maintainership since 2016"
category: workstations/trackers
platforms: [Windows, macOS, Linux]
platforms_note: "Builds for Windows (32/64-bit, x86 and ARM), macOS (universal: Apple Silicon, Intel, PowerPC) and Linux x86_64; also OS/2, Wii, Wii U, original Xbox and Mac OS 9 · source builds on most platforms SDL supports"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source under the GPL-2.0"
licence: "GPL-2.0"
difficulty: advanced
difficulty_reason: "A keyboard-driven DOS-style tracker: fast once the Impulse Tracker key layout and effect commands are learned, but nothing is explained on screen."
first_release: "2003-07"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Release 20261102 (schismtracker.org). A heap out-of-bounds write in the .ult module loader (CVE-2026-112007) affects versions up to 20260524, per the Debian security tracker and a VulnCheck advisory seen in search results; update to a later release and avoid untrusted .ult files on older builds."
added: 2026-12-08
keywords:
  - k: vintage
    why: "Recreates Impulse Tracker's 1990s DOS screens, fonts and keyboard layout."
  - k: hands-on
    why: "Everything is typed: notes, instruments and effects go into the pattern grid straight from the computer keyboard."
  - k: minimal
    why: "A single text-mode window with no mixer, plugins or timeline beyond the pattern list."
differentiators:
  - text: "Reimplements Impulse Tracker's keyboard-driven DOS interface and aims to keep its 'finger feel', down to the screens and key commands."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, furnace, klystrack, lsdj, milkytracker, openmpt, radium, renoise, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Builds are offered for Wii, Wii U, the original Xbox, OS/2 and Mac OS 9 as well as Windows, macOS and Linux."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://schismtracker.org/
stores: []
links:
  - label: "Developer"
    url: https://schismtracker.org/
  - label: "Source code (GitHub)"
    url: https://github.com/schismtracker/schismtracker
  - label: "Releases"
    url: https://github.com/schismtracker/schismtracker/releases
  - label: "Wiki"
    url: https://github.com/schismtracker/schismtracker/wiki
  - label: "Issue tracker"
    url: https://github.com/schismtracker/schismtracker/issues
images:
  - src: /images/tools/schism-tracker/ui-1.webp
    alt: "Schism Tracker's Pattern Editor: song details at the top and nine channels of notes, instruments and effects in a beige DOS-style grid"
    source: "Image: Schism Tracker project"
    permission: "official site, https://schismtracker.org/screenie.png (screenshot linked from the README), downloaded 2026-12-08; not cropped; shows build 20160914"
demos:
  - title: "Impulse Tracker, Schism Tracker, Ableton Live Clips demo 2026-08-14"
    youtube_id: "pA8xrmHBdfQ"
    source: "LacklusterOfficial (YouTube)"
    official: false
  - title: "fm synthesis in schism tracker"
    youtube_id: "CHoPYYT1KT0"
    source: "anth (YouTube)"
    official: false
  - title: "Schism Tracker playing space_debris"
    youtube_id: "7WRACjssPVU"
    source: "Rye Salvador (YouTube)"
    official: false
  - title: "Schism Tracker playing Northern Sky by Chris Jarvis"
    youtube_id: "oEpo2K-aC48"
    source: "R3V1Z3 (YouTube)"
    official: false
  - title: "Music created from Windows XP sounds plus two drum loops - created in Schism Tracker"
    youtube_id: "ncYROGOOzbs"
    source: "WRAPUCH (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: unofficial
      url: https://discord.gg/ePJbKRdPCN
      note: "The #schismtracker channel in the TARC Discord server, which schismtracker.org calls the de facto channel"
    - type: IRC
      status: official
      url: https://libera.chat/
      note: "#schism on Libera.Chat"
    - type: GitHub Issues
      status: official
      url: https://github.com/schismtracker/schismtracker/issues
  channels: []
  sentiment: "Tracker users value it as a faithful, maintained Impulse Tracker on modern systems; no broad review coverage found."
used_by: []
---

## Summary
A free, open-source remake of Impulse Tracker, the 1990s DOS tracker, for modern computers and a surprising range of old consoles. You write music in a grid of patterns with the keyboard, using samples and instruments, and it saves and plays Impulse Tracker (.it) and other module formats through a modified ModPlug engine. It's for tracker musicians, chip and demoscene fans, and anyone who learned on Impulse Tracker and wants the same workflow today.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- CVE: CVE-2026-112007 (heap out-of-bounds write in fmt/ult.c, ULT loader) is described in the Debian security tracker and VulnCheck advisory as affecting versions through 20260524; neither page could be opened (security-tracker.debian.org blocked), and whether 20261102 contains the fix wasn't confirmed from a changelog. The Debian package tracker (per search) marked schism 2:20251014-1 for autoremoval from testing on 27 Jul 2026 over RC bug #1140901; whether it was actually removed couldn't be confirmed (tracker.debian.org blocked), so it isn't stated in the listing.
- First release: v0.031a in July 2003 per the man page (search results), "more of a player" at that point.
- Screenshot shows build 20160914; the interface is unchanged in style, but a current screenshot would be better.
- Discord: TARC's full name isn't given on schismtracker.org; the invite wasn't tested.
- Demos: no official channel. The LacklusterOfficial video may be by the electronic musician Lackluster; not treated as "used by" without reading the video description.
- Mentions: no reviews found in the usual outlets.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Trackers: the project calls itself "a free and open-source reimplementation of Impulse Tracker". Facts from schismtracker.org, the GitHub README and COPYING (via raw.githubusercontent.com) and search results; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `klystrack` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) LSDj (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `deflemask` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
