---
schema_version: 13
name: "Evil Otto"
slug: audio-damage-evil-otto
developer: Audio Damage
developer_note: "US plugin company known for characterful effects and synths"
category: effects/dynamics
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "macOS 10.13+ (Universal Binary 2): CLAP, VST3, AAX, AU · Windows 10+: CLAP, VST3, AAX · Linux (Ubuntu 20+): CLAP, VST3, LV2 · 64-bit DAW required · iPhone and iPad (iOS 13+ per Audio Damage, 12+ per the App Store) as AUv3 · no DRM"
formats: [VST3, AU, AAX, CLAP, LV2, AUv3]
prices:
  - { label: "Desktop", platforms: [macOS, Windows, Linux], usd: 0, note: "free download for joining Audio Damage's mailing list" }
  - { label: "iPhone / iPad", platforms: [iOS], usd: 2.99, note: "App Store (AUv3)" }
price_model: freemium
price_note: "The desktop plugin is free with no trial, nag screen or expiry: join Audio Damage's mailing list on the product page and a download link is emailed · the iOS AUv3 is a separate App Store purchase ($2.99 at launch per Rekkerd, Synthtopia and BPB; the App Store showed it as free on 9 Dec 2026)"
difficulty: beginner
difficulty_reason: "Drop it on a track and set Depth; per-band thresholds, Time and sidechain are there for finer control."
first_release: "2026-03"
first_release_confidence: high
last_update: "2026-03"
last_update_note: "iOS version 1.0 released 24 Mar 2026 (App Store); no later desktop version found"
added: 2026-12-09
differentiators:
  - text: "An OTT-style three-band compressor with upward and downward strength controls, per-band thresholds and an external sidechain input with a Listen mode."
    vs: &peers [arturia-bus-peak, arturia-bus-transient, arturia-comp-diode-609, arturia-comp-fet-76, arturia-comp-tube-sta, arturia-comp-vca-65, baby-audio-beat-slammer, baby-audio-i-heart-ny, baby-audio-ihny-2, baby-audio-parallel-aggressor, brainworx-bx-clipper, brainworx-bx-glue, brainworx-bx-limiter-true-peak, brainworx-bx-townhouse-buss-compressor, brainworx-bx-xl, elysia-alpha-compressor, fabfilter-pro-c, fabfilter-pro-ds, fabfilter-pro-g, fabfilter-pro-l, fabfilter-pro-mb, mastering-the-mix-limiter, minimal-audio-fuse-compressor, native-instruments-solid-bus-comp, native-instruments-solid-dynamics, native-instruments-supercharger, native-instruments-supercharger-gt, native-instruments-transient-master, native-instruments-vc-160, native-instruments-vc-2a, native-instruments-vc-76, pulsar-audio-1178, relab-176, shadow-hills-mastering-compressor, softube-vca-compressor, soundtoys-devil-loc-deluxe, spl-iron, spl-transient-designer-plus, u-he-presswerk, unfiltered-audio-g8, unfiltered-audio-zip, vertigo-vsc-2, waves-abbey-road-rs124, waves-api-2500, waves-bass-rider, waves-bss-dpr-402, waves-c1-compressor, waves-c4-multiband-compressor, waves-c6-multiband-compressor, waves-cla-2a, waves-cla-3a, waves-cla-76, waves-dbx-160, waves-deesser, waves-emo-d5-dynamics, waves-h-comp-hybrid-compressor, waves-idx-intelligent-dynamics, waves-kramer-pie-compressor, waves-l1-ultramaximizer, waves-l2-ultramaximizer, waves-l3-16-multimaximizer, waves-l3-multimaximizer, waves-l4-ultramaximizer, waves-linear-phase-multiband-compressor, waves-magma-stressbox, waves-manny-marroquin-tone-shaper, waves-manny-marroquin-triple-d, waves-maxxvolume, waves-mv2, waves-oneknob-louder, waves-oneknob-pressure, waves-oneknob-pumper, waves-playlist-rider, waves-pse, waves-puigchild-compressor, waves-renaissance-axx, waves-renaissance-compressor, waves-renaissance-deesser, waves-renaissance-vox, waves-sibilance, waves-smack-attack, waves-spherix-immersive-compressor-limiter, waves-ssl-g-master-buss-compressor, waves-trans-x, waves-v-comp, waves-vocal-rider, xfer-ott, ik-multimedia-comprexxor, zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2, techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000]
  - text: "The only free plugin on this shelf with a native Linux build (CLAP, VST3, LV2), and the only tool here with both Linux and iOS versions."
    vs: *peers
  - text: "A large scrolling waveform shows input against output, above in, threshold and out meters for each band."
    vs: *peers
keywords:
  - k: aggressive
    why: "Heavy upward and downward multiband squashing that makes sounds louder and denser."
  - k: detailed
    why: "Upward compression lifts quiet detail in every band."
  - k: cheap-but-special
    why: "Free on desktop, a few dollars on iOS."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.audiodamage.com/pages/evil-otto
stores:
  - label: App Store (iOS)
    url: https://apps.apple.com/us/app/evil-otto/id6760843522
links:
  - label: Developer (free desktop download)
    url: https://www.audiodamage.com/pages/evil-otto
  - label: Manual (PDF)
    url: https://audio-damage-inc.github.io/manuals/Evil_Otto_Manual.pdf
