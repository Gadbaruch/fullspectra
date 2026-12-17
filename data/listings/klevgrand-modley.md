---
schema_version: 14
name: "Modley"
slug: klevgrand-modley
developer: Klevgrand
category: effects/delay
platforms: [macOS, Windows, iOS]
platforms_note: "macOS 10.13+ (Apple Silicon optimised) and Windows 7 SP1+ · 64-bit AU, VST or AAX host · iPad: AUv3, sold separately on the App Store (iPadOS 9.3+); version 1.1 additions are desktop only"
formats: [VST3, AU, AAX, AUv3]
prices:
  - { label: "Desktop", platforms: [macOS, Windows], usd: 59.99, note: "plug-in, Klevgrand store" }
  - { label: "iPad", platforms: [iOS], usd: 6.99, note: "AUv3, App Store" }
price_model: paid
price_note: "Prices read on klevgrand.com and the US App Store on 14 Dec 2026 · the free demo is the full version with occasional audio dropouts"
difficulty: intermediate
difficulty_reason: "Works as a plain delay at once; building chains across the Pre, Loop and Post racks needs some sense of how feedback and effect order interact."
first_release: "2019-06"
first_release_confidence: high
last_update: "2021-02"
last_update_note: "iPad 1.1.2 on the App Store (25 Feb 2021: user presets, mixlock for busses); desktop page lists v1.1.5 with no date; 1.1 (desktop) was announced 26 Aug 2020"
added: 2026-12-14
differentiators:
  - text: "Twelve insert slots in three racks of four: before the delay, inside its feedback loop and after it."
  - text: "The inserts include a second delay and a reverb, so delays and reverbs can be nested inside the repeats."
  - text: "Freeze holds the loop, and the inserts can then process before or after it."
keywords:
  - k: modular
    why: "You build the delay's signal path from effect modules."
  - k: playful
    why: "Klevgrand calls it a delay playground."
  - k: experimental
    why: "Pitch, distortion and bitcrusher inserts in the feedback loop pull repeats far from a plain echo."
  - k: evolving
    why: "Effects in the loop compound on every repeat."
industry_use: none found
risk_label: none
reality_confidence: high
peers_checked: 2026-12-17
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://klevgrand.com/products/modley
stores:
  - label: "Klevgrand"
    url: https://klevgrand.com/products/modley
  - label: "App Store (iPad)"
    url: https://apps.apple.com/us/app/modley/id1465573187
links:
  - label: "Developer"
    url: https://klevgrand.com/products/modley
  - label: "Modley 1.1 update notes"
    url: https://klevgrand.com/stories/new-modley-update
  - label: "KVR product page"
    url: https://www.kvraudio.com/product/modley-by-klevgr-nd-produktion
images:
  - src: /images/tools/klevgrand-modley/ui.webp
    alt: "Modley's desktop window: Pre, Loop and Post racks of four slots holding Booster, Palak Panner, Pitcher, Tape Saturation, Compressor and Vibrato, beside the delay time, feedback, freeze and modulation controls"
    source: "Image: Klevgrand"
    permission: "official developer site, product page hero, https://klevgrand.com/products/modley (cdn.klevgrand.com/assets/v2/ui/ui_modley.png), downloaded 2026-12-14"
  - src: /images/tools/klevgrand-modley/ipad.webp
    alt: "Modley on iPad: Vibrato, Pitcher, Equalizer and Phaser modules in the Loop rack above the delay, freeze, modulation and limiter controls"
    source: "Image: Klevgrand"
    permission: "official store, App Store screenshot cropped to the interface, https://apps.apple.com/us/app/modley/id1465573187, downloaded 2026-12-14"
demos:
  - title: "Modley – overview and examples"
    youtube_id: "vKEjw0N3mVI"
    source: "Klevgrand (YouTube)"
    official: true
  - title: "Modley - Multi-FX Delay"
    youtube_id: "gvEmAEwQkmY"
    source: "Klevgrand (YouTube)"
    official: true
  - title: "Modley Update 1.1"
    youtube_id: "pcZupG1L_9c"
    source: "Klevgrand (YouTube)"
    official: true
  - title: "Add atmosphere to your Piano with Modley Multi-FX Delay"
    youtube_id: "8Jn8ICoinSs"
    source: "Klevgrand (YouTube)"
    official: true
  - title: "Klevgrand Modley Plugin - First Impressions"
    youtube_id: "nujY-LHGrWA"
    source: "TheSuperFunAwesomeHappyTimePedalShow (YouTube)"
    official: false
  - title: "MODLEY is the DELAY everyone NEEDS"
    youtube_id: "2tWN7eey5mw"
    source: "Jakob Haq (YouTube)"
    official: false
  - title: "Klevgrand Modley iOS App Review"
    youtube_id: "neF1kDz6kB4"
    source: "The GarageBand Guide (YouTube)"
    official: false
  - title: "MODLEY Multi FX Delay - AUv3 - by Klevgrand - Tutorial & Demo for the iPad"
    youtube_id: "mW1V5rCsahc"
    source: "The Sound Test Room (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "Klevgrand Modley review"
    url: https://www.musicradar.com/reviews/klevgrand-modley
    date: "2019-10"
    note: "Review: praises the in-loop effects rack and freeze; wishes for module presets."
  - outlet: "Gearnews"
    title: "Klevgränd Modley is a modular delay plug-in with lots of inserts"
    url: https://www.gearnews.com/klevgrand-modley-is-a-modular-delay-plug-in-with-lots-of-inserts/
    date: "2019-06"
    note: "Launch news: the three insert chains work like a pedalboard around the delay."
  - outlet: "Synthtopia"
    title: "Klevgrand Intros Modley Multi-FX Delay"
    url: https://www.synthtopia.com/content/2019/06/18/klevgrand-intros-modley-multi-fx-delay/
    date: "2019-06"
    note: "Launch news with the module list and launch prices."
community:
  sentiment: "Reviewers and early users like putting effects inside the feedback loop; the wishes are module presets (MusicRadar) and lighter CPU use (a Synthtopia commenter)."
used_by: []
---

## Summary
A delay whose signal path you build from effect modules. Next to the usual delay controls (time with sync, feedback, modulation, freeze, limiter, mix) sit three racks of four slots: Pre for effects before the delay, Loop for effects inside the feedback path, and Post for effects after it. The modules range from phaser, flanger, chorus and vibrato to compressor, tape saturation, distortion, pitch shifter, filter, another delay and a reverb, with a bitcrusher and a stereo-width insert added in 1.1. It's for producers who want delays that change on every repeat, from tape and slapback echoes to stranger feedback textures.
