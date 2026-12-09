---
schema_version: 13
name: "Pro-MB"
slug: fabfilter-pro-mb
developer: FabFilter
developer_note: "Amsterdam; founded 2002 by Frederik Slijkerman and Floris Klinkert"
category: effects/dynamics
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.13+ (Apple Silicon and Intel) \u00b7 Windows 7 to 11, 64- or 32-bit \u00b7 Also VST2 and AudioSuite \u00b7 iPad: separate App Store app (iPadOS 14+), standalone and AUv3"
formats: [VST3, AU, AAX, CLAP, AUv3]
price_model: paid
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 199, eur: 169, note: "plug-in" }
  - { label: "iPad", platforms: [iOS], usd: 39.99, note: "App Store" }
price_note: "30-day full desktop trial · also in FabFilter bundles"
difficulty: advanced
difficulty_reason: "FabFilter itself calls multiband dynamics notoriously hard to set up; the display helps, but band, range and side-chain choices need experience."
first_release: "2013-10"
first_release_confidence: high
last_update: "2026-04"
last_update_note: "v1.33 (installer dated April 2026); no new major version since launch"
added: 2026-12-07
differentiators:
  - text: "Add bands only where they're needed and drag them on the spectrum, instead of fixed crossover bands."
    vs: &peers [arturia-bus-peak, arturia-bus-transient, arturia-comp-diode-609, arturia-comp-fet-76, arturia-comp-tube-sta, arturia-comp-vca-65, baby-audio-beat-slammer, baby-audio-i-heart-ny, baby-audio-ihny-2, baby-audio-parallel-aggressor, brainworx-bx-clipper, brainworx-bx-glue, brainworx-bx-limiter-true-peak, brainworx-bx-townhouse-buss-compressor, brainworx-bx-xl, elysia-alpha-compressor, fabfilter-pro-c, fabfilter-pro-ds, fabfilter-pro-g, fabfilter-pro-l, native-instruments-solid-bus-comp, native-instruments-solid-dynamics, native-instruments-supercharger, native-instruments-supercharger-gt, native-instruments-transient-master, native-instruments-vc-160, native-instruments-vc-2a, native-instruments-vc-76, shadow-hills-mastering-compressor, soundtoys-devil-loc-deluxe, spl-iron, spl-transient-designer-plus, u-he-presswerk, unfiltered-audio-g8, unfiltered-audio-zip, vertigo-vsc-2, waves-abbey-road-rs124, waves-api-2500, waves-bass-rider, waves-bss-dpr-402, waves-c1-compressor, waves-c4-multiband-compressor, waves-c6-multiband-compressor, waves-cla-2a, waves-cla-3a, waves-cla-76, waves-dbx-160, waves-deesser, waves-emo-d5-dynamics, waves-h-comp-hybrid-compressor, waves-idx-intelligent-dynamics, waves-kramer-pie-compressor, waves-l1-ultramaximizer, waves-l2-ultramaximizer, waves-l3-16-multimaximizer, waves-l3-multimaximizer, waves-l4-ultramaximizer, waves-linear-phase-multiband-compressor, waves-magma-stressbox, waves-manny-marroquin-tone-shaper, waves-manny-marroquin-triple-d, waves-maxxvolume, waves-mv2, waves-oneknob-louder, waves-oneknob-pressure, waves-oneknob-pumper, waves-playlist-rider, waves-pse, waves-puigchild-compressor, waves-renaissance-axx, waves-renaissance-compressor, waves-renaissance-deesser, waves-renaissance-vox, waves-sibilance, waves-smack-attack, waves-spherix-immersive-compressor-limiter, waves-ssl-g-master-buss-compressor, waves-trans-x, waves-v-comp, waves-vocal-rider, xfer-ott, pulsar-audio-1178, relab-176, softube-vca-compressor, minimal-audio-fuse-compressor, mastering-the-mix-limiter, audio-damage-evil-otto, ik-multimedia-comprexxor, zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2, techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000]
  - text: "A Dynamic Phase crossover leaves the signal untouched until a band acts."
    vs: *peers
  - text: "Each band can compress or expand, upward or downward, from its own or an external side-chain."
    vs: *peers
keywords:
  - k: transparent
    why: "Dynamic Phase mode avoids phase shift and latency except where a band is working."
  - k: cold
    why: "A precise, problem-solving tool for vocals, buses and masters."
  - k: bright
    why: "Upward expansion on the top bands adds punch and air."
industry_use: staple
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://www.fabfilter.com/products/pro-mb-multiband-compressor-plug-in
stores:
  - label: App Store (iPad)
    url: https://apps.apple.com/us/app/fabfilter-pro-mb/id1468280455
links:
  - label: Developer
    url: https://www.fabfilter.com/products/pro-mb-multiband-compressor-plug-in
  - label: Manual (PDF)
    url: https://www.fabfilter.com/downloads/pdf/help/ffpromb-manual.pdf
  - label: Online help
    url: https://www.fabfilter.com/help/pro-mb
images:
  - src: /images/tools/fabfilter-pro-mb/ui.webp
    alt: "Pro-MB interface"
    source: "Image: FabFilter"
    permission: "press kit, https://www.fabfilter.com/press (Pro-MB press kit), downloaded 2026-12-07; official screenshot of the current version"
