---
schema_version: 13
name: "MusiCo:3 | Code for Music"
slug: musico-3
developer: irgendjemand
developer_note: "Independent solo project, credited on Steam as \"someone\"; not affiliated with the Strudel project"
category: code/live-coding
platforms: [Windows, Linux]
platforms_note: "Windows 10/11 64-bit, Linux and SteamOS (x86-64); built on Electron"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free on Steam; application source under AGPL-3.0-or-later on GitHub"
licence: "AGPL-3.0-or-later (application source); bundled third-party libraries and samples keep their own licences"
difficulty: intermediate
difficulty_reason: "Beginner lessons, snippets and a piano roll that writes code for you, but you still edit Strudel code to go further."
first_release: "2026-10"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "First GitHub release v0.1.1 on 3 Oct 2026; Steam release v0.2.1 on 3 Dec 2026 (GitHub releases, Steam)"
added: 2026-12-09
differentiators:
  - text: "A desktop app built around Strudel's pattern language, with a piano roll and a 'Sound Math' curve editor that each write editable code."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, strudel, tidalcycles, clavier-36]
  - text: "Built-in step-by-step lessons and a categorised snippet library you preview before adding to a project."
    vs: *peers
  - text: "A themable retro-terminal workspace with ASCII companions, CRT effects and a plugin manager for themes, views and music packs."
    vs: *peers
keywords:
  - k: live
    why: "Edit a pattern while it plays and hear the change."
  - k: educational
    why: "Starts from lessons and change-one-thing experiments."
  - k: visual
    why: "Piano roll, drawn curves and playback visualisations alongside the code."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/5067350/
stores:
  - label: "Steam (free)"
    url: https://store.steampowered.com/app/5067350/
links:
  - label: "Developer"
    url: https://iloveje.ws/
  - label: "Source (GitHub)"
    url: https://github.com/lolizei/MusiCo-3
  - label: "Strudel"
    url: https://strudel.cc/
images:
  - src: /images/tools/musico-3/ui-1.webp
    alt: "MusiCo:3 editor: Strudel code for a beat with highlighted playing notes, a lesson panel and the terminal and output meters"
    source: "Image: MusiCo:3 developer"
    permission: "official store page, https://store.steampowered.com/app/5067350/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/musico-3/ui-2.webp
    alt: "MusiCo:3 Piano Roll window over the code editor, with notes across an eight-bar grid"
    source: "Image: MusiCo:3 developer"
    permission: "official store page, https://store.steampowered.com/app/5067350/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/musico-3/ui-3.webp
    alt: "MusiCo:3 Sound Math window: a recipe list and a drawn control curve turned into a filter formula"
    source: "Image: MusiCo:3 developer"
    permission: "official store page, https://store.steampowered.com/app/5067350/ (screenshot), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: GitHub
      status: official
      url: https://github.com/lolizei/MusiCo-3
      note: "Source and issues"
  channels: []
  sentiment: "Too few Steam reviews to score (9 Dec 2026)."
used_by: []
---

## Summary
A free desktop studio for Windows and Linux that wraps the Strudel live-coding language in a retro terminal interface. You write patterns in a code editor with autocomplete and press RUN, edit them while they play, draw melodies in a piano roll or shape bass and envelopes with drawn "Sound Math" curves, and each tool turns its result into code you can keep editing. It records the output to WAV or FLAC. It's for beginners who want to learn music coding with lessons and snippets, and for Strudel users who prefer a desktop app.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- retro terminal → leave in summary

## Missing / to check
- Risk label: a two-month-old solo project (GitHub repo created Oct 2026, 1 star) whose Steam AI disclosure says generative AI was used to make pre-generated content, writing, artwork and music material. Revisit once it has a track record.
- Developer page (iloveje.ws) still said "not released yet, wishlist" on 9 Dec 2026, so `url` is the Steam page where the free download is visible.
- Uses Strudel (AGPL) under the hood; external sample sources need internet.
- No YouTube videos (searches returned only Strudel tutorials). Mentions: none found.
- Used by: none found; not expected.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Code › Live coding next to Strudel: the developer calls it "a Strudel-powered music studio" for live coding. Facts from the Steam page, API and AI disclosure, the developer page and the GitHub API.
- 2026-12-10 audit: removed a stray `</content>` line left in the file when it was written; it showed as text on the page (mechanical, Claude).
