---
schema_version: 13
name: Renardo
slug: renardo
developer: Elie Gavoty and contributors
developer_note: "Maintained fork of FoxDot, the Python live-coding environment created by Ryan Kirkbride"
category: code/live-coding
platforms: [macOS, Windows, Linux]
platforms_note: "Python 3.9+ (pip install renardo) · sound through SuperCollider, or drives REAPER, Ableton Live (with Link) and MIDI gear · web interface, optional Electron desktop app"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "FoxDot-style syntax is short and readable and there are built-in tutorials, but setup involves Python and SuperCollider."
first_release: "2023"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "1.0 alpha (v1.0.0a1, 28 May 2025); commits through Oct 2026 (GitHub)"
added: 2026-12-07
differentiators:
  - text: "A maintained fork of FoxDot for live coding in Python."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, sardine, sonic-pi, strudel, tidalcycles, musico-3, clavier-36]
  - text: "Can drive REAPER, Ableton Live and MIDI gear as well as SuperCollider."
    vs: *peers
keywords:
  - k: live
    why: "Players are started, changed and stopped from code during a performance."
  - k: high-level
    why: "One line like p1 >> play(\"x-o-\") gives a drum pattern."
  - k: generative
    why: "Pattern objects and random sequences for algorithmic composition."
  - k: playful
    why: "Pitched by the developer as fun Python music for newcomers to algorave."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://renardo.org/
stores: []
links:
  - label: Developer
    url: https://renardo.org/
  - label: Source code (GitHub)
    url: https://github.com/e-lie/renardo
images:
  - src: /images/tools/renardo/logo.webp
    alt: "Renardo fox logo"
    source: "Image: Renardo"
    permission: "official repo, https://github.com/e-lie/renardo (src/renardo/foxdot_editor/img/deskicon.png, the app icon), downloaded 2026-12-07"
demos:
  - title: "Renardo+OpenFrameworks Session"
    youtube_id: "5MEeiTC9ZqQ"
    source: "nkz (YouTube)"
    official: false
  - title: "MidiMapping in FoxDot/Renardo"
    youtube_id: "bwcGKjxsMmU"
    source: "Ctrl Return (YouTube)"
    official: false
  - title: "Live Coding Pop Music with Python and SuperCollider (FoxDot, the original)"
    youtube_id: "xXNB1BbKY8A"
    source: "Ryan Kirkbride (YouTube)"
    official: false
  - title: "FoxDot: Moisés Guimarães | PyJam | PyLadiesCon 2026"
    youtube_id: "MbJkEXsp7_c"
    source: "PyLadies (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Valdivia, Chile to Tampere, Finland, a livecoding Solstice is on right now"
    url: https://cdm.link/2023/12/solstice-2023
    date: "2023-12"
    note: "Event roundup that includes a FoxDot set (the code base Renardo continues)."
community:
  places:
    - type: Telegram
      status: official
      note: "README mentions a FoxDot / Renardo Telegram channel; no link found on the site"
    - type: GitHub Issues
      status: official
      url: https://github.com/e-lie/renardo/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A maintained fork of FoxDot for live coding music in Python. Short lines of code start players that loop drum patterns, bass lines and melodies, which you then reshape while they run; sound comes from SuperCollider, or Renardo can drive REAPER, Ableton Live and MIDI gear. A 1.0 rewrite with a web interface is in alpha.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Status: 1.0 is alpha and the README says a deep refactor is under way; reality_confidence set to medium.
- Two of the demos show FoxDot (the parent project), titled as such. No independent Renardo coverage found; the only mention is about FoxDot.
- Licence: GPL-3.0 per README (GitHub licence detection shows NOASSERTION).
- Images: the official app icon (code-tool rule: no official editor screenshot found).
- Should FoxDot itself get a listing? Original repo looks unmaintained; Renardo seemed the better pick.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the README calls it a "Live coding environment for Python".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official app icon added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
