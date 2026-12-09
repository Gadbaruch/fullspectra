---
schema_version: 13
name: "Suno Studio"
slug: suno-studio
developer: Suno
developer_note: "US AI music company behind the Suno song generator; Studio grew out of WavTool, the browser DAW Suno bought in June 2025"
category: workstations/new-experimental
tags: [ai]
platforms: [Web]
platforms_note: "Runs in a desktop web browser at suno.com/studio; Suno recommends Google Chrome, and Web MIDI doesn't work in Safari · no VST, AU or AAX plugin support"
formats: [Standalone]
price_usd: 30
price_model: subscription
price_note: "Included only in the Premier plan: $30/month, or $24/month billed $288/year (suno.com/pricing) · also in the Platinum plan · not in the Free or Pro plans"
difficulty: intermediate
difficulty_reason: "Prompting stems and chatting with Studio is quick to start; arranging, MIDI, automation and mixing need basic DAW knowledge."
first_release: "2025-09"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "Studio 2.0 on 13 Aug 2026; latest Studio update in Suno's release notes on 29 Oct 2026 (clip settings sidebar)"
added: 2026-12-08
differentiators:
  - text: "Generates new instrument stems or loops from a text prompt that match the key and tempo of the project already on its timeline."
    vs: &peers [1bitdragon, abc-music-maker, bosca-ceoil-blue, cacophony, chipforge, chunk-daw, cognitone-synfire, craft-forge-synth, dj-studio, five12-numerology, foreverloops-beats, helio, hooktheory-hookpad, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo, ossia-score, output-creator, solid-sound-psx, sound-particles, stargate-daw, tinychip-workstation, wotja, zrythm]
  - text: "A chat bar can edit the arrangement, write MIDI parts and build custom effect plugins from a plain-language description."
    vs: *peers
  - text: "Runs only in the browser and only on a paid Premier plan, and can't load VST, AU or AAX plugins."
    vs: *peers
  - text: "Splits any imported audio into stems and can remove baked-in effects from a clip."
    vs: *peers
keywords:
  - k: generative
    why: "Its core move is generating new parts, takes and loops with Suno's models inside your project."
  - k: high-level
    why: "You can work by describing what you want in the chat bar instead of using each tool by hand."
  - k: automatic
    why: "Chat can lay down parts, rename tracks and build effect chains for you."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://suno.com/studio
links:
  - label: "Suno Studio"
    url: https://suno.com/studio
  - label: "Pricing"
    url: https://suno.com/pricing
  - label: "Release notes"
    url: https://suno.com/release-notes
  - label: "Help: Studio Essentials"
    url: https://help.suno.com/en/categories/1708865-studio-essentials
images:
  - src: /images/tools/suno-studio/ui-1.webp
    alt: "Suno Studio multitrack timeline with coloured audio clips and a Drums generation prompt on one track"
    source: "Image: Suno (YouTube)"
    permission: "official video thumbnail, https://www.youtube.com/watch?v=qR4BefPvSiI (Suno Music channel), downloaded 2026-12-08; cropped to the interface"
  - src: /images/tools/suno-studio/ui-2.webp
    alt: "Suno Studio reverb effect panel with low cut, decay, damping and mix knobs above an automation curve"
    source: "Image: Suno (YouTube)"
    permission: "official video thumbnail, https://www.youtube.com/watch?v=GmZTKZWv1BA (Suno Music channel), downloaded 2026-12-08; cropped to the interface"
demos:
  - title: "Getting Started in Suno Studio 2.0"
    youtube_id: "35AzcYYucHs"
    source: "Suno Music (YouTube)"
    official: true
  - title: "Suno Studio Tutorial: A Complete Beginner's Guide (2026)"
    youtube_id: "qR4BefPvSiI"
    source: "Suno Music (YouTube)"
    official: true
  - title: "Editing & Mixing in Suno Studio 2.0"
    youtube_id: "GmZTKZWv1BA"
    source: "Suno Music (YouTube)"
    official: true
  - title: "Recording Audio in Suno Studio 2.0"
    youtube_id: "G-3G0-fE8Eg"
    source: "Suno Music (YouTube)"
    official: true
  - title: "Suno Studio 2.0 Tutorial: How I Built A Lofi Track From Scratch"
    youtube_id: "KlkAhid_9XM"
    source: "Audio Sorcerer (YouTube)"
    official: false
  - title: "Suno Studio v2.0: Studio Chat, Track Effects and Automation"
    youtube_id: "xKPav7OzH7g"
    source: "Lanewood Studios (YouTube)"
    official: false
  - title: "How To Produce A FULL Song In SUNO Studio 2.0"
    youtube_id: "c_lFxuJ5b78"
    source: "Jay TheMg (YouTube)"
    official: false
