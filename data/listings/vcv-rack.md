---
schema_version: 13
name: "VCV Rack 2"
slug: vcv-rack
developer: VCV
developer_note: "Founded by Andrew Belt; Rack first appeared in September 2017"
category: workstations/modular-patching
platforms: [Windows, macOS, Linux]
platforms_note: "Windows 7+, macOS 10.9+ (Apple Silicon native), Linux · a dedicated graphics card is recommended · DAW plugin only in Rack Pro"
formats: [Standalone, VST3, AU, CLAP]
price_usd: 0
price_model: freemium
price_note: "Rack 2 Free (standalone, open source) · Rack 2 Pro $149 adds the DAW plugin (VST2, VST3, AU, CLAP) and Pro modules · VCV+ subscription from $19/month (vcvrack.com, 7 Dec 2026)"
difficulty: advanced
difficulty_reason: "Getting sound out is quick, but useful patches need an understanding of modular synthesis: oscillators, envelopes, CV and clocks."
first_release: "2017-09"
first_release_confidence: medium
last_update: "2025-11"
last_update_note: "v2.6.6, 4 Nov 2025 (official changelog on GitHub); Rack 2 launched 30 Nov 2021"
added: 2026-12-07
differentiators:
  - text: "A library of more than 2,000 Eurorack modules, many official ports of real hardware."
    vs: &peers [audulus, bespoke-synth, cardinal, cherry-audio-voltage-modular, cycling-74-max, mirack, native-instruments-reaktor, patchworld, plogue-bidule, plugdata, pure-data, symbolic-sound-kyma, usine-hollyhock, sigilgraph, neon-patcher, silicon-droid-hexen]
  - text: "Rack Pro adds a plugin version for your DAW."
    vs: *peers
keywords:
  - k: modular
    why: "A virtual Eurorack: modules in a rack, wired with patch cables."
  - k: hardware-like
    why: "Many modules are official ports of real Eurorack hardware, and panels behave like it."
  - k: generative
    why: "VCV's own page pitches algorithmic and generative rhythms and melodies."
  - k: experimental
    why: "2000+ library modules make it a lab for unusual synthesis and sequencing."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://vcvrack.com/Rack
licence: "Rack Free is open source (GPL-3.0 per VCV; GitHub shows a custom licence file); Rack Pro is commercial"
stores: []
links:
  - label: Developer
    url: https://vcvrack.com/Rack
  - label: "VCV Library (2000+ modules)"
    url: https://library.vcvrack.com/
  - label: Manual
    url: https://vcvrack.com/manual/
  - label: "Rack Pro (DAW plugin)"
    url: https://vcvrack.com/manual/RackPro
  - label: "Plugin development guide"
    url: https://vcvrack.com/manual/PluginDevelopmentTutorial
  - label: GitHub
    url: https://github.com/VCVRack/Rack
images:
  - src: /images/tools/vcv-rack/ui-1.webp
    alt: "VCV Rack 2 Pro running as a plugin, with a full rack of patched modules"
    source: "Image: VCV"
    permission: "official site, https://vcvrack.com/Rack, downloaded 2026-12-07"
  - src: /images/tools/vcv-rack/ui-2.webp
    alt: "VCV Rack 2 dark room mode with dimmed panels and lit LEDs"
    source: "Image: VCV"
    permission: "official site, https://vcvrack.com/Rack, downloaded 2026-12-07"
  - src: /images/tools/vcv-rack/ui-3.webp
    alt: "VCV Rack 2 module browser with zoom and sorting"
    source: "Image: VCV"
    permission: "official site, https://vcvrack.com/Rack, downloaded 2026-12-07"
