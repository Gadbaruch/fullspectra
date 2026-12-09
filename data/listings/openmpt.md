---
schema_version: 13
name: "OpenMPT"
slug: openmpt
developer: OpenMPT developers
developer_note: "Open-source continuation of Olivier Lapicque's ModPlug Tracker"
category: workstations/trackers
platforms: [Windows]
platforms_note: "Windows (runs under Wine elsewhere; not checked) · hosts VST plug-ins, ASIO output · libopenmpt playback library is cross-platform"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (BSD-3-Clause)"
difficulty: advanced
difficulty_reason: "Classic tracker workflow with hex effect commands; a native Windows UI helps, but trackers take practice."
first_release: "2004"
first_release_confidence: low
last_update: "2026-10"
last_update_note: "OpenMPT 1.32.12.00 (31 Oct 2026, openmpt.org)"
added: 2026-12-07
keywords:
  - k: vintage
    why: "Keeps the classic 1990s module formats and their workflow alive."
  - k: chiptune
    why: "Writes and plays the classic MOD/XM/IT/S3M module formats of the demoscene."
  - k: experimental
    why: "Popular for breakcore and other sample-chopping styles."
differentiators:
  - text: "A Windows tracker based on ModPlug, with VST hosting and ASIO."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, furnace, klystrack, lsdj, milkytracker, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Edits Impulse, FastTracker and ProTracker formats."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://openmpt.org/
licence: "BSD-3-Clause"
stores: []
links:
  - label: "Developer"
    url: https://openmpt.org/
  - label: "Source code"
    url: https://github.com/OpenMPT/openmpt
images:
  - src: /images/tools/openmpt/ui-1.webp
    alt: "OpenMPT windows with pattern editor and sample list"
    source: "Image: OpenMPT developers"
    permission: "official site, https://openmpt.org/ (img/shots/screenshots.jpg), downloaded 2026-12-07"
demos:
  - title: "OpenMPT: the basics, and how to use trackers"
    youtube_id: "6IxSL1zrLDo"
    source: "Miro (YouTube)"
    official: false
  - title: "Beginner's Guide to OpenMPT Tracker — OpenMPT In A Nutshell (Tutorial Series #2)"
    youtube_id: "QofTXHmYlo8"
    source: "martin81bayern (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Forum
      status: official
      note: "Community page on openmpt.org; URL not recorded"
  channels: []
used_by: []
---

## Summary
A free, open-source tracker for Windows, based on the original ModPlug Tracker. It edits classic module formats (Impulse Tracker, FastTracker, ProTracker) as well as its own, and adds VST plug-in hosting and ASIO audio. It's a common starting point for people learning trackers.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- first_release: ModPlug Tracker dates to the late 1990s; OpenMPT became open source around 2004. Not verified.
- Image is small (300 px); larger screenshots are on openmpt.org.
- Mentions: none added in this pass; look for independent reviews (CDM, MusicRadar, SOS).
- Used by: none found. Reddit not checked (blocked for the research tools).

## History
- 2026-12-07 draft created by agent (DAW shelves batch), requested by Gad; filed under New & experimental: openmpt.org calls it "a popular tracker software for Windows"
- 2026-12-07 image from openmpt.org; demos oEmbed-checked
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 chiptune joined the shared Feels list (Gad); pending note removed.
- 2026-12-07 moved to the new Trackers shelf (was workstations/new-experimental, Gad); `tracker` is the shelf now, not a keyword, replaced with `vintage` from the listing's own text.
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 6 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `klystrack` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) LSDj (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `deflemask` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
