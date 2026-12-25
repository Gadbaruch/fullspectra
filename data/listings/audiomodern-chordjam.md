---
schema_version: 14
name: "Chordjam"
slug: audiomodern-chordjam
developer: Audiomodern
category: utilities/midi-tools
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.12 and up, Windows 10 and up (KVR, Plugin Boutique); iPad only on iOS (iPadOS 12 or later), as AUv3, standalone and Inter-App Audio, with Ableton Link and MIDI out over Wi-Fi or cable · KVR also lists CLAP and a desktop standalone (not confirmed elsewhere)"
formats: [VST3, AU, AAX, AUv3, Standalone]
price_model: paid
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 49, eur: 49, note: "Mac and Windows plug-in" }
  - { label: "iPad", platforms: [iOS], usd: 9.99, note: "App Store" }
price_note: "Desktop €49 regular (Synthtopia, KVR news) and $49 on KVR Marketplace, activation on three computers · the iPad app is a separate purchase · audiomodern.com not readable (Cloudflare check)"
difficulty: beginner
difficulty_reason: "Play a note and it answers with a chord; the randomisation pools, voicings and sequencer can be learned gradually."
first_release: "2021-05"
first_release_confidence: high
last_update: "2024-11"
last_update_note: "iPad 1.5.4 on the App Store (15 Nov 2024); desktop 1.5.3 on KVR (date not shown). Version 1.5 (May 2023) added MPE chord bending and the expansion-pack preset manager."
added: 2026-12-14
differentiators:
  - text: "Every note you play triggers a new chord, randomised within pools of scales, chord types, voicings, velocity and timing that you narrow or lock voice by voice."
  - text: "A sequencer writes its own progression patterns in robot mode or takes them by hand, with an arp mode, and 16 pads store chords to play live."
  - text: "MPE output bends each voice from one chord to the next, live or from the sequencer."
  - text: "Sold as a desktop plug-in and a separate low-cost iPad app (AUv3 and standalone) that sends MIDI to hardware and syncs over Ableton Link."
tags: [generative]
peers_checked: 2026-12-25
keywords:
  - k: generative
    why: "Chords, voicings and progression patterns come from user-guided randomisation."
  - k: scale-locked
    why: "You pick the key and scale type, and generated chords stay inside it."
  - k: real-time
    why: "Each incoming note triggers a fresh chord as you play."
  - k: evolving
    why: "Infinite mode and the robot sequencer keep changing the progression as it runs."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://audiomodern.com/shop/plugins/chordjam/
stores:
  - label: "Audiomodern shop (desktop)"
    url: https://audiomodern.com/shop/plugins/chordjam/
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/chordjam/id1525005035
links:
  - label: "Developer"
    url: https://audiomodern.com/shop/plugins/chordjam/
  - label: "Chordjam expansion packs"
    url: https://audiomodern.com/chordjam-packs/
  - label: "Community forum"
    url: https://forum.audiomodern.com/
images:
  - src: /images/tools/audiomodern-chordjam/pads.webp
    alt: "Chordjam on iPad: scale, chord type, voices, velocity and timing controls above 16 chord pads and a note keyboard"
    source: "Image: Audiomodern"
    permission: "official store page, https://apps.apple.com/us/app/chordjam/id1525005035 (iPad screenshot 3, cropped to the screen), downloaded 2026-12-14"
  - src: /images/tools/audiomodern-chordjam/ui.webp
    alt: "Chordjam's main view with the voice, velocity and time lanes and the current chord, Fm11, shown above the keyboard"
    source: "Image: Audiomodern"
    permission: "official store page, https://apps.apple.com/us/app/chordjam/id1525005035 (iPad screenshot 4, cropped to the screen), downloaded 2026-12-14"
