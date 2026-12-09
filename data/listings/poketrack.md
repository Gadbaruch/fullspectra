---
schema_version: 13
name: "PokeTrack"
slug: poketrack
developer: David Konsumer
developer_note: "GitHub user konsumer; Steam names Konsumer as developer and Notnull Games as publisher"
category: workstations/trackers
platforms: [Windows, macOS, Linux, Web]
platforms_note: "Windows, macOS and Linux desktops (x86_64 and arm64 Linux builds, including Linux handheld consoles and Steam Deck) via GitHub releases or Steam; a free browser version with an on-screen gamepad for phones"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (zlib licence): builds on GitHub and a browser version on the developer's page. The $4.99 Steam version adds one-click install and automatic updates and supports development."
licence: "zlib"
difficulty: advanced
difficulty_reason: "A tracker driven by button-plus-direction combinations; the developer admits it may seem inscrutable at first until the scheme becomes muscle memory."
first_release: "2026-06"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "v0.7.20, 25 Nov 2026 (GitHub release). Repo created 5 Jun 2026, first demo videos 6 Jun 2026; Steam release 14 Sep 2026."
added: 2026-12-09
differentiators:
  - text: "Built for joystick input first: most actions are one button plus a direction, so a whole song can be tracked on a gamepad or handheld."
    vs: &peers [1oogames-lovely-composer, 8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, famistudio, furnace, klystrack, lsdj, milkytracker, openmpt, oxide-tracker, pata-tracker, plynth, radium, renoise, schism-tracker, sunvox, wavetracker]
  - text: "Loads its own WCLAP and CLAP plugins, which can be written in any language that compiles to WebAssembly, including Pure Data."
    vs: *peers
  - text: "Open source (zlib), with free builds for desktop and ARM handhelds, a browser version with a touch gamepad, and a $4.99 Steam edition."
    vs: *peers
keywords:
  - k: low-level
    why: "Notes, velocities, instruments and effect values are typed into hex pattern columns."
  - k: lightweight
    why: "Needs 512 MB of RAM and runs on Linux handheld consoles."
  - k: minimal
    why: "A text-only screen in four pages (song, pattern, instrument, menu) with simple sample instruments by design."
  - k: hands-on
    why: "Played from a gamepad's buttons and stick rather than a mouse."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://konsumer.js.org/poketrack/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/5043200/PokeTrack/
links:
  - label: "Developer page"
    url: https://konsumer.js.org/poketrack/
  - label: "Play in the browser (free)"
    url: https://konsumer.js.org/poketrack/web.html
  - label: "GitHub (source and releases)"
    url: https://github.com/konsumer/poketrack
  - label: "Video tutorials (YouTube playlist)"
    url: https://www.youtube.com/playlist?list=PLDE2Ywpu1J__p2yBXrMOoKCgtIYQgfGo7
images:
  - src: /images/tools/poketrack/ui-1.webp
    alt: "PokeTrack pattern editor: three channel columns of notes, velocities, instruments and effect values on a dark screen"
    source: "Image: David Konsumer"
    permission: "official store page, https://store.steampowered.com/app/5043200/PokeTrack/ (screenshot), downloaded 2026-12-09; not cropped"
  - src: /images/tools/poketrack/ui-2.webp
    alt: "PokeTrack instrument page: a slot list with oscillator and filter units, filter mode, cutoff and resonance settings"
    source: "Image: David Konsumer"
    permission: "official store page, https://store.steampowered.com/app/5043200/PokeTrack/ (screenshot), downloaded 2026-12-09; not cropped"
demos:
  - title: "PokeTrack Trailer"
    youtube_id: "YR3FwinoGmI"
    source: "David Konsumer (YouTube)"
    official: true
  - title: "poketrack - jam sesh"
    youtube_id: "wnzuQkv2kSw"
    source: "David Konsumer (YouTube)"
    official: true
  - title: "poketrack - built-in synths"
    youtube_id: "3JeYaVriygU"
    source: "David Konsumer (YouTube)"
    official: true
  - title: "poketrack - steamdeck"
    youtube_id: "d_ZJUXr0rRQ"
    source: "David Konsumer (YouTube)"
    official: true
  - title: "poketrack - other handhelds"
    youtube_id: "yeOBgkulNdU"
    source: "David Konsumer (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: official
      url: https://github.com/konsumer/poketrack/issues
      note: "GitHub issues, linked from Steam as the support page"
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube (David Konsumer)"
      url: https://www.youtube.com/playlist?list=PLDE2Ywpu1J__p2yBXrMOoKCgtIYQgfGo7
used_by: []
---

## Summary
A music tracker made to be played with a gamepad. Songs are written in pattern columns of notes, velocities, instruments and effects, moving around with the stick and changing values with button combinations, or with the keyboard. Instruments chain built-in synth and effect units, SF2/SFZ sample instruments and CLAP or WebAssembly plugins, and the look can be re-skinned with themes, including converted LGPT ones. It's for chiptune and tracker fans who want to write music on a Steam Deck or a Linux handheld as well as on a desktop or in a browser.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Formats: Standalone only; it hosts CLAP/WCLAP plugins but isn't one (same as other hosts such as Renoise).
- Price model: open-source (zlib licence in the repo) although the Steam build costs $4.99; price_usd 0 because the free GitHub and browser builds are the same program.
- Very new (Jun 2026), one developer, 21 GitHub stars; no press found. Searches for the name return a Pokémon GO tracker. Reality confidence medium.
- First release: the GitHub release list shows 30 entries back to v0.6.0 (Jul 2026); earlier versions (the Jun 2026 videos mention v0.0.6) may be on a second page. first_release from the repo creation date and first videos.
- Used by: none found; Reddit not reachable from search here.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Workstations › Trackers: the developer calls it a "cross-platform joystick-driven music-tracker". Facts from the Steam store API and news, konsumer.js.org/poketrack, the GitHub repo (README, LICENSE, releases), and YouTube RSS/oEmbed.
