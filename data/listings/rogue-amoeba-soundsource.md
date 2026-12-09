---
schema_version: 13
name: "SoundSource"
slug: rogue-amoeba-soundsource
developer: Rogue Amoeba
developer_note: "Boston-based Mac audio software company formed in 2002; also makes Loopback and Audio Hijack"
category: utilities/routing
platforms: [macOS]
platforms_note: "Mac only · current version 6.2.0 runs on macOS 15 to 27 · older macOS versions use the legacy downloads page · hosts Audio Unit effects"
formats: [Standalone]
price_usd: 49
price_model: paid
price_note: "$49 single-user licence (one user, one or more Macs) · $25 upgrade from SoundSource 4 or 5 · free trial download with limitations until a licence key is entered (rogueamoeba.com, 8 Dec 2026)"
difficulty: beginner
difficulty_reason: "A menu bar window with a volume slider, output menu and effects button per app; device groups and Audio Units take a little more."
first_release: "2003-04"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "6.2.0 on 11 Nov 2026; 6.0.0 on 3 Dec 2025 added AirPlay streaming per app, output device groups and Quick Configs; 4.0.0 on 26 Mar 2019; 1.0.0 on 3 Apr 2003 (release notes)"
added: 2026-12-08
keywords:
  - k: lightweight
    why: "Lives in the menu bar and opens with one click, without virtual devices or a separate mixer window."
  - k: real-time
    why: "Volume, output and EQ changes apply to app audio as it plays."
  - k: minimal
    why: "One compact panel: system devices on top, the apps playing sound below, each with a slider, output menu and FX."
differentiators:
  - text: "Sets volume, output device and effects per app from the Mac menu bar, without creating virtual devices or cables."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Streams any single app's audio to one or more AirPlay devices, such as HomePods, Apple TVs and Sonos speakers, in sync."
    vs: *peers
  - text: "Adds a 10-band EQ, Audio Unit plugins and effects such as Magic Boost to any app or to the whole system output."
    vs: *peers
  - text: "Makes the Mac's volume keys work on HDMI and DisplayPort outputs that don't support them."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://rogueamoeba.com/soundsource/
stores: []
links:
  - label: "Developer"
    url: https://rogueamoeba.com/soundsource/
  - label: "Manual"
    url: https://rogueamoeba.com/support/manuals/soundsource/
  - label: "Release notes"
    url: https://rogueamoeba.com/support/releasenotes/?product=SoundSource
  - label: "Buy"
    url: https://rogueamoeba.com/soundsource/buy.php
images:
  - src: /images/tools/rogue-amoeba-soundsource/ui-1.webp
    alt: "SoundSource's menu bar window: Output, Input and Sound Effects devices on top, Safari and Music below with volume, boost and output menus"
    source: "Image: Rogue Amoeba"
    permission: "official site, https://rogueamoeba.com/soundsource/ (tour image tour-main.png), downloaded 2026-12-08; not cropped"
  - src: /images/tools/rogue-amoeba-soundsource/ui-2.webp
    alt: "SoundSource with a 10-band EQ and Volume Overdrive added to Safari's audio"
    source: "Image: Rogue Amoeba"
    permission: "official site, https://rogueamoeba.com/soundsource/ (tour image tour-effects.png), downloaded 2026-12-08; not cropped"
  - src: /images/tools/rogue-amoeba-soundsource/ui-3.webp
    alt: "SoundSource's Audio Devices window: input, output and AirPlay devices with volume, channels, balance and sample rate settings"
    source: "Image: Rogue Amoeba"
    permission: "official site, https://rogueamoeba.com/soundsource/ (tour image tour-devices.png), downloaded 2026-12-08; not cropped"
