---
schema_version: 13
name: "MangledVerb"
slug: eventide-mangledverb
developer: Eventide
developer_note: "US maker of studio effects hardware and plug-ins, best known for its harmonizers and reverbs"
category: effects/reverb
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.14+ (Apple Silicon and Intel) · Windows 10+, 64-bit · also VST2 · iLok account required (no dongle needed) · iOS/iPadOS 11+ as AUv3 and standalone app"
formats: [VST3, AU, AAX, AUv3, Standalone]
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 99, note: "plug-in, Eventide's site" }
  - { label: "iPhone / iPad", platforms: [iOS], usd: 7.99, note: "App Store" }
price_model: paid
price_note: "Free 14-day desktop demo · often on sale on Eventide's site · also in Eventide's Anthology bundles"
difficulty: intermediate
difficulty_reason: "One screen of familiar reverb knobs plus a drive stage and 180+ presets; the Ribbon, HotSwitch and the drive-reverb interplay take some exploring."
first_release: "2017-11"
first_release_confidence: high
last_update: "2024-03"
last_update_note: "Desktop installers are at version 2.10.8 (undated on Eventide's downloads page); the iOS app's latest version, 2.7.21, is dated 6 March 2024 on the App Store"
added: 2026-12-08
differentiators:
  - text: "A pre-delay feeds a stereo reverb that runs into a distortion stage, with drive going from soft clipping to overdrive; the algorithm first ran in Eventide's Eclipse rack and H9 pedal."
    vs: &peers [arturia-rev-intensity, arturia-rev-spring-636, arturia-rev-plate-140, arturia-rev-ocean, baby-audio-crystalline, brainworx-bx-aura, arturia-rev-lx-24, brainworx-bx-rooms, fabfilter-pro-r, native-instruments-rc-48, native-instruments-raum, native-instruments-rc-24, polyverse-comet, soundtoys-superplate, spitfire-audio-air-studios-reverb, soundtoys-spaceblender, u-he-protoverb, unfiltered-audio-tails, valhalla-futureverb, valhalla-room, waves-abbey-road-reverb-plates, waves-atlas-reverb, unfiltered-audio-silo, valhalla-plate, valhalla-supermassive, u-he-twangstrom, valhalla-shimmer, valhalla-vintageverb, waves-abbey-road-chambers, waves-ir360-convolution-reverb, waves-ir-live-convolution-reverb, waves-h-reverb-hybrid-reverb, waves-manny-marroquin-reverb, waves-ir1-convolution-reverb, waves-magma-springs, waves-ir-l-convolution-reverb, waves-renaissance-reverb, waves-trueverb, waves-oneknob-wetter, eventide-blackhole, rob-papen-rp-verb-2, eventide-shimmerverb, eventide-temperance-pro, eventide-tverb, sinevibes-hollow, sinevibes-luminance, zynaptiq-adaptiverb, relab-lx480-essentials, audiothing-fog-convolver-2, izotope-equinox, antares-vocal-reverb, nugen-audio-paragon, wave-alchemy-pulse, modeaudio-airspace, auburn-sounds-selene, audimancy-church]
  - text: "A Ribbon control sweeps between two settings of any knobs, playable from MIDI or automation, and HotSwitch jumps to a second stored setting."
    vs: *peers
  - text: "Wobble detunes the tail, and Mix Lock keeps the wet/dry mix fixed while browsing presets."
    vs: *peers
  - text: "Also sold as an iPhone and iPad app that runs standalone or as an AUv3."
    vs: *peers
keywords:
  - k: gritty
    why: "The reverb runs into a distortion stage, from soft clipping to overdrive."
  - k: aggressive
    why: "Eventide pitches it for ripping distortion and aggressive leads."
  - k: spacey
    why: "Turning up Size and drive gives large, spacey soundscapes."
  - k: lush
    why: "With drive low it works as a plain, lush stereo reverb."
  - k: experimental
    why: "Mangled, distorted tails and ribbon morphs for sound design."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.eventideaudio.com/plug-ins/mangledverb/
stores:
  - label: "App Store (iOS)"
    url: https://apps.apple.com/us/app/mangledverb/id1463787067