mentions:
  - outlet: "MusicTech"
    title: "Suno Studio review: Is this AI DAW really the future of music production?"
    url: https://musictech.com/reviews/digital-audio-workstations/suno-studio-review/
    note: "Review of the first version (6/10): useful track editing and EQ, but results were inconsistent, with audio artefacts."
  - outlet: "MusicRadar"
    title: "Suno's Studio 2.0 adds an AI chatbot that can control your project, transform sounds and generate custom plugins"
    url: https://www.musicradar.com/music-tech/sunos-studio-2-0-adds-an-ai-chatbot-that-can-control-your-project-transform-sounds-and-generate-custom-plugins
    date: "2026-08"
    note: "News on version 2.0: Studio Chat, MIDI, effects, automation and plugins designed from a prompt."
  - outlet: "MusicTech"
    title: "Suno Studio 2.0: Here's everything you need to know about Suno's upgraded DAW"
    url: https://musictech.com/news/gear/suno-studio-2-0-upgrade-new-features/
    date: "2026-08"
    note: "Rundown of the 2.0 features and that Studio needs the Premier plan."
  - outlet: "Gearnews"
    title: "Suno Studio: When the DAW has Ideas of its Own - Now Available!"
    url: https://www.gearnews.com/suno-studio-tech/
    date: "2025-09"
    note: "Launch news for the first version, billed as a generative audio workstation."
  - outlet: "TechCrunch"
    title: "Suno snaps up WavTool for its AI music editing tools amid ongoing dispute with music labels"
    url: https://techcrunch.com/2025/06/26/suno-snaps-up-wavtool-for-its-ai-music-editing-tools-amid-ongoing-dispute-with-music-labels/
    date: "2025-06"
    note: "Suno's purchase of the browser DAW WavTool, months before Studio launched."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/suno
      note: "linked from the suno.com/studio footer"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@suno
    - label: Instagram
      url: https://www.instagram.com/sunomusic
    - label: TikTok
      url: https://www.tiktok.com/@sunomusic
    - label: X
      url: https://x.com/suno
  sentiment: "Press likes the idea of generating parts inside a multitrack timeline; MusicTech's review of version 1 found the results inconsistent and noted audio artefacts. Version 2.0 added the MIDI, effects and automation reviewers had asked for."
used_by: []
---

## Summary
Suno's browser-based "generative audio workstation": a multitrack DAW where you can import audio or start from a Suno song, then generate new stems, loops and alternate takes that fit your project's key and tempo. Version 2.0 added MIDI tracks with a built-in synth, effects, automation, stem separation and a chat bar that edits the project and builds custom effects from a description. It is for Suno Premier subscribers who want to shape and finish AI-assisted songs and export audio, stems or MIDI to another DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- AI DAW / prompt-based → suggest: generative + high-level (done)

## Missing / to check
- Images: the official landing-page images (cdn-o.suno.com) and help-centre screenshots (usw2.frontkb-cdn.com) are blocked from this session; the two images are crops of official Suno video thumbnails. Swap for landing-page images when those hosts are reachable.
- Is Studio desktop-only? MusicTech says it runs only on desktop; Suno's FAQ just says it's browser-based. Platforms set to Web.
- Training data / licensing questions around Suno's models are outside this listing; MusicRadar reports Suno rebuilt its models with licensed music (not opened).
- Famous use: none found. Reddit not searchable from this session.
- First release 25 Sep 2025 ("Introducing Suno Studio" in Suno's release notes).

## History
- 2026-12-08 created and published by agent (batch 11, thin shelves), requested by Gad; filed under New & experimental: Suno calls it "a first-of-its-kind browser-based generative audio workstation" combining DAW editing with AI generation. Tagged ai.
- 2026-12-09 differentiators re-checked against new shelf peer `hooktheory-hookpad` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `five12-numerology` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (cacophony, solid-sound-psx); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `chunk-daw` (Steam round): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) 1bitdragon, chipforge, tinychip-workstation (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) abc-music-maker, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) foreverloops-beats, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (craft-forge-synth); still hold, `vs` updated (Claude).