demos:
  - title: "VCV Pluck"
    youtube_id: "XQ0dVWschzU"
    source: "VCV (YouTube)"
    official: true
  - title: "VCV Compressor"
    youtube_id: "CioPzcZ0-Oo"
    source: "VCV (YouTube)"
    official: true
  - title: "Getting started with VCV Rack 2"
    youtube_id: "zzUG6cvHfec"
    source: "Moogie Wonderland (YouTube)"
    official: false
  - title: "Modular Synthesis Beginners Tutorial using Free VCV Rack 2"
    youtube_id: "V35OhojjqDs"
    source: "School of Synthesis (YouTube)"
    official: false
  - title: "VCV Rack Beginner Tutorial (90 Minutes, Full Overview)"
    youtube_id: "7xUJmCgCgv4"
    source: "koma2000 (YouTube)"
    official: false
  - title: "VCV Rack 2: Creating a Basic Synthesizer Voice"
    youtube_id: "guKTJZQ817s"
    source: "Professor Bleep Bloop (YouTube)"
    official: false
  - title: "How to download and install new modules in VCV Rack 2"
    youtube_id: "fuRosAtwRQU"
    source: "Gil Ramos (YouTube)"
    official: false
  - title: "Trummor VCV Rack Drum Synth"
    youtube_id: "y6qYI431tnA"
    source: "Tony Tyson (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "MusicRadar"
    title: "VCV Rack 2 Pro review"
    url: https://www.musicradar.com/reviews/vcv-rack-2-pro
    note: "Solid update that feels smoother; the DAW plugin is the main reason to go Pro; manual incomplete at launch."
  - outlet: "CDM"
    title: "VCV Rack 2 arrives - standalone is still free, $99 intro gets plug-ins with VST right away"
    url: https://cdm.link/vcv-rack-2-arrives-standalone-is-still-free-99-intro-gets-plug-ins-with-vst-right-away-details/
    date: "2021-11"
    note: "Launch details: free standalone stays, Pro adds the plugin, new dark mode and module browser."
  - outlet: "Synthtopia"
    title: "VCV Rack 2 Virtual Modular Synthesizer Now Available To Download"
    url: https://www.synthtopia.com/content/2021/11/30/vcv-rack-2-virtual-modular-synthesizer-now-available-to-download/
    date: "2021-11"
    note: "Release news for Rack 2."
  - outlet: "gearnews"
    title: "Best Virtual Modular Synths: Modular in the Box"
    url: https://www.gearnews.com/best-virtual-modular-synths/
    note: "Roundup of software modular systems that includes Rack."
  - outlet: "Sound On Sound"
    title: "VCV Rack 2 Explored"
    url: https://sos-tutorials.soundonsound.com/course/3586/vcv-rack-2-explored
    note: "Paid SOS video course on Rack 2."
community:
  places:
    - type: Forum
      status: official
      url: https://community.vcvrack.com/
      note: "VCV Community forum, linked in the vcvrack.com footer"
    - type: Discord
      status: official
      url: https://discord.gg/z9UjaBQYZf
      note: "invite from the vcvrack.com footer, 7 Dec 2026"
    - type: GitHub
      status: official
      url: https://github.com/VCVRack/Rack
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@VCVRack
    - label: Instagram
      url: https://www.instagram.com/vcvrack/
    - label: Facebook
      url: https://www.facebook.com/vcvrack
    - label: X
      url: https://twitter.com/vcvrack
    - label: Bluesky
      url: https://bsky.app/profile/vcvrack.com
  sentiment: "Reviewers like the free entry point, the huge module library and Rack 2's workflow; complaints were the Pro-only plugin and, at launch, Intel-only and VST2-only builds."
used_by:
  - who: "James Holden (producer, Border Community)"
    what: "Says he has been using \"the free one, too, the VCV Rack\" alongside Softube's modular. (MusicRadar interview, May 2018)."
    source_url: https://www.musicradar.com/news/james-holden-ive-seen-a-lot-of-posers-with-the-big-modular-then-you-go-around-the-back-and-theres-like-three-wires-in-it
  - who: "Lars Huismann (producer)"
    what: "Built a stereo filter and delay effect he calls 'Dual Motion' in VCV Rack. (Attack Magazine 'My Studio', Oct 2026)."
    source_url: https://www.attackmagazine.com/features/my-studio/lars-huismann-my-studio/
---

## Summary
A free virtual Eurorack studio: you pick modules from a library of more than 2,000 (many of them official ports of real hardware), place them in a rack and patch them with cables to build synths, effects, sequencers and generative systems. The free standalone covers most of it; Rack Pro adds a VST3, AU and CLAP plugin so patches live inside your DAW project.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the Feels list)

## Missing / to check
- Filed under Workstations › Modular & patching: VCV calls it a "virtual modular platform" and the brief names VCV Rack as a visual patcher for this shelf.
- First release: a 2018 review (RA) says it came out "this past September" (2017); exact day not confirmed.
- Licence: Wikipedia says GPL-3.0 plus proprietary graphics; GitHub's licence field is "NOASSERTION". Check LICENSE.md before showing a licence.
- VCV+ price "from $19/month" taken from the Rack page text; not checked in the shop.
- Formats: Pro also has VST2 (not a site filter value).
- Reddit (r/vcvrack) and Equipboard not checked. Instagram/TikTok: official Instagram only.
- Used by: Lars Huismann's notability is modest; keep or drop at review.
- Single-host add-ons (VCV Library modules, VCV Host) are linked, not listed.

## History
- 2026-12-07 draft created by agent (modular & patching batch), requested by Gad
- 2026-12-07 filed under workstations/modular-patching: "the virtual modular platform based on Eurorack synthesizers" (vcvrack.com/Rack); brief names VCV Rack as a visual patcher for this shelf
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (sigilgraph, neon-patcher); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): silicon-droid-hexen joined the shelf; differentiators still hold, added to `vs`.
