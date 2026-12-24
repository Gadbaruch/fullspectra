---
schema_version: 14
name: "VexFlow"
slug: vexflow
developer: VexFlow contributors
developer_note: "Created by Mohit Muthanna Cheppudira in 2010; maintained by Ron Yeh and Rodrigo Vilar (README)"
category: code/web-audio-libraries
platforms: [Web]
platforms_note: "TypeScript library for browsers (script tag, ES modules or CommonJS) and Node.js, e.g. to render a score to PDF from a script"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: advanced
difficulty_reason: "The EasyScore API gets a stave on screen in a few lines, but laying out real scores means JavaScript and the native notation API."
first_release: "2010"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "5.11.0 (24 Nov 2026, What's New report on vexflow.com); 5.0.0 was 5 Mar 2025"
added: 2026-12-10
peers_checked: 2026-12-24
differentiators:
  - text: "Engraves notation from JavaScript calls, through the short EasyScore syntax or the native API, and draws it to SVG or an HTML canvas."
  - text: "Also renders scores in Node.js, for example a command-line script that saves a PDF."
  - text: "Draws guitar, five-string banjo and French lute tablature as well as standard notation."
keywords:
  - k: visual
    why: "Its job is drawing music: staves, notes, beams, slurs, dynamics and tablature on a web page."
  - k: detailed
    why: "Covers fine engraving details such as grace notes, tuplets, multiple voices, lyrics and chord symbols."
  - k: low-level
    why: "The native API places and formats each element yourself; EasyScore is the shortcut."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://www.vexflow.com/
stores: []
links:
  - label: "Developer"
    url: https://www.vexflow.com/
  - label: "Feature catalog"
    url: https://www.vexflow.com/features/
  - label: "What's new"
    url: https://www.vexflow.com/reports/whatsnew/
  - label: "Source code (GitHub)"
    url: https://github.com/vexflow/vexflow
  - label: "VexTab (text notation for VexFlow)"
    url: https://vexflow.com/vextab
images:
  - src: /images/tools/vexflow/ui-1.webp
    alt: "VexFlow rendering of a piano grand staff: the opening of Chopin's Ballade No. 3 with fingerings, slurs and dynamics"
    source: "Image: VexFlow"
    permission: "official site, https://www.vexflow.com/features/ (grand-staff preview image), downloaded 2026-12-10"
  - src: /images/tools/vexflow/ui-2.webp
    alt: "VexFlow rendering of guitar tablature with a hammer-on, a full bend, vibrato and a slide"
    source: "Image: VexFlow"
    permission: "official site, https://www.vexflow.com/features/ (guitar-tab preview image), downloaded 2026-12-10"
demos:
  - title: "Random Notes"
    youtube_id: "IoMZn01Eh3Q"
    source: "Lyndon Maydwell (YouTube)"
    official: false
mentions:
  - outlet: Hacker News
    title: "Show HN: VexFlow 5.11 released"
    url: https://news.ycombinator.com/item?id=50705195
    date: "2026-11"
    note: "Release thread for 5.11."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/vexflow/vexflow/discussions
      note: "Named in the README as the place for help"
    - type: GitHub Issues
      status: official
      url: https://github.com/vexflow/vexflow/issues
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found. The README links a project gallery of apps built on it (github.com/0xfe/vexflow/wiki/Project-Gallery)."
---

## Summary
An open-source TypeScript library that draws sheet music and tablature on web pages. You describe notes with its short EasyScore syntax or build them with the native API, and VexFlow lays them out and renders them as SVG or onto a canvas, in the browser or in Node.js. It's for web developers building notation into music apps, practice tools and teaching sites.
