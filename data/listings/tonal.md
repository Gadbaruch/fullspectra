---
schema_version: 13
name: Tonal
slug: tonal
developer: Tonal contributors
developer_note: "Created and maintained by GitHub user danigb (based in Seville, Spain)"
category: code/audio-analysis-libraries
platforms: [Web]
platforms_note: "TypeScript/JavaScript library on npm (tonal and @tonaljs/* packages) · works in browsers and Node.js · no runtime dependencies"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "MIT"
difficulty: expert
difficulty_reason: "Simple pure functions, but it's a code library and assumes some music theory."
first_release: "2015"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "tonal 6.19.1 on npm (1 Dec 2026)"
added: 2026-12-07
differentiators:
  - text: "Music theory rather than audio: chord, scale, interval and voicing helpers for building apps."
    vs: &peers [aubio, crepe, essentia, librosa, madmom, music21, opensmile, pedalboard, pretty-midi, pyo, torchaudio]
  - text: "JavaScript and TypeScript."
    vs: *peers
keywords:
  - k: high-level
    why: "Notes, intervals, chords, scales, keys, voicings and progressions as simple functions."
  - k: lightweight
    why: "No dependencies, split into small packages; describes music without making sound."
  - k: educational
    why: "Often used in tutorials and courses for building chord and scale tools."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://github.com/tonaljs/tonal
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/tonaljs/tonal
  - label: Documentation
    url: https://tonaljs.github.io/tonal/
  - label: npm
    url: https://www.npmjs.com/package/tonal
images:
  - src: /images/tools/tonal/chord-finder.webp
    alt: "Tonal's Chord finder app: a piano keyboard with C, E, G and B highlighted as degrees 1, 3, 5 and 7, named Cmaj7"
    source: "Image: Tonal"
    permission: "screenshot of the official docs site app, https://tonaljs.github.io/tonal/apps/chord-finder/ (dark theme, notes C4 E4 G4 B4), captured 2026-12-07"
demos:
  - title: "Harmony with Tonal.js ~ MMP 310"
    youtube_id: "vNnWMXc_-58"
    source: "Prof Roberts (YouTube)"
    official: false
  - title: "#7 - Build a Chord Player with Javascript, Tonal.js and Howler.js - Event Listeners and Chord Info"
    youtube_id: "TUZe_Zxm0Ic"
    source: "Music and Coding (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/tonaljs/tonal/discussions
    - type: GitHub Issues
      status: official
      url: https://github.com/tonaljs/tonal/issues
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
A music theory library for JavaScript and TypeScript: get the notes of a chord or scale, transpose, name intervals, build voicings and progressions, and work with rhythm patterns. It describes music rather than playing it, so pair it with an audio library such as Tone.js. For developers building composition tools, theory apps and generative music.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- music-theory → suggest: new (or none; covered by Summary)

## Missing / to check
- Image: screenshot of the official Chord finder app on the docs site ("Small music theory apps built with tonal"), the closest thing to a playground; the project has no logo or screenshot file.
- Maintainer shown by GitHub handle only (danigb); profile gives no full name.
- Press mentions: none found.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under Web audio libraries: README "a music theory library for building composition tools"; GitHub "A music theory library for Javascript".
- 2026-12-07 moved to Code › Audio & analysis libraries (music-theory analysis, makes no sound), decided by Gad.
- 2026-12-07 approved by Gad ("approve Tonal too")
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-07 image replaced at Gad's request (code-tool rule: playground screenshot over logo): screenshot of the official Chord finder app (docs site).
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 3 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiator 1 reworded after music21 (also theory, not audio) joined the shelf: now says the helpers are for building apps; checked against crepe and music21.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
