---
schema_version: 13
name: "ambient.garden"
slug: ambient-garden
developer: Pierre Cusa
developer_note: "Composer of mostly film soundtracks and maker of experimental programming projects (osar.fr)"
category: toys/generative-pieces
platforms: [Web]
platforms_note: "Runs in a desktop or mobile browser with WebGL and Web Audio; drag to look around, click to move, or leave the autopilot on"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free to use in the browser, no account · the source code is published on GitHub (licence not checked) · the music is also sold as an album on Bandcamp and streamed on Spotify"
difficulty: beginner
difficulty_reason: "Open the page and it plays; you only drag to look around and click to wander, or let the autopilot walk for you."
first_release: "2024-03"
first_release_confidence: low
last_update: "2025"
last_update_note: "No changelog seen; the site was widely shared again in June 2025 (Boing Boing, Hacker News, per search). The app is served from a versioned folder (vH)."
added: 2026-12-08
keywords:
  - k: generative
    why: "Every sound is generated live from code; the layout of the musical forest is hand-placed, the rest is algorithmic."
  - k: immersive
    why: "A 3D landscape where the music depends on where you stand: instruments fade in as you approach them."
  - k: meditative
    why: "Slow ambient harmony in just intonation, meant for wandering or leaving on autopilot."
  - k: visual
    why: "A pointillist landscape of terrain and trees drawn from generative graphics techniques."
differentiators:
  - text: "You explore a 3D landscape in the browser where trees and plants are instruments that join in as you walk past, so the piece is laid out in space, not time."
    vs: &peers [bloom, brain-fm, brian-eno-reflection, endel, eon-jean-michel-jarre, generative-fm, moodscaper, mubert, nodebeat, scape, trope, abundant-music]
  - text: "Uses no recorded samples: every sound is synthesised in code, mostly by physical modelling, with all harmony in just intonation."
    vs: *peers
  - text: "The same sounds were made into a fixed album, A Walk Through the Ambient Garden, and the code for both is published."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://ambient.garden/
stores: []
links:
  - label: "Launch in browser"
    url: https://ambient.garden/
  - label: "Patches (sound code explained)"
    url: https://ambient.garden/patches
  - label: "Source code (GitHub)"
    url: https://github.com/pac-dev/AmbientGarden
  - label: "Album source code (GitHub)"
    url: https://github.com/pac-dev/AmbientGardenAlbum
  - label: "Album on Bandcamp"
    url: https://purecode.bandcamp.com/album/a-walk-through-the-ambient-garden
images: []
demos: []
mentions:
  - outlet: Boing Boing
    title: "Listen to relaxing algorithmic music in the ambient garden"
    url: https://boingboing.net/2025/06/26/listen-to-relaxing-algorithmic-music-in-the-ambient-garden.html
    date: "2025-06"
    note: "Short write-up of the explorable landscape where trees join the music as you pass (seen in search results)."
  - outlet: Hacker News
    title: "ambient.garden"
    url: https://news.ycombinator.com/item?id=44358148
    date: "2025-06"
    note: "Discussion thread (354 points per a mirror); commenters liked the soundtrack and the dot-drawn terrain (seen via search results)."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Hacker News and blog posts praise the music and the pointillist visuals; one asked how it avoids repetition over long sessions (search snippets)."
used_by: []
---

## Summary
A browser piece by composer Pierre Cusa: an algorithmic landscape you walk through, where trees and plants are instruments that join the music as you approach and fade as you leave. Drag to look around, click to move, or switch on the autopilot and let it wander. All the sound is synthesised in code, mostly physical models tuned in just intonation, and the visuals are generated too. It's for anyone who wants ambient music to explore rather than press play on.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Licence: the source is public (github.com/pac-dev/AmbientGarden) but the repository couldn't be read from this session (raw.githubusercontent.com returned 404 for README/LICENSE on main and master; github.com blocked). The bundled JS contains an MIT notice for a third-party library only. Price model kept as "free", not "open-source", until the licence is confirmed.
- First release: a March 2024 "Show HN: Algorithmic audio landscape" (seen as a mirrored blog post in search results) suggests launch around then; not confirmed. The album build card is dated 2024-01-01.
- Last update: unknown; no changelog.
- Images: the only official image found is the share card (a terminal window over a pixelated landscape), which doesn't show the piece itself, so none added. A screenshot of the running page would need Gad's OK or the author's permission.
- Demos: no YouTube walk-through found; a MIDI IN video (Aug 2025) reportedly layers a kalimba over a recorded walk (matrixsynth, not reachable), ID not found.
- Mentions: Boing Boing and HN pages not opened (hosts not reachable); details from search results.
- Toys vs. tool: it's a piece to explore, not to make tracks with; Toys fits.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Generative pieces: the author describes it as "an algorithmic audio landscape" and asks whether "a composition can be organized in space rather than time". Facts from ambient.garden (page and its About text in the app bundle) and search results.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Mubert (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nodebeat); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (brain-fm); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (abundant-music); still hold, `vs` updated (Claude).
