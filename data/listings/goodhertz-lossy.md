---
schema_version: 13
name: "Lossy"
slug: goodhertz-lossy
developer: Goodhertz
developer_note: "Goodhertz, Inc., maker of Vulf Compressor, Tupe, Megaverb and other plug-ins"
category: effects/lo-fi-degrade
platforms: [macOS, Windows]
platforms_note: "macOS 10.13 or later (AU, AAX, VST, VST3) · Windows 10 or later (AAX, VST, VST3) · 64-bit only · needs a free Goodhertz.com account · installed with the all-plugins bundle"
formats: [VST3, AU, AAX]
price_usd: 79
price_model: paid
price_note: "$79 on the official page (9 Dec 2026) · 30-day free trial"
difficulty: beginner
difficulty_reason: "One page of main controls and many presets; an advanced page adds finer settings."
first_release: "2015"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Goodhertz bundle 3.15.0 on 20 Nov 2026 (downloads page); Lossy was started in June 2014 and Goodhertz's blog post about it dates from 2015 (official page)"
added: 2026-12-09
differentiators:
  - text: "Built around the sound of heavily compressed digital audio (low-bitrate mp3s, broken phone calls, streaming video) rather than tape, vinyl or bit depth."
    vs: &peers [arturia-tape-mello-fi, baby-audio-super-vhs, izotope-vinyl, native-instruments-bite, native-instruments-tape-wobble, neold-warble, unfiltered-audio-lo-fi-af, unfiltered-audio-needlepoint, waves-abbey-road-vinyl, waves-retro-fi, waves-rogue-samptone, xfer-delta-modulator, softube-dirty-tape, xln-audio-rc-20-retro-color, crash-united-funkloch, isocube-bitcrusher-fx, isocube-cassette-tape-bouncer]
  - text: "Loss modes include packet loss, and a reverb section can sit before or after the codec effect."
    vs: *peers
  - text: "Also exists as a hardware guitar pedal, made with Chase Bliss."
    vs: *peers
keywords:
  - k: lo-fi
    why: "Goodhertz calls it 'the infinitely desirable sound of crappy mp3's, broken cellphones, streaming videos'."
  - k: glitchy
    why: "Packet-loss modes drop and smear chunks of audio like a failing stream."
  - k: gritty
    why: "Producers quoted on the page use it to add grit and 'eff up' samples and vocals."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://goodhertz.com/lossy/
stores: []
links:
  - label: "Developer"
    url: https://goodhertz.com/lossy/
images:
  - src: /images/tools/goodhertz-lossy/ui-1.webp
    alt: "Lossy plug-in window with Verb, Filter and Loss sections, a Dry/Lossy mix slider and the 'Digital Garbage' preset loaded"
    source: "Image: Goodhertz (YouTube video frame)"
    permission: "official video, https://www.youtube.com/watch?v=GaMWhk-ZE4M (Goodhertz, Inc.), frame cropped to the plug-in window, downloaded 2026-12-09; shows v3.7.3; official screenshots are on manuals.goodhertz.com, which wasn't reachable here"
  - src: /images/tools/goodhertz-lossy/ui-2.webp
    alt: "Lossy plug-in window in 'Standard + Packet Loss' mode with the reverb set to Post and the 'Digital Raindrops (in a Cave)' preset loaded"
    source: "Image: Goodhertz (YouTube video frame)"
    permission: "official video, https://www.youtube.com/watch?v=GaMWhk-ZE4M (Goodhertz, Inc.), frame cropped to the plug-in window, downloaded 2026-12-09; shows v3.7.3"
demos:
  - title: "Goodhertz Lossy — A Tour of the Presets (Drums)"
    youtube_id: "GaMWhk-ZE4M"
    source: "Goodhertz, Inc. (YouTube)"
    official: true
  - title: "LOSSY: Goodhertz Plugin vs. Chase Bliss Pedal | Full Demo and Review"
    youtube_id: "MSiqJv-f3iE"
    source: "Happy Mag (YouTube)"
    official: false
  - title: "Plugin Overview 3: Lossy by Goodhertz! I can have fun with this thing for hours!"
    youtube_id: "U09O_hcy4ew"
    source: "Lupit (YouTube)"
    official: false
  - title: "GoodHertz - Lossy Plugin"
    youtube_id: "NTrqUfo3Tmc"
    source: "Grant Fontyn (YouTube)"
    official: false
  - title: "Goodhertz Lossy demonstration"
    youtube_id: "iQXN1EXlDss"
    source: "1kwaves (YouTube)"
    official: false
  - title: "How to Sound Like Phoebe Bridgers"
    youtube_id: "QtalnE-5t3o"
    source: "AudioHaze (YouTube)"
    official: false
mentions:
  - outlet: Sound On Sound
    title: "Goodhertz Plug-ins"
    url: https://www.soundonsound.com/reviews/goodhertz-plug-ins
    note: "Review of Goodhertz plug-ins; describes Lossy's low-fidelity digital playback options."
  - outlet: MusicRadar
    title: "Chase Bliss teams up with Goodhertz for the Lossy, a pedal to add “all the nasty and beautiful mistakes of heavily deconstructed digital audio” to your guitar tone"
    url: https://www.musicradar.com/news/chase-bliss-goodhertz-lossy
    date: "2023-11-24"
    note: "News on the hardware pedal version."
  - outlet: bonedo
    title: "Goodhertz Lossy Test"
    url: https://www.bonedo.de/artikel/goodhertz-lossy-test
    lang: de
    note: "German review of an early, Mac-only version."
community:
  places:
    - type: Forum
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@goodhertz
used_by: []
---

## Summary
An effect plug-in that makes audio sound like heavily compressed digital files: low-bitrate mp3s, phone calls, streaming video and dropped internet audio. It recreates codec artefacts in real time, with loss modes including packet loss, speed and amount controls, a filter, a reverb that can sit before or after the effect, and a dry/wet mix. Goodhertz built it in 2014 after a producer asked for a drum fill to sound like an early-2000s mp3. It suits producers and mixers who want digital degradation, glitches and "underwater" textures on drums, vocals, guitars or whole mixes.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- digital (not in the Feels list)

## Missing / to check
- Official screenshots live on manuals.goodhertz.com (not reachable here); current images are frames from Goodhertz's own video and show v3.7.3. Replace with a current official screenshot when possible.
- Famous-use leads listed on the developer page, not independently read: Phoebe Bridgers (Punisher, "Savior Complex"), Lorde "Shapeshifter" (Tape Notes ep. 158), Loyle Carner (Tape Notes ep. 102), Lizzy McAlpine "Two Elevens", Jane Remover, Omar Apollo (producer Teo Halm), Olivia Rodrigo's Songline performance (mixer Jeremy SH Griffith), Charlie Puth, Bad Snacks. Check against the Tape Notes episodes before adding to used_by.
- bonedo's review (search result) covers an early Mac-only version at $49. A MusicTech page couldn't be confirmed; not listed.
- Exact first release date not found (2015 from the blog post date on the official page).

## History
- 2026-12-09 created and published by agent (batch 15B), requested by Gad; filed under Effects › Lo-fi & degrade: Goodhertz describes it as "Digital artifacts, on demand… the infinitely desirable sound of crappy mp3's". Facts from goodhertz.com (product page, downloads, FAQ), search results and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers `softube-dirty-tape`, `xln-audio-rc-20-retro-color` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (crash-united-funkloch); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): isocube-bitcrusher-fx, isocube-cassette-tape-bouncer joined the shelf; differentiators still hold, added to `vs`.
