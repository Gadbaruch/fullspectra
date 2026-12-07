---
schema_version: 11
name: "Extensions SDK"
slug: ableton-extensions-sdk
developer: Ableton
developer_note: "Berlin; founded 1999. Makes Live, Push, Move and Note"
category: code/plugin-app-frameworks
platforms: [macOS, Windows]
platforms_note: "Needs Live 12 Suite 12.4.5 or later (public beta) · Extensions run on Node.js beside Live"
formats: [Library]
price_usd: 0
price_model: free
price_note: "SDK is free; running Extensions needs Live 12 Suite ($749 / €599)"
licence: "Ableton Extensions SDK licence (terms not read; to check)"
difficulty: advanced
difficulty_reason: "Installing Extensions is easy; writing them needs JavaScript or TypeScript."
first_release: "2026-06"
first_release_confidence: high
last_update: "2026-08"
last_update_note: "Requires Live 12.4.5 beta (release notes dated 26 Aug 2026); no SDK changelog found"
added: 2026-12-07
keywords:
  - k: high-level
    why: "JavaScript/TypeScript on Node.js, with a documented Live API."
  - k: experimental
    why: "Ableton calls it an experimental playground; beta only."
  - k: playful
    why: "Example Extensions include a falling-sand ecosystem and a photo-to-MIDI tool."
industry_use: none found
risk_label: none
reality_confidence: high
status: draft
backfill_review: none
curator: Gad
approved_by: []
url: https://www.ableton.com/en/live/extensions/
stores: []
links:
  - label: "Developer"
    url: https://www.ableton.com/en/live/extensions/
  - label: "Documentation"
    url: https://ableton.github.io/extensions-sdk/
  - label: "Announcement (Ableton blog)"
    url: https://www.ableton.com/en/blog/introducing-extensions-sdk/
images:
  - src: /images/tools/ableton-extensions-sdk/ui-1.webp
    alt: "Extensions SDK: TypeScript source of a first Extension"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/live/extensions/ (og image), downloaded 2026-12-07"
  - src: /images/tools/ableton-extensions-sdk/ui-2.webp
    alt: "Extensions SDK in a terminal window"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/live/extensions/, downloaded 2026-12-07"
demos:
  - title: "Introducing Extensions SDK: An experimental playground inside Live"
    youtube_id: "kzJFVI5CfzM"
    source: "Ableton (YouTube)"
    official: true
  - title: "How to build your first Extension for Ableton Live"
    youtube_id: "LiXtOHsJZ6k"
    source: "Ableton (YouTube)"
    official: true
  - title: "Ableton Live Extensions SDK - Its Official - Superbooth 206"
    youtube_id: "1vnA8SPlmnA"
    source: "sonicstate (YouTube)"
    official: false
  - title: "Ableton Live Extensions Are Here… I Tried 20"
    youtube_id: "HoaN2cgLXEg"
    source: "STRANJAH (YouTube)"
    official: false
  - title: "Ableton Extensions explained and some examples you can download and try right now for free"
    youtube_id: "_izRiBGngGI"
    source: "Frequenze Academy (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "After seeing them in action, I’m convinced that Ableton’s Extensions are going to change how music makers use Live forever"
    url: https://www.musicradar.com/music-tech/after-seeing-it-in-action-im-convinced-that-abletons-extensions-is-going-to-change-how-music-makers-use-live-forever
    date: "2026-06"
    note: "Hands-on opinion piece."
  - outlet: "CDM"
    title: "Ableton Extensions will let you code your own tools and actions for Live"
    url: https://cdm.link/ableton-extensions-beta/
    date: "2026-06"
    note: "News: JavaScript/TypeScript on Node.js; what Extensions can reach."
  - outlet: "Gearnews"
    title: "Ableton Extensions SDK: Live Suite Gets an Adventure Playground for Developers"
    url: https://www.gearnews.com/ableton-extensions-sdk-live-studio-tech/
    date: "2026-06"
    note: "News."
  - outlet: "The FADER"
    title: "Ableton is letting users build their own tools"
    url: https://www.thefader.com/2026/06/02/ableton-extensions-sdk
    date: "2026-06"
    note: "News."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/ableton
      note: "Ableton server; invite from ableton.com (Extensions page), 7 Dec 2026"
    - type: Forum
      status: official
      url: https://forum.ableton.com/
      note: "Ableton forum"
    - type: Subreddit
      status: unofficial
      url: https://www.reddit.com/r/ableton/
      note: "r/ableton, large and active"
  channels:
    - label: YouTube
      url: https://www.youtube.com/ableton
    - label: Instagram
      url: https://www.instagram.com/ableton
    - label: TikTok
      url: https://www.tiktok.com/@ableton
    - label: X
      url: https://twitter.com/ableton
    - label: Facebook
      url: https://www.facebook.com/ableton
used_by: []
---

## Summary
A free JavaScript toolkit for writing Extensions: small apps that run beside Live Suite, read a whole Set (tracks, clips, structure) and rewrite it, called from the right-click menu. Ableton and the community share examples, from notation to Paulstretch. Public beta; for coders who want to script Live.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Demos: 2 official Ableton and 3 independent videos (YouTube search, 2026-12-07; all checked with oEmbed). Shorts not searched. Sponsorship of independent videos not checked.
- Used by: searched 2026-12-07 (Sound On Sound Inside Track, MusicTech "Plug-ins I Actually Use", MusicRadar, Attack, Tape Op via search). No sourced use found for this product.
- Still a public beta (Live 12.4.5 beta); recheck when Live 13 ships.
- Licence: press says "Ableton SDK licence"; licence text not read.
- Ableton warns third-party Extensions run on Node.js with no review: install at your own risk. Risk label kept "none" for the SDK itself; check.
- Category alternative: Effects › MIDI tools does not fit; Code is right, but there is no "scripting / DAW extensions" shelf.
- Conflict of interest: none found.

## History
- 2026-12-07 draft created by agent (catalogue crawl: Ableton, everything except Live), requested by Gad; filed under Plugin & app frameworks: Ableton calls it "an open JavaScript SDK" to build Extensions
