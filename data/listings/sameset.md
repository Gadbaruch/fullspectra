---
schema_version: 13
name: "SameSet"
slug: sameset
developer: SameSet
developer_note: "Run by Distrib by Yamka LLP, Almaty, Kazakhstan (per its terms); in open beta"
category: utilities/routing
platforms: [macOS, Windows]
platforms_note: "Works only with Ableton Live 12 (Intro, Standard or Suite) · macOS 13 or later (Apple Silicon and Intel) and Windows 10/11 64-bit · installs a small Remote Script that Live loads as a Control Surface · every participant needs their own copy, Live and the project's plugins · 5 Mbit/s internet"
formats: [Standalone]
prices:
  - { label: "Free", usd: 0, note: "you + 1 collaborator, 2 hours a week, projects up to 250 MB" }
  - { label: "Duo", usd: 9, note: "per month; you + 2 collaborators, unlimited hours, 1 GB" }
  - { label: "Pro", usd: 19, note: "per month; you + 5 collaborators and 10 viewers, 2 GB" }
  - { label: "Studio", usd: 49, note: "per month; you + 10 collaborators and 100 viewers, 8 GB" }
  - { label: "Duo forever (Founders edition)", usd: 99, note: "one payment; Duo with 3 GB projects, limited to 100 places" }
price_model: freemium
price_note: "Only the host pays; collaborators and viewers join free · yearly billing also offered · prices include tax · 14-day money-back guarantee · open beta"
difficulty: beginner
difficulty_reason: "Share a set, send a code, and your friend's copy of Live opens it; the setup is a one-time Control Surface step in Live."
first_release: "2026-10"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Windows installer is version 0.6.41 (9 Dec 2026); the app updates itself."
added: 2026-12-09
keywords:
  - k: collaborative
    why: "Several people edit one Ableton Live set at the same time from different cities, with viewers who can watch and listen."
  - k: real-time
    why: "Knob moves, clips, notes and samples show up in everyone's Live within a fraction of a second."
  - k: social
    why: "Built for bands, producer-and-singer pairs, classes and streams, with rooms of up to 10 editors and up to 100 viewers."
differentiators:
  - text: "Works only with Ableton Live 12: it's a separate app, not a Live add-on, but it can only sync Live sets."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Sends project changes (parameters, clips, notes, samples, tracks and devices) over the internet between computers, rather than routing audio or MIDI on one machine."
    vs: *peers
  - text: "Priced per host: collaborators and viewers join free, and the free plan covers two people for 2 hours a week."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://sameset.app/
stores: []
links:
  - label: "Developer (free download)"
    url: https://sameset.app/
  - label: "Help: install and set up"
    url: https://sameset.app/docs/install
  - label: "FAQ"
    url: https://sameset.app/docs/faq
  - label: "Pricing"
    url: https://sameset.app/pricing
images:
  - src: /images/tools/sameset/ui-1.webp
    alt: "Two copies of the same Ableton Live set side by side, host and collaborator, each with the SameSet panel showing the room code 34X-3QB and 'everything in sync'"
    source: "Image: SameSet (video frame)"
    permission: "official video frame, https://www.youtube.com/watch?v=2b8ms3MKZOM (SameSet), i.ytimg.com maxres2.jpg, cropped to the two app windows, downloaded 2026-12-09; no interface screenshot on sameset.app (its page uses drawn mock-ups)"
demos:
  - title: "ABLETON MULTIPLAYER - SameSet"
    youtube_id: "2b8ms3MKZOM"
    source: "SameSet (YouTube)"
    official: true
  - title: "What If Ableton Was In Multiplayer? -- SameSet"
    youtube_id: "UiSUfT7pT3M"
    source: "SameSet (YouTube)"
    official: true
  - title: "Why you never finish songs with your friends"
    youtube_id: "hD14OIQUkKg"
    source: "SameSet (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/8HAuz2mQey
      note: "Linked from sameset.app"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
---

## Summary
A desktop app for working on one Ableton Live set together over the internet. The host shares a set and gets a code; collaborators enter it, the project and its samples download into their own Live, and from then on knob moves, clips, notes and dropped-in samples appear for everyone in a fraction of a second, with track and device changes sent on save. It only works with Ableton Live 12: SameSet is its own app that talks to Live through a small Remote Script. It's for bands, producer-and-vocalist pairs, teachers and streamers who use Live.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- remote collaboration → suggest: collaborative (used)

## Missing / to check
- Scope: works with one host (Ableton Live 12) only. Gad decided on 9 Dec 2026 to list it because it's a standalone app, not an add-on running inside Live; the summary and a differentiator say it's Live-only.
- Shelf: no collaboration shelf exists; filed under Routing as the nearest fit (it moves project data between computers). Worth a shelf decision if more collaboration tools arrive.
- First release: earliest video 2 Oct 2026; still in open beta (0.6.41). Confidence low.
- Image: frame from SameSet's own YouTube video (official); sameset.app has no screenshot of the app.
- Developer: the brand is SameSet; the legal operator is Distrib by Yamka LLP (terms page). No outlet coverage found. Reddit not searchable. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Routing: SameSet describes connecting "copies of one Ableton Live project on different computers". Listed despite being Live-only, per Gad's decision the same day.
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).
