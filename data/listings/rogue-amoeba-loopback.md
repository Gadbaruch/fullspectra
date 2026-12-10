---
schema_version: 13
name: "Loopback"
slug: rogue-amoeba-loopback
developer: Rogue Amoeba
developer_note: "Boston-based Mac audio software company formed in 2002; also makes Audio Hijack and SoundSource"
category: utilities/routing
platforms: [macOS]
platforms_note: "Mac only · current version 2.5.1 runs on macOS 14.5 to 27 · since 2.5.0 older macOS versions use the legacy downloads page (2.3.5 was the last variant for macOS 11–14.4.1)"
formats: [Standalone]
price_usd: 99
price_model: paid
price_note: "$99 single-user licence (one user, one or more Macs) · free trial with every feature, but noise is added after 20 minutes on an active device · $49 upgrade from Loopback 1 · $134 bundled with Audio Hijack"
difficulty: beginner
difficulty_reason: "A virtual device that passes an app's audio to another takes minutes; multichannel mapping takes a little more reading."
first_release: "2016-01"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "2.5.1 (26 Oct 2026): Control Center source on macOS 27, updated ARK audio engine"
added: 2026-12-07
differentiators:
  - text: "Builds virtual devices that combine sound from several apps, microphones and interfaces into one input, wired together on screen."
    vs: &peers [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, offscript-plugin-viewer, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper]
  - text: "Maps channels freely, so several outputs can be merged into one multichannel device, for example to feed a speaker array."
    vs: *peers
  - text: "A one-time $99 Mac licence with a full trial that adds noise after 20 minutes on an active device; $134 bundled with Audio Hijack."
    vs: *peers
keywords:
  - k: modular
    why: "You build your own virtual audio devices by wiring any mix of apps, mics and interfaces to their channels."
  - k: visual
    why: "Routing is done by dragging wires between sources and output channels in one window."
  - k: real-time
    why: "Audio passes between apps live, e.g. a DAW or synth straight into a stream or video call."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://rogueamoeba.com/loopback/
stores: []
links:
  - label: "Developer"
    url: https://rogueamoeba.com/loopback/
  - label: "Manual"
    url: https://rogueamoeba.com/support/manuals/loopback/
  - label: "Release notes"
    url: https://rogueamoeba.com/support/releasenotes/?product=Loopback
  - label: "Knowledge base"
    url: https://rogueamoeba.com/support/knowledgebase/?showCategory=Loopback
images:
  - src: /images/tools/rogue-amoeba-loopback/ui-1.webp
    alt: "Loopback window: a virtual device wiring Music, Farrago and a USB microphone to output channels and monitors"
    source: "Image: Rogue Amoeba"
    permission: "official site, https://rogueamoeba.com/loopback/ (tour image), downloaded 2026-12-07"