links:
  - label: Developer
    url: https://www.eventideaudio.com/plug-ins/mangledverb/
  - label: "User guide"
    url: https://www.eventideaudio.com/downloads/mangledverb-user-guide
  - label: "Free demo"
    url: https://www.eventideaudio.com/demo?product=MangledVerb
  - label: Equipboard
    url: https://equipboard.com/items/eventide-mangledverb
images:
  - src: /images/tools/eventide-mangledverb/interface.webp
    alt: "MangledVerb window: Mix, Decay, Size, Pre Delay, Lows and Highs knobs on the top row, Softclip, Level, Wobble, Freq and Mids below, input and output faders, the ribbon strip, and Active, HotSwitch and Tap buttons"
    source: "Image: Eventide"
    permission: "official site, https://www.eventideaudio.com/plug-ins/mangledverb/, downloaded 2026-12-08 (product page image)"
  - src: /images/tools/eventide-mangledverb/drive-controls.webp
    alt: "Close-up of MangledVerb's controls with the drive knob switched to Overdrive, its Level, Wobble and Freq knobs, the ribbon strip and the HotSwitch button"
    source: "Image: Eventide"
    permission: "official site, https://www.eventideaudio.com/plug-ins/mangledverb/, downloaded 2026-12-08 (product page image, cropped by Eventide)"
demos:
  - title: "Eventide MangledVerb Reverb Distortion Plugin Demo (AAX, VST AU, AUv3)"
    youtube_id: "FiKQ-7lHWxs"
    source: "Eventide Audio (YouTube)"
    official: true
  - title: "MangledVerb Distortion Reverb Plugin (VST, AU, AAX, AUv3) Guitar Demo"
    youtube_id: "ftLDXtH1-EA"
    source: "Eventide Audio (YouTube)"
    official: true
  - title: "Eventide's Haunted Reverb, MangledVerb"
    youtube_id: "yigH3OWZsbs"
    source: "Eventide Audio (YouTube)"
    official: true
  - title: "MangledVerb by Eventide - AUv3 Reverb Effect With Distortion - iPad Demo"
    youtube_id: "cogZYcQXsyw"
    source: "The Sound Test Room (YouTube)"
    official: false
  - title: "Eventide MangledVerb for iOS | Demo and Sound Test"
    youtube_id: "6GLylXfjqsE"
    source: "TheAudioDabbler (YouTube)"
    official: false
  - title: "Eventide MangledVerb Sounds Great on iPad!"
    youtube_id: "akcswdxbd5Y"
    source: "Electronisounds Audio (YouTube)"
    official: false
  - title: "Eventide MangledVerb iOS Out Now !"
    youtube_id: "Bl154G2i7CM"
    source: "Todd Smith Music (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Eventide MangledVerb"
    url: https://www.soundonsound.com/reviews/eventide-mangledverb
    date: "2018-03"
    note: "Review by Paul White: clean at low drive, gritty when pushed; suggests a top cut for heavy settings."
  - outlet: "MusicRadar"
    title: "Eventide MangledVerb review"
    url: https://www.musicradar.com/reviews/eventide-mangledverb
    date: "2018-04"
    note: "Computer Music review: likes the Ribbon, HotSwitch and presets; finds the layout unintuitive."
  - outlet: "Rekkerd.org"
    title: "MangledVerb reverb plugin (VST/AU/AAX) from Eventide now available"
    url: https://rekkerd.org/mangledverb-reverb-plugin-vstauaax-from-eventide-now-available/
    date: "2017-11"
    note: "Desktop release news."
  - outlet: "Synthtopia"
    title: "Eventide Intros MangledVerb For iOS, Mac & Window"
    url: https://www.synthtopia.com/content/2019/11/03/eventide-intros-mangledverb-for-ios-mac-window/
    date: "2019-11"
    note: "News of the iOS version."
  - outlet: "Gearnews"
    title: "Eventide MangledVerb scrapes and growls at Mac, Windows and now iOS"
    url: https://www.gearnews.com/eventide-mangledverb-scrapes-and-growls-at-mac-windows-and-now-ios/
    date: "2019-11"
    note: "iOS release news with a feature rundown."
