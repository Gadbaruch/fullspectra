---
schema_version: 13
name: "Kyma"
slug: symbolic-sound-kyma
developer: Symbolic Sound
developer_note: "Company started in 1990 in a student apartment, building the first Capybara sound computers; makes the Kyma software and the Pacamara Ristretto audio processing unit"
category: workstations/modular-patching
platforms: [macOS, Windows]
platforms_note: "REQUIRES SYMBOLIC SOUND HARDWARE: the Kyma software runs on a Mac or Windows computer but computes all sound on a dedicated Symbolic Sound processor (currently the Pacamara Ristretto; older Paca and Pacarana units also run Kyma 7), connected by USB-C · the Kyma Control iPad app is an optional controller"
formats: [Standalone]
price_usd: 3302
price_model: paid
price_note: "Sold as hardware plus software: Pacamara Ristretto 2-processor $3,302, 4-processor $3,818, each including Kyma 7 (launch prices, Sep 2022; current prices not seen) · software updates are free · no software-only version for new users"
difficulty: expert
difficulty_reason: "Playing library sounds is point-and-click, but building your own means signal-flow patching, the Capytalk parameter language and Smalltalk-style scripting."
first_release: "1990"
first_release_confidence: low
last_update: "2024-10"
last_update_note: "Kyma 7.43f6 (news post, Oct 2024): new Capytalk expressions and Sounds, faster app switching; 7.43 released mid-2024"
added: 2026-12-08
keywords:
  - k: modular
    why: "Sounds are signal-flow graphs of modules that you combine and save as your own modules."
  - k: real-time
    why: "The hardware computes the signal flow on every sample for low-latency live processing and performance."
  - k: cinematic
    why: "Symbolic Sound pitches it at film and game sound design, with creature voices and effects among its uses."
  - k: experimental
    why: "Spectral analysis and resynthesis, granular tools and generative modules aim at sounds 'never heard before'."
  - k: hardware-like
    why: "It runs on its own dedicated sound computer rather than your laptop's processor."
differentiators:
  - text: "The only environment on this shelf that computes sound on a dedicated audio processor sold by its maker, so it needs that hardware."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plogue-bidule, plugdata, pure-data, usine-hollyhock, vcv-rack, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Besides signal-flow patching, it has a Timeline for sounds that change over time and a Multigrid for switching and blending sounds live."
    vs: *peers
  - text: "Includes Capytalk, a reactive language for controller parameters, and Hidden Markov Models that generate new sequences from MIDI files."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://kyma.symbolicsound.com/
stores:
  - label: "Symbolic Sound order page"
    url: https://secure.symbolicsound.com/kyma/order
links:
  - label: "Developer"
    url: https://kyma.symbolicsound.com/
  - label: "Kyma sound design environment"
    url: https://kyma.symbolicsound.com/kyma-sound-design-environment/
  - label: "Pacamara Ristretto APU"
    url: https://kyma.symbolicsound.com/pacamara-apu/
  - label: "News"
    url: https://news.symbolicsound.com/
images:
  - src: /images/tools/symbolic-sound-kyma/ui-1.webp
    alt: "Kyma 7 on a Mac: a Multigrid of sound cells, a signal-flow graph with its parameter fields, a Timeline, a spectrum analyser and the sound browser"
    source: "Image: Symbolic Sound"
    permission: "official site, https://kyma.symbolicsound.com/kyma-sound-design-environment/ (image Kyma-software.png), downloaded 2026-12-08"
  - src: /images/tools/symbolic-sound-kyma/ui-2.webp
    alt: "Kyma signal-flow editor: a vocal synthesis patch of envelope, glottal oscillator and formant filters, with Capytalk expressions in the parameter panel"
    source: "Image: Symbolic Sound"
    permission: "official site, https://kyma.symbolicsound.com/pacamara-apu/ (image Signal-flow-params.png), downloaded 2026-12-08"