demos:
  - title: "Introduction to FabFilter Pro-MB Multiband Compressor / Expander"
    youtube_id: "LNkaGACWuhs"
    source: "FabFilter (YouTube)"
    official: true
  - title: "Upward Compression"
    youtube_id: "8z4X8WZv33s"
    source: "FabFilter (YouTube)"
    official: true
  - title: "Downward Compression"
    youtube_id: "O1Qz_libwBk"
    source: "FabFilter (YouTube)"
    official: true
  - title: "Downward Expansion"
    youtube_id: "ek0Oea6kvBA"
    source: "FabFilter (YouTube)"
    official: true
  - title: "The BEST Multiband Compressor Plugin? - FabFilter Pro-MB Tutorial"
    youtube_id: "fdPG5OFyHmI"
    source: "Warp Academy (YouTube)"
    official: false
  - title: "Upward and Parallel Multiband Compression"
    youtube_id: "nm4s3BAy5iY"
    source: "Ian Stewart (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "FabFilter Pro-MB"
    url: https://www.soundonsound.com/reviews/fabfilter-pro-mb
    note: "Finds it smooth and transparent and easier to set up than most multiband tools."
  - outlet: "Sound On Sound"
    title: "FabFilter Pro Bundle"
    url: https://www.soundonsound.com/reviews/fabfilter-pro-bundle
    note: "Review of the iPad versions of the Pro line."
community:
  places:
    - type: Forum
      status: official
      url: https://www.fabfilter.com/forum
      note: "FabFilter user forum, linked from the site header"
    - type: Support
      status: official
      url: https://www.fabfilter.com/support
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/user/fabfilter
    - label: Instagram
      url: https://www.instagram.com/fabfilter_plugins
    - label: Facebook
      url: https://www.facebook.com/fabfilter
    - label: Bluesky
      url: https://bsky.app/profile/fabfilter.com
used_by:
  - who: "David Wrench (mix engineer, Blur 'The Ballad Of Darren')"
    what: "Says he uses Pro-MB all the time (SOS Inside Track)."
    source_url: https://www.soundonsound.com/techniques/inside-track-blur-ballad-darren
  - who: "Jon Castelli (mix engineer, Kesha 'Praying')"
    what: "On the vocal chain, keys submix and after the main reverb (SOS Inside Track)."
    source_url: https://www.soundonsound.com/techniques/inside-track-kesha-praying
  - who: "Koen Heldens (mixer, Trippie Redd 'A Love Letter To You 5')"
    what: "Dynamically controls muddiness and sizzle in the lead vocal (SOS Inside Track)."
    source_url: https://www.soundonsound.com/techniques/inside-track-trippie-redd-love-letter-you-5
  - who: "Jesse Ray Ernster (mix engineer, Burna Boy 'Time Flies')"
    what: "In his master chain before Pro-L (SOS Inside Track)."
    source_url: https://www.soundonsound.com/techniques/inside-track-burna-boy-time-flies
  - who: "Manny Marroquin (mix engineer)"
    what: "Uses Pro-MB, with his own presets, on almost all of his mixes (FabFilter artist page)."
    source_url: https://www.fabfilter.com/artists/manny-marroquin
used_by_note: "Entries marked 'FabFilter artist page' come from testimonials published by the developer; several refer to earlier versions."
---

## Summary
A multiband compressor and expander where you add bands only where they're needed, drag them on the spectrum, and set each one to compress, expand, go upward or downward. Its Dynamic Phase crossover keeps the signal untouched until a band acts, and each band can follow its own or an external side-chain. Mix engineers use it as a dynamic EQ on vocals and reverbs as much as on the master bus.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Exact release dates of the current builds: last_update comes from the date of the official installer file on fabfilter.com/download, not a dated changelog.
- price_eur is the official euro price shown in the FabFilter shop (incl. VAT); price_usd is the US list price. Both are list prices, not sale prices.
- Some used-by entries are FabFilter artist-page testimonials (developer-published, allowed as official artist pages); many quote earlier versions (e.g. Pro-Q 2/3). Prefer SOS Inside Track sources where they exist.
- Images: one official press-kit screenshot; product-page feature shots could be added.
- Reddit and Instagram/TikTok not checked (Reddit is blocked for the research tools). No Discord or dedicated subreddit found.

## History
- 2026-12-07 draft created by agent (catalogue crawl: FabFilter, all 14 products on fabfilter.com/products), requested by Gad; filed under Dynamics: fabfilter.com lists it as "Pro-MB multiband compressor" under Mixing and mastering
- 2026-12-07 images from the official FabFilter press kit; demos oEmbed-checked; used-by from SOS Inside Track and FabFilter artist pages (pages read)
- 2026-12-07 approved by Gad
- 2026-12-07 backfilled to v13 (judgement, Claude): 3 differentiators, checked against all 81 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peers (pulsar-audio-1178); still hold, `vs` updated (Claude).
- 2026-12-08 prices moved into `prices` (one row per edition/platform; the site shows a price table, "From <cheapest>", and the platform price when filtering by Runs on), requested by Gad.
- 2026-12-08 differentiators re-checked against new shelf peers (relab-176); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (softube-vca-compressor); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (minimal-audio-fuse-compressor); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (mastering-the-mix-limiter); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (audio-damage-evil-otto); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer (ik-multimedia-comprexxor); still hold, `vs` updated (Claude, agent loop).
- 2026-12-09 differentiators re-checked against new shelf peers (zynaptiq-intensity, klevgrand-richter, devious-machines-duck-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (techivation-t-de-esser-2, slate-digital-mo-tt, tone-empire-model-5000); still hold, `vs` updated (Claude).