community:
  places:
    - type: Forum
      status: official
      url: https://www.eventideaudio.com/forums/
      note: "Eventide user forums, linked from the site header"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/eventideaudio
    - label: Instagram
      url: https://instagram.com/eventideaudio
    - label: TikTok
      url: https://tiktok.com/@eventideaudio
    - label: Facebook
      url: https://facebook.com/eventide
    - label: X
      url: https://x.com/eventideaudio
    - label: Threads
      url: https://www.threads.com/@eventideaudio
used_by:
  - who: "Ronit Kirchman (film, TV and game composer, 'Pretty Little Liars: Summer School')"
    what: "Uses MangledVerb for subtle and gritty reverb textures; it was in frequent use on 'Pretty Little Liars: Summer School' (Eventide press release on Mix, 2024)."
    source_url: https://www.mixonline.com/the-wire/award-winning-film-tv-and-game-composer-ronit-kirchman-explores-the-universe-of-sonic-possibilities-with-eventide-plug-ins
---

## Summary
A reverb that feeds into distortion: a pre-delay drives a stereo reverb, which then runs through a drive stage that goes from soft clipping to overdrive, with three-band EQ and a Wobble control that detunes the tail. A Ribbon morphs between two settings and HotSwitch jumps to a second one, both playable from MIDI. Ported from Eventide's H9 pedal, it suits producers and guitarists who want anything from a plain reverb to dirty, distorted spaces on drums, synths and guitars.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- haunted (Eventide's own video title "Haunted Reverb") → suggest: dark or spacey
- distorted → suggest: gritty

## Missing / to check
- Used by: Ronit Kirchman's use comes from an Eventide press release published on Mix's "The Wire" newswire, so it is developer-sourced. Eventide's product page also lists "Artists Using MangledVerb" (Dälek, Serge Bulat, Stewart Cararas, Billy Ray Cyrus, Joe Perry, Simple Plan) with no context; they aren't listed, since they may use the H9 pedal algorithm rather than the plug-in. No Sound On Sound Inside Track or similar mention found.
- last_update: desktop version 2.10.8 is undated on Eventide's downloads page; "2024-03" is the iOS app's latest dated release.
- Price: $99 is the list price on Eventide's page (on sale at $49.50 when read). Launch price was $49 intro / $79 (2017–18); 2019 news gave $29–30 desktop and $14.99 iOS, so list prices have changed over time. No euro price shown. iOS $7.99 read on the US App Store.
- Differentiators: distortion alone isn't unique on the Reverb shelf (bx_aura, Twangstrom, Manny Marroquin Reverb, Comet have drive/saturation); the reverb-into-distortion order and H9 origin are stated as the trait, with no "only" claim.
- Plugin Boutique and other retailers not checked for list price.
- Reddit, Instagram and TikTok not checked. Note: Audio Damage once sold an unrelated plug-in called "Mangleverb"; don't confuse the two.
- Eventide's product page says it is ported from the H9 Harmonizer; the Eclipse origin is from Sound On Sound's review and later news, not Eventide's current page. Not tagged `emulation`: it is Eventide's own algorithm, not a model of a circuit.

## History
- 2026-12-08 created and published by Claude (agent loop, listings) from the scout queue; filed under Reverb: Eventide's page calls it "a unique effect combining reverb and distortion" (tagline "Lush Reverb, Ripping Distortion"), its signal path is reverb first then distortion, and Plugin Boutique sells it under Effects / Reverb.
- 2026-12-08 differentiators re-checked against new shelf peers (eventide-blackhole); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (rob-papen-rp-verb-2); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (eventide-shimmerverb); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (eventide-temperance-pro, eventide-tverb, sinevibes-hollow, sinevibes-luminance, zynaptiq-adaptiverb, relab-lx480-essentials, audiothing-fog-convolver-2, izotope-equinox); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (antares-vocal-reverb, nugen-audio-paragon, wave-alchemy-pulse, modeaudio-airspace); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (auburn-sounds-selene, audimancy-church); still hold, `vs` updated (Claude).