demos:
  - title: "CHORDJAM by Audiomodern | The Ultimate Chord Machine"
    youtube_id: "Mgcs6IlSDOk"
    source: "Audiomodern (YouTube)"
    official: true
  - title: "CHORDJAM by Audiomodern | Chord Creation Section"
    youtube_id: "-o_qZkGEbSw"
    source: "Audiomodern (YouTube)"
    official: true
  - title: "CHORDJAM by Audiomodern | in Action - Studio Jam"
    youtube_id: "ieaPYWwToQ4"
    source: "Audiomodern (YouTube)"
    official: true
  - title: "Audiomodern Chordjam - Tutorial Part 1: Getting Started"
    youtube_id: "JyH_CqnFGyM"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
  - title: "Audiomodern Chordjam - Tutorial / Demo MPE, Chord Bending"
    youtube_id: "frLVFCeCXR0"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
  - title: "Preset Browsing in ChordJam by Audiomodern"
    youtube_id: "Mc1U-_aQaRI"
    source: "ADSR Music Production Tutorials (YouTube)"
    official: false
  - title: "ChordJam Ios app by Audiomodern - Demo"
    youtube_id: "LIJxp8AOTZA"
    source: "e y l v y (YouTube)"
    official: false
  - title: "ChordJam by AudioModern Review and Demo | The Best Chord Plugin"
    youtube_id: "eULCPrpIX_4"
    source: "Al Be (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Audiomodern Chordjam 1.5 review"
    url: https://www.musicradar.com/reviews/audiomodern-chordjam-15-review
    date: "2023-06"
    note: "Review of version 1.5: up to five voices, 54 chord shapes, randomisation pools and a robot sequencer; wishes the MPE bends went further."
  - outlet: Attack Magazine
    title: "How To Use MPE With Chordjam 1.5"
    url: https://www.attackmagazine.com/technique/tutorials/how-to-use-mpe-with-chordjam-1-5/
    date: "2023-06"
    note: "Step-by-step tutorial driving Live's Wavetable from Chordjam to get progressions that bend between chords."
  - outlet: KVR Audio
    title: "Audiomodern updates Chordjam to v1.5 - introduces MPE and more"
    url: https://www.kvraudio.com/news/audiomodern-updates-chordjam-to-v1-5---introduces-mpe-and-more-57909
    date: "2023-05"
    note: "Update news: MPE chord bending, a preset manager for expansion packs and free packs."
  - outlet: gearnews.com
    title: "Audiomodern Chordjam: Not your guitar teacher's chord book!"
    url: https://www.gearnews.com/audiomodern-chordjam-not-your-guitar-teachers-chord-book/
    date: "2021-05"
    note: "Launch news: chords of up to six voices, trigger modes for what gets randomised, and a pattern sequencer."
  - outlet: Synthtopia
    title: "Audiomodern Intros Chordjam Realtime Compositional Assistant"
    url: https://www.synthtopia.com/content/2021/05/29/audiomodern-intros-chordjam-realtime-compositional-assistant/
    date: "2021-05"
    note: "Launch news for Mac, Windows and iPad, with the feature list and the €49 regular price."
community:
  places:
    - type: Forum
      status: official
      url: https://forum.audiomodern.com/
      note: "Has a Chordjam category for feature requests"
    - type: Discord
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/c/audiomodern/videos
  sentiment: "Store and KVR reviewers find it quick for getting past a blank page and like the control over what gets randomised and the MPE bends; some find editing single chords confusing, and one commenter felt the scale setting overrides the chosen chord type. Reddit was not reachable for this check."
used_by: []
---

## Summary
A MIDI chord generator: each note you send it comes out as a chord, built from the scale, chord type and voicing settings you choose, with as much or as little randomisation as you allow. A sequencer turns chords into patterns and progressions, either by hand or generated for you, and the results drag into your DAW as MIDI or play any instrument, including MPE synths that glide between chords. It runs as a plug-in on Mac and Windows and as an iPad app, and suits producers looking for chord ideas without working them out on a keyboard.