demos:
  - title: "Adjusting System Audio Devices with SoundSource"
    youtube_id: "rHX5TUAslJk"
    source: "Rogue Amoeba (YouTube)"
    official: true
  - title: "Rogue Amoeba SoundSource - This Is What The macOS Sound System Preferences Should Look Like"
    youtube_id: "AQV0Mm-qbNE"
    source: "Production Expert (YouTube)"
    official: false
  - title: "SoundSource: The Best Way To Control Your Audio"
    youtube_id: "w0D7sS6cTzw"
    source: "Mac Geek Gab (YouTube)"
    official: false
  - title: "Take Control of Your Mac's Audio: Discover SoundSource by Rogue Amoeba"
    youtube_id: "-_C3DeldBVs"
    source: "Chris Spiegl (YouTube)"
    official: false
  - title: "MacVoices #19104: Paul Kafasis of Rogue Amoeba Introduces The New SoundSource and Covers Loopback"
    youtube_id: "u6zsA4gX31Q"
    source: "MacVoicesTV (YouTube)"
    official: false
mentions:
  - outlet: Daring Fireball
    title: "SoundSource 6"
    url: https://daringfireball.net/linked/2025/12/28/soundsource-6
    date: "2025-12"
    note: "John Gruber on version 6: per-app AirPlay, output groups and Quick Configs; $49 new, $25 upgrade (seen in search results)."
  - outlet: Production Expert
    title: "Rogue Amoeba SoundSource - This Is What The macOS Sound Preferences Should Look Like"
    url: https://www.production-expert.com/production-expert-1/2020/3/26/soundsource-from-rogue-amoeba-what-the-macos-sound-preferences-should-look-like
    date: "2020-03"
    note: "Review of version 4 praising per-app routing and Audio Unit support (seen in search results)."
  - outlet: Production Expert
    title: "Rogue Amoeba SoundSource - Software Product Of 2020"
    url: https://www.production-expert.com/production-expert-1/rogue-amoeba-soundsource-software-product-of-2020
    note: "Named among the site's software products of 2020 (seen in search results)."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: Blog
      url: https://weblog.rogueamoeba.com/
    - label: YouTube
      url: https://www.youtube.com/@RogueAmoebaVideos
    - label: Instagram
      url: https://www.instagram.com/rogueamoeba/
    - label: Facebook
      url: https://www.facebook.com/RogueAmoeba
    - label: Bluesky
      url: https://bsky.app/profile/rogueamoeba.com
    - label: Mastodon
      url: https://mastodon.social/@RogueAmoeba
    - label: Threads
      url: https://www.threads.net/@RogueAmoeba
  sentiment: "Mac writers call it the sound control macOS should have built in; much recent coverage is sponsored, so weigh it accordingly."
used_by: []
---

## Summary
A Mac menu bar utility for controlling audio per app. You can set each app's volume, send it to a different output (speakers, headphones, an interface or AirPlay devices), and add EQ, built-in effects or Audio Unit plugins to one app or to everything. It also gives quick access to input, output and sample-rate settings. It suits Mac musicians and anyone juggling a DAW, calls and media who wants each app's sound to go where they choose.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- per-app volume / audio control → function, not a Feel

## Missing / to check
- Shelf: SoundSource redirects individual apps to outputs and AirPlay, which fits Routing; it also overlaps with system audio control. Loopback and Audio Hijack (same developer) are on the same shelf.
- Trial limitations aren't spelled out on the product page ("limitations are applied").
- Mentions: Daring Fireball and Production Expert pages weren't opened; notes from search results. Six Colors and MacStories pieces found were sponsored posts, so not listed.
- Community: no forum or Discord; official channels taken from the Loopback listing (same company, checked 7 Dec 2026) plus the company YouTube channel seen in oEmbed.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Routing: Rogue Amoeba lists "per-app output redirection" ("route music from one app to your best speakers") among its fundamental features. Facts from rogueamoeba.com/soundsource/, buy.php and the SoundSource release notes; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `pipewire` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `audinate-dante-virtual-soundcard` (batch 11b): still true, peer added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peers (tobias-erichsen-loopmidi); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `bome-midi-translator-pro` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).