demos:
  - title: "Kyma Drums: Step Sequencer & Synthesis Demonstration"
    youtube_id: "eOs8Z8FbQtc"
    source: "Frequency Manipulator (YouTube)"
    official: false
  - title: "Fantastical Sound Effects Multigrid | Kyma Sound Design Performance using Kyma Control App"
    youtube_id: "x57al31yQGk"
    source: "Spectral Evolver (YouTube)"
    official: false
  - title: "Symbolic Sound Kyma Real-time Sound Design Demo with Convolution & Percussion"
    youtube_id: "66rK3rOm_FM"
    source: "Spectral Evolver (YouTube)"
    official: false
  - title: "Symbolic Sound Kyma 7 Spectral Suite Sonic Overview | Design and Programming by Cristian Vogel @NEL"
    youtube_id: "4t-d5QGJgw0"
    source: "Spectral Evolver (YouTube)"
    official: false
  - title: "Kyma Grain Clouds Processing"
    youtube_id: "uGYuWxkzrPQ"
    source: "Meta Function (YouTube)"
    official: false
  - title: "Kyma Tutorial.mp4"
    youtube_id: "kBUU1oxNhIk"
    source: "Steve Everett (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Symbolic Sound Kyma/Pacarana review"
    url: https://www.musicradar.com/reviews/tech/symbolic-sound-kyma-pacarana-213089
    date: "2009-07"
    note: "Review of the previous hardware: deep and costly, offloads DSP from the computer; no direct DAW integration was the main letdown."
  - outlet: "CDM Create Digital Music"
    title: "Kyma 7 Wants You To Discover, And See, New Sounds"
    url: https://cdm.link/2015/02/kyma-7-wants-discover-see-new-sounds/
    date: "2015-02"
    note: "Kyma 7 launch coverage, singling out the Timeline."
  - outlet: "Sound On Sound"
    title: "Symbolic Sound unveils the Pacamara Ristretto APU"
    url: https://www.soundonsound.com/news/symbolic-sound-unveils-pacamara-ristretto-apu
    date: "2022-09"
    note: "News of the current hardware unit."
  - outlet: Synthtopia
    title: "Symbolic Sound Intros Pacamara Ristretto Audio Processing Unit, Like A 'GPU For Sound'"
    url: https://www.synthtopia.com/content/2022/09/09/symbolic-sound-intros-pacamara-ristretto-audio-processing-unit/
    date: "2022-09"
    note: "Launch news with prices; reader comments split on the platform's pace of change."
community:
  places:
    - type: Forum
      status: official
      url: http://kyma.symbolicsound.com/forums/
      note: "Kyma 7 forum, linked from the official site"
    - type: Q&A
      status: official
      url: http://kyma.symbolicsound.com/qa/
      note: "Kyma Q&A, linked from the official site"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/SymbolicSound
    - label: "Bluesky"
      url: https://bsky.app/profile/symbolicsound.com
  sentiment: "Users and reviewers describe it as deep and stable on stage; the hardware price and lack of DAW integration are the usual objections."
---

## Summary
A sound design environment made of software plus a dedicated sound computer. You build sounds as graphical signal-flow graphs from a large library of synthesis and processing modules, control them with the Capytalk language, and arrange them on a Timeline or play them live from a Multigrid, while a Symbolic Sound processor connected to your Mac or PC does all the audio computing. It's for sound designers, composers and performers who want a deep, dedicated system; note that **it needs Symbolic Sound's hardware** (currently the Pacamara Ristretto).

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- sound design → suggest: cinematic
- spectral / resynthesis → suggest: new ("spectral") or experimental

## Missing / to check
- Category: picked for Code › Audio languages in this batch, but filed under Workstations › Modular & patching. Symbolic Sound describes "a hardware & software environment" built around a "graphical signal flow editor", and the skill files visual patchers there. Its text languages (Capytalk, Smalltalk scripting) are secondary. Move it back if Gad prefers.
- Hardware requirement: stated in platforms_note, price_note, summary and a differentiator. Kyma 7 also ran on older Paca/Pacarana units (CDM 2015); a 2021 report mentioned a $199 software-only transfer price for existing owners (search result, not counted).
- Price: 2022 launch prices of the Pacamara Ristretto (search results quoting the press release); current price not seen (order page not opened).
- first_release: 1990 is when Symbolic Sound was founded (about page); Wikipedia (search result) dates the Kyma language to the 1980s. Confidence low.
- Famous use: the official site quotes Ben Burtt (WALL-E voices), Gary Rydstrom (Finding Nemo) and Rich Costey, and lists films, games and musicians (John Paul Jones, Amon Tobin, A.R. Rahman). Those are developer testimonials, so not counted. Leads for independent sources: Ben Burtt's Attack of the Clones interview (designingsound.org / Mix, not reachable here) and SOS's John Paul Jones feature.
- Images: Kyma 7 screenshots from 2015 (still Kyma 7). Hardware photos are on ssc-media.com, which this session can't reach.
- Demos: no video from the SymbolicSound YouTube channel came up in search, so none are marked official.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 7, thin shelves); filed under Modular & patching rather than Audio languages (see Missing): "Symbolic Sound makes Kyma — a hardware & software environment for creative sound design" and "Using the graphical signal flow editor, it's easy to create new sound processing and synthesis algorithms"
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