images:
  - src: /images/tools/audio-damage-evil-otto/interface.webp
    alt: "Evil Otto interface: scrolling input and output waveform above sidechain, input, depth, time, band gain, metering, strength and output controls"
    source: "Image: Audio Damage"
    permission: "official site, https://www.audiodamage.com/pages/evil-otto, downloaded 2026-12-09"
demos:
  - title: "Evil Otto by Audio Damage | Free for desktop, cheap AF for iOS"
    youtube_id: "Hh4UpGMmWjY"
    source: "e y l v y (YouTube)"
    official: false
  - title: "Exploring Audio Damage Evil Otto"
    youtube_id: "fSL9Wb1AMbc"
    source: "Field Tone Audio (YouTube)"
    official: false
  - title: "FREE OTT COMPRESSOR - Evil Otto by Audio Damage (No Talking)"
    youtube_id: "A82uHzctZw0"
    source: "Elektronick Musick (YouTube)"
    official: false
  - title: "Evil Otto - OTT Style Three Band Compressor with Sidechain from Audio Damage - Demo for the iPad"
    youtube_id: "tR8s0-FwtDw"
    source: "The Sound Test Room (YouTube)"
    official: false
  - title: "Audio Damage Evil OTT - Revisión en Español"
    youtube_id: "c-G2u2BmY2k"
    source: "Alonso Ararat (YouTube)"
    official: false
  - title: "Audio Damage Evil OTTO (gratuito)"
    youtube_id: "LZ1XlltBk_Q"
    source: "Sonidos Virtuales PRO (YouTube)"
    official: false
  - title: "Audio Damage Evil Otto (plugin demo, Japanese)"
    youtube_id: "eHCNnfF5vJQ"
    source: "DTMer_info (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "Synthtopia"
    title: "Audio Damage Intros Free Over-The-Top Compressor For Linux, Mac & Windows, Evil Otto"
    url: https://www.synthtopia.com/content/2026/04/01/audio-damage-intros-free-over-the-top-compressor-for-linux-mac-windows-evil-otto/
    date: "2026-04"
    note: "Launch news: free three-band OTT compressor on desktop, paid on iOS."
  - outlet: "Bedroom Producers Blog"
    title: "Audio Damage releases Evil Otto, a free OTT multiband compressor plugin"
    url: https://bedroomproducersblog.com/2026/03/24/audio-damage-evil-otto/
    date: "2026-03"
    note: "Launch news covering the controls, preset browser, colour schemes and system requirements."
  - outlet: "Gearnews"
    title: "Evil Otto: This Free OTT Compressor from Audio Damage Instantly Adds Punch to Your Mix"
    url: https://www.gearnews.com/evil-otto-audio-damage-freeware/
    date: "2026-03"
    note: "Freeware news with formats and how to get it."
  - outlet: "KVR Audio"
    title: "Audio Damage releases free \"Evil Otto\" OTT Compressor Plugin"
    url: https://www.kvraudio.com/news/audio-damage-releases-free-evil-otto-ott-compressor-plugin-66512
    date: "2026-03"
    note: "Launch news; notes presets carry over between iOS and desktop."
  - outlet: "Rekkerd.org"
    title: "Audio Damage launches Evil Otto free OTT compressor plugin"
    url: https://rekkerd.org/audio-damage-launches-evil-otto-free-ott-compressor-plugin/
    date: "2026-03"
    note: "Launch news."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/c/AudioDamageInc
    - label: Instagram
      url: https://www.instagram.com/audio.damage/
used_by: []
---

## Summary
Audio Damage's take on OTT-style compression: it splits the sound into low, mid and high bands and compresses each upward and downward at once, pushing quiet parts up and loud parts down. Depth, Time, Down and Up strength, per-band thresholds and gains, and an external sidechain with Listen mode shape how hard it squashes. Free on macOS, Windows and Linux; a paid AUv3 on iPhone and iPad. For anyone who wants dense, forward drums, synths, busses or whole mixes.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- iOS price: the developer page says the iOS version is a small paid purchase and launch coverage gives $2.99, but the App Store lookup returned "Free" (price 0) on 9 Dec 2026. Could be a sale or a price change; re-check.
- iOS minimum: Audio Damage says iOS 13+, the App Store says 12.0+.
- Gearnews and Synth Anatomy also list VST2; Audio Damage's page does not, so it is left out.
- No official demo video found; the developer's YouTube channel was not searched video by video.
- Reddit not searchable with our tools; sentiment not recorded.
- Manual PDF could not be read as text; Time range and crossover points not recorded.
- Famous use: searched Sound On Sound, MusicTech, MusicRadar, Attack and Equipboard; nothing found. An Equipboard article snippet describing it as a hardware model looked mistaken and was ignored.
- No official forum or Discord found on Audio Damage's site.

## History
- 2026-12-09 created and published by Claude from the discovery queue; filed under Dynamics: Audio Damage calls it a "free take on the OTT-style multiband compressor".
- 2026-12-09 differentiators re-checked against new shelf peer (ik-multimedia-comprexxor); still hold, `vs` updated (Claude, agent loop).
- 2026-12-09 differentiators re-checked against new shelf peers (zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000); still hold, `vs` updated (Claude).
