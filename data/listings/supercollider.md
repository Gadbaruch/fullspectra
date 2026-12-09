---
schema_version: 13
name: SuperCollider
slug: supercollider
developer: SuperCollider community
developer_note: "Created by James McCartney and first released in 1996; made free software under the GPL in 2002 and maintained by its community since"
category: code/audio-languages
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 11+ universal binary · Windows x64 · Linux from source or distro packages · also runs on Bela and Raspberry Pi · three parts: scsynth (audio server), sclang (language) and scide (editor)"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: expert
difficulty_reason: "A full programming language with a client/server design; even experienced users call it impenetrable at first, though tutorials are plentiful."
first_release: "1996"
first_release_confidence: high
last_update: "2025-11"
last_update_note: "3.14.1 (GitHub release, 24 Nov 2025); development continues on GitHub (commits Dec 2026)"
added: 2026-12-07
differentiators:
  - text: "A real-time audio server plus its own language and editor."
    vs: &peers [chuck, ciaramella, cmajor, csound, faust, mimium, nyquist, rtcmix, sapf, vult]
  - text: "Its server sits under TidalCycles, Sonic Pi and others."
    vs: *peers
keywords:
  - k: low-level
    why: "Build synths from unit generators and control the audio server directly."
  - k: real-time
    why: "Everything runs live on a real-time audio server; code can change mid-performance."
  - k: generative
    why: "Patterns and routines for algorithmic composition are part of the language."
  - k: experimental
    why: "A research and sound-art staple: spectral, granular and custom synthesis."
  - k: live
    why: "Widely used for live coding and as the sound engine behind Tidal and others."
industry_use: staple
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://supercollider.github.io/
stores: []
links:
  - label: Developer
    url: https://supercollider.github.io/
  - label: Documentation
    url: https://doc.sccode.org/
  - label: Source code (GitHub)
    url: https://github.com/supercollider/supercollider
images:
  - src: /images/tools/supercollider/logo.webp
    alt: "SuperCollider logo"
    source: "Image: SuperCollider"
    permission: "official site, https://supercollider.github.io/ (assets/img/logo.svg), downloaded 2026-12-07"
demos:
  - title: "SuperCollider Tutorial: 1. Navigating the Environment"
    youtube_id: "ntL8QDOhhL8"
    source: "Eli Fieldsteel (YouTube)"
    official: false
  - title: "SuperCollider Live Coded Improvisation - 15 March 2025"
    youtube_id: "09o9IUanLng"
    source: "Eli Fieldsteel (YouTube)"
    official: false
  - title: "Live Coding in SuperCollider: a Tutorial with Eli Fieldsteel"
    youtube_id: "rlf8XBxLfRM"
    source: "Nyokee (YouTube)"
    official: false
  - title: "How to play a composition like an instrument in SuperCollider"
    youtube_id: "ZA0jlruGKl4"
    source: "Mads Kjeldgaard (YouTube)"
    official: false
  - title: "Making Music with SuperCollider (Edward)"
    youtube_id: "vzspylL9Bh0"
    source: "thoughtbot (YouTube)"
    official: false
  - title: "Analog echo delay in SuperCollider!"
    youtube_id: "9D74RGj7P3M"
    source: "Mads Kjeldgaard (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "SuperCollider 3.12 updates massively powerful, free sound synthesis coding environment"
    url: https://cdm.link/supercollider-3-12-updates-massively-powerful-free-sound-synthesis-coding-environment/
    date: "2021-08"
    note: "Release news: Supernova on Windows, Bela support."
  - outlet: "CDM"
    title: "Free sound and music code environment SuperCollider is adding Ableton Link support"
    url: https://cdm.link/2020/03/supercollider-ableton-link/
    date: "2020-03"
    note: "Tempo sync with Live and other Link apps."
  - outlet: "CDM"
    title: "SuperSonic: SuperCollider synth is fun, playful, colorful, free, in any Web page"
    url: https://cdm.link/supersonic-supercollider-for-web/
    date: "2025-11"
    note: "The SuperCollider audio engine ported to the browser."
  - outlet: "MusicRadar"
    title: "Maria W Horn on spectral synthesis, recording in a former prison and her love of SuperCollider"
    url: https://www.musicradar.com/news/maria-w-horn-interview
    date: "2024-03"
    note: "Composer interview on using SuperCollider for precise tuning and texture."
  - outlet: "Synthtopia"
    title: "Pepper Eurorack Module Lets You Run Pure Data, Supercollider & Csound In Your Modular Synthesizer"
    url: https://www.synthtopia.com/content/2021/07/23/pepper-eurorack-module-lets-you-run-pure-data-supercollider-csound-in-your-modular-synthesizer/
    date: "2021-07"
    note: "Running SuperCollider inside a Eurorack module."
community:
  places:
    - type: Forum (scsynth.org)
      status: official
      url: https://scsynth.org/
      note: "Recommended starting point on the official site"
    - type: Code sharing (sccode.org)
      status: unofficial
      url: https://sccode.org/
    - type: Subreddit
      status: unofficial
      url: https://www.reddit.com/r/supercollider/
    - type: GitHub Issues
      status: official
      url: https://github.com/supercollider/supercollider/issues
  channels:
    - label: GitHub
      url: https://github.com/supercollider
used_by:
  - who: "Marius de Vries (producer) with Björk"
    what: "Much of the sound design on Björk's Vespertine was done in SuperCollider (Sound On Sound interview)"
    source_url: https://www.soundonsound.com/people/marius-de-vries-moulin-rouge-bjork
  - who: "Chris Hughes (producer/programmer) for Peter Gabriel"
    what: "Rhythm programming on a track from Peter Gabriel's Up, per engineer Richard Chappell (Sound On Sound)"
    source_url: https://www.soundonsound.com/people/richard-chappell-recording-peter-gabriel
  - who: "Maria W Horn (composer)"
    what: "Uses SuperCollider to tune and shape her spectral compositions (MusicRadar interview, Mar 2024)"
    source_url: https://www.musicradar.com/news/maria-w-horn-interview
used_by_note: "Read at source. The album booklet of Up credits 'Supercollider programming', per the SOS article."
---

## Summary
A free platform for sound synthesis and algorithmic composition: a real-time audio server, its own programming language and an editor with built-in help. You design synths from small building blocks and control them with code, live or in fixed pieces, and many other tools (TidalCycles, Sonic Pi, Strudel's optional engine) use its audio server under the hood. Deep, old and still actively developed.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- Subreddit r/supercollider exists per common knowledge; URL not opened (Reddit not fetched). Verify or drop.
- Sound On Sound article dates not shown in fetched HTML (both early 2000s; Vespertine 2001, Up 2002).
- Overlap: also the sound engine for several live-coding tools; filed under Audio languages per the developer's "platform for audio synthesis" wording and the taxonomy sample.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Audio languages: the developer describes "an interpreted programming language" plus audio server for "audio synthesis and algorithmic composition".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 5 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) sapf (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (rtcmix); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ciaramella); still hold, `vs` updated (Claude).