demos:
  - title: "Route audio apps to livestream with Loopback (Mac only)"
    youtube_id: "MZQKg3OxX10"
    source: "Blast Radio (YouTube)"
    official: false
  - title: "Using Loopback for multitrack recording"
    youtube_id: "c_cgAGnuStU"
    source: "Guy Serle (YouTube)"
    official: false
  - title: "23. Loopback & BlackHole Audio Routing"
    youtube_id: "mmvgSvWafQE"
    source: "MacinMind Software (YouTube)"
    official: false
  - title: "🎧  LoopBack Internal Audio Routing for MAC"
    youtube_id: "vi0ahbXx96M"
    source: "Optomod (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "Rogue Amoeba Loopback review"
    url: https://www.musicradar.com/reviews/tech/rogue-amoeba-loopback-636187
    note: "Review of the virtual-device approach for getting app audio into a DAW; the main gripe is price."
  - outlet: Macworld
    title: "Loopback 2 review: Elevates the interface for sophisticated sound routing in macOS"
    url: https://www.macworld.com/article/232341/loopback-2-review.html
    note: "4.5/5 review of version 2 and its wire-based interface, e.g. for sending one app into a video call."
  - outlet: Synthtopia
    title: "Rogue Amoeba Intros Loopback Audio Routing App For Mac OS X"
    url: https://www.synthtopia.com/content/2016/01/30/rogue-amoeba-intros-loopback-audio-routing-app-for-mac-os-x/
    date: "2016-01"
    note: "Launch news for the original version."
  - outlet: Production Expert
    title: "5 Essential Mac Music Production Utilities"
    url: https://www.production-expert.com/production-expert-1/5-essential-mac-music-production-utilities
    note: "Listed among Mac utilities for music production."
  - outlet: MacStories
    title: "Rogue Amoeba's Loopback Was the Key to Creating a Budget 12-Channel Dolby Atmos Surround Sound System"
    url: https://www.macstories.net/linked/rogue-amoebas-loopback-was-the-key-to-creating-a-budget-12-channel-surround-sound-system/
    note: "Uses Loopback to combine several outputs into one multichannel device for a speaker array."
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
    - label: Micro.blog
      url: https://micro.blog/RogueAmoeba
  sentiment: "Reviews and a KVR forum thread call it stable and easy, a replacement for the old Soundflower; price is the usual complaint."
---

## Summary
A Mac utility for passing audio between apps and devices. You create virtual audio devices that combine sound from apps, microphones and interfaces, then pick them as an input anywhere, such as a DAW, a livestream or a video call. It suits Mac musicians, streamers and teachers who need to send software audio somewhere macOS doesn't allow by default.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- virtual audio device / routing → suggest: new (function, probably not a Feel)

## Missing / to check
- Research limits: the product page, buy page, release notes, trial and legacy support articles, company page and press kit on rogueamoeba.com were read on 2026-12-07; review sites (MusicRadar, Macworld, KVR etc.) are still blocked from this session, so mentions and sentiment come from search-result text.
- Demos: candidate videos checked with YouTube oEmbed on 2026-12-07; any that no longer exist (or were AI-generated demo channels) were dropped.
- Blog URL https://weblog.rogueamoeba.com/ is linked from the company and product pages but could not be opened (host blocked from this session).
- Community: no official forum, Discord or subreddit linked from rogueamoeba.com (support is by email). Official social accounts and blog added from the company page.
- Famous use: no producer use found (dedicated searches not possible beyond search summaries). Equipboard brand page exists: https://equipboard.com/brands/rogue-amoeba (not opened).
- Mention dates for MusicRadar, Macworld, Production Expert and MacStories not seen (the product page says Macworld gave it 4.5/5 in both 2016 and 2019).
- Reddit not searchable from this session.

## History
- 2026-12-07 draft created by agent (empty-shelves batch), requested by Gad; filed under Routing: Rogue Amoeba sells it as an audio routing tool for macOS (Loopback 2 press release calls it "our more-successful-than-expected audio routing tool")
- 2026-12-07 demos added after YouTube oEmbed checks (4 verified)
- 2026-12-07 1 official interface image(s) added (sources in permission)
- 2026-12-07 facts rechecked against rogueamoeba.com/loopback/, /loopback/buy.php, the Loopback release notes (loopback/releasenotes.php redirects there), the trial and legacy-download support articles, /company/ and /company/presskit/: platforms_note corrected (2.5.0 dropped the automatic macOS 11–14.4.1 variant; current build is for macOS 14.5 to 27); price_note adds trial limit (noise after 20 min) and $49 upgrade; first_release confirmed as 1.0.0 on 11 Jan 2016 (confidence medium → high); developer_note adds Boston; 7 official channels added (blog, Instagram, Facebook, Bluesky, Mastodon, Threads, Micro.blog). Confirmed: name, url, Mac only, $99, $134 Audio Hijack bundle, 2.5.1 on 26 Oct 2026, all link URLs load, "audio routing tool" wording (press kit).
- 2026-12-07 approved by Gad (batch approval of the 12 empty-shelves drafts)
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 3 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields.
