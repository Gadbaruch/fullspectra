---
schema_version: 14
name: "Thesys"
slug: sugar-bytes-thesys
developer: Sugar Bytes
category: utilities/midi-tools
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.13 or higher (Intel and Apple Silicon) · Windows 7 or higher, 64-bit · iPad app (AUv3, standalone) needs iPadOS 17.6 or later"
formats: [VST3, AU, AAX, AUv3, Standalone]
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 99, note: "plug-in and standalone, Sugar Bytes store" }
  - { label: "iPad", platforms: [iOS], usd: 19.99, note: "free download; full version is a $19.99 in-app purchase" }
price_model: paid
price_note: "Free demo for macOS and Windows · VST2 also included (Windows and Mac); on Mac it also runs as an Audio Unit MIDI FX"
difficulty: intermediate
difficulty_reason: "Painting steps and randomising is quick; routing its MIDI out in a host and learning the performance and modulation lanes take some time."
first_release: "2009"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "Desktop 1.7.3 (native AAX on Apple Silicon); iPad 1.5.3 on 27 Oct 2026 (App Store)"
added: 2026-12-09
keywords:
  - k: evolving
    why: "Each lane can loop at its own length, so pitch, velocity and modulation drift against each other."
  - k: live
    why: "A performance keyboard mode selects patterns and fires real-time actions like half speed, looper and retrigger."
  - k: scale-locked
    why: "Set a root and scale and no out-of-key note slips into the pitch lane."
  - k: real-time
    why: "Randomise and mutate functions rewrite patterns on the fly while it plays."
differentiators:
  - text: "Five step lanes (pitch, velocity, gate, performance and up to eight MIDI CC modulation lanes) can each loop at their own length."
  - text: "A performance mode splits the keyboard into pattern select, eight real-time actions (looper, half speed, retrigger, mute…) and transpose."
  - text: "Per-step performance lane adds pitch bends from 20 shapes, chords and note rolls; a built-in synth plays patterns without a separate instrument."
peers_checked: 2026-12-08
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://sugar-bytes.de/thesys
stores:
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/thesys/id655513441
links:
  - label: "Developer"
    url: https://sugar-bytes.de/thesys
  - label: "Thesys for iPad (App Store)"
    url: https://apps.apple.com/us/app/thesys/id655513441
images:
  - src: /images/tools/sugar-bytes-thesys/ui-1.webp
    alt: "Thesys main window: pitch, velocity, gate time, performance and modulation lanes, with the action section and pattern sequencer on the right"
    source: "Image: Sugar Bytes"
    permission: "official site, https://sugar-bytes.de/thesys (s1.jpg), downloaded 2026-12-09"
  - src: /images/tools/sugar-bytes-thesys/ui-2.webp
    alt: "Thesys action section (gate time, velo gate, looper, slow down, retrigger, half speed, manual step, mute) and pattern sequencer, enlarged over the main window"
    source: "Image: Sugar Bytes"
    permission: "official site, https://sugar-bytes.de/thesys (block3.jpg), downloaded 2026-12-09"
  - src: /images/tools/sugar-bytes-thesys/ui-3.webp
    alt: "Thesys performance lane with chord and bend steps, and a modulation lane sending CC values, enlarged over the main window"
    source: "Image: Sugar Bytes"
    permission: "official site, https://sugar-bytes.de/thesys (block2.jpg), downloaded 2026-12-09"
demos:
  - title: "Thesys"
    youtube_id: "Lsjz3Nv1Yyk"
    source: "Sugar Bytes (YouTube)"
    official: true
  - title: "Thesys Tutorial Part 1"
    youtube_id: "RtHd4leqIaE"
    source: "Sugar Bytes (YouTube)"
    official: true
  - title: "Thesys Tutorial Part 3"
    youtube_id: "GEpuTJk2AD4"
    source: "Sugar Bytes (YouTube)"
    official: true
  - title: "Sugar Bytes Thesys - Review and Quick Start Guide"
    youtube_id: "2Co5yCerCY0"
    source: "StateOfHead (YouTube)"
    official: false
  - title: "Checking Out Thesys by Sugar Bytes!"
    youtube_id: "63fmsVhuNF4"
    source: "Audio Plugin Deals (YouTube)"
    official: false
  - title: "Sugar Bytes Thesys Midi Step Sequencer - Tutorial Part 2: Pitch,Velocity,Gate,Performance Sequencers"
    youtube_id: "9HByQE41pws"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Sugar Bytes Turnado & Thesys"
    url: https://www.soundonsound.com/reviews/sugar-bytes-turnado-thesys
    date: "2013-12"
    note: "Joint review: deep and flexible, with a compact layout that is hard on the eyes and takes time to learn."
  - outlet: "MusicRadar"
    title: "Sugar Bytes Thesys review"
    url: https://www.musicradar.com/reviews/tech/sugar-bytes-thesys-221660
    date: "2009-10"
    note: "Review of the first version, seen as a strong live tool with a fiddly interface."
  - outlet: "Synthtopia"
    title: "'Extremely Powerful' MIDI Step Sequencer, Thesys, Now Available For iPad"
    url: https://www.synthtopia.com/content/2013/06/26/extremely-powerful-midi-step-sequencer-thesys-now-available-for-ipad/
    date: "2013-06"
    note: "News of the iPad version."
  - outlet: "rekkerd.org"
    title: "Sugar Bytes Thesys & Consequence updated to v1.5, includes 64-bit and standalone versions"
    url: https://rekkerd.org/sugar-bytes-thesys-and-consequence-updated-to-v1-5-64-bit-and-standalone/
    note: "Update news: 64-bit, standalone version, gate time multiplier."
community:
  places:
    - type: Forum
      status: official
      url: https://www.kvraudio.com/forum/viewforum.php?f=108
      note: "Sugar Bytes forum on KVR, linked as 'Forum' from sugar-bytes.de"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@SugarBytes
    - label: Instagram
      url: https://www.instagram.com/sugarbytesofficial
    - label: Facebook
      url: https://www.facebook.com/pages/Sugar-Bytes/242291244529
    - label: X
      url: https://x.com/sugar_bytes
    - label: TikTok
      url: https://www.tiktok.com/@sugarbytesofficial
  sentiment: "Reviews call it deep and good for live use; the recurring complaint is a small, dense interface, also on iPad."
used_by:
  - who: "Alex da Kid (producer of 'Love The Way You Lie', 'Airplanes')"
    what: "Named Thesys as one of the small-developer tools he uses, 'which allows you to trigger in super-weird ways'."
    source_url: https://www.soundonsound.com/people/alex-da-kid-football-music-recording
---

## Summary
A MIDI step sequencer plugin, standalone app and iPad app. You paint pitch, velocity and gate steps, add per-step bends, chords, rolls and MIDI CC modulation, chain up to 16 patterns, and send the result to any instrument or drag it out as a MIDI file. It's for electronic producers and live performers who build basslines, arps and riffs from patterns.
