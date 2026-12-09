---
schema_version: 13
name: "VB-CABLE"
slug: vb-audio-vb-cable
developer: VB-Audio
developer_note: "French developer of Voicemeeter; VB-CABLE is the virtual audio driver that Voicemeeter and VB-Audio's other apps build on"
category: utilities/routing
platforms: [Windows, macOS]
platforms_note: "Windows XP to 11, 32 and 64-bit and Arm64 (driver Pack46, November 2026) · macOS 10.10 or later, Intel and Apple Silicon (Pack108, May 2021)"
formats: [Standalone]
price_usd: 0
price_model: donation
price_note: "Donationware: free to download and use; you set your own licence price in VB-Audio's web shop · a donation also gets two extra cable pairs, VB-CABLE A+B and C+D"
difficulty: beginner
difficulty_reason: "Install the driver, then pick CABLE Input as one app's output and CABLE Output as another app's input."
first_release: "2012-12"
first_release_confidence: medium
last_update: "2026-11"
last_update_note: "Windows driver Pack46 (November 2026) on vb-audio.com"
added: 2026-12-08
keywords:
  - k: transparent
    why: "Audio sent into CABLE Input simply comes out of CABLE Output, with no processing."
  - k: minimal
    why: "No app or settings window to speak of: it appears as one playback and one recording device."
  - k: lightweight
    why: "A driver package of about 1 MB."
  - k: real-time
    why: "Passes audio between apps live, for streaming, calls and recording."
differentiators:
  - text: "Installs a single virtual audio cable as a system driver with no app to run: CABLE Input forwards everything to CABLE Output."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Free to use on both Windows and macOS, with a pay-what-you-like licence."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Up to four more cables (A+B and C+D) come with a donation, to link more apps at once."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://vb-audio.com/Cable/
stores: []
links:
  - label: "Developer"
    url: https://vb-audio.com/Cable/
  - label: "Reference manual (PDF)"
    url: https://vb-audio.com/Cable/VBCABLE_ReferenceManual.pdf
images:
  - src: /images/tools/vb-audio-vb-cable/ui-1.webp
    alt: "Windows sound settings showing the CABLE Input playback device and the CABLE Output recording device"
    source: "Image: VB-Audio"
    permission: "official site, https://vb-audio.com/Cable/ (VBAudioCable.jpg), downloaded 2026-12-08"
demos:
  - title: "VB-Cable Audio Installation and Routing Guide "
    youtube_id: "BmUldM-5h1c"
    source: "The Frugal Streamer (YouTube)"
    official: false
  - title: "VB Audio Cable Installation and Use Guide"
    youtube_id: "oEWS2kxzqCQ"
    source: "The Frugal Streamer (YouTube)"
    official: false
  - title: "VB Virtual Audio Cable Tutorial: Useful for Multiplayer Games and Let's Plays"
    youtube_id: "oa-kj5pWQY0"
    source: "Mike Like (YouTube)"
    official: false
  - title: "VBCABLE Tutorial"
    youtube_id: "HmdqYpS8Rio"
    source: "Chris Wright (YouTube)"
    official: false
  - title: "HOW TO INSTALL VB CABLE"
    youtube_id: "GDNtdCP68_E"
    source: "DToolz (YouTube)"
    official: false
mentions:
  - outlet: MusicRadar
    title: "The VB-Cable audio router comes to the Mac and you can download it for free"
    url: https://www.musicradar.com/news/the-vb-cable-audio-router-comes-to-the-mac-and-you-can-download-it-for-free
    date: "2020-06"
    note: "News on the Mac release of the Windows routing driver."
  - outlet: How-To Geek
    title: "How to Record Your PC’s Audio With a Virtual Audio Device"
    url: https://www.howtogeek.com/364369/how-to-record-your-pcs-audio-with-vb-cable/
    note: "Step-by-step guide to recording desktop audio on Windows with VB-CABLE."
  - outlet: KVR Audio
    title: "VB-Audio Software releases VB-Cable for Mac"
    url: https://www.kvraudio.com/news/vb-audio-software-releases-vb-cable-for-mac-48983
    note: "Release news for the macOS version."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/TF42rahAXS
      note: "linked from vb-audio.com"
    - type: Forum
      status: official
      url: https://forum.vb-audio.com
      note: "linked from vb-audio.com; the forum host couldn't be opened from this session"
  channels:
    - label: YouTube
      url: https://www.youtube.com/vbaudiosoftware
    - label: Instagram
      url: https://www.instagram.com/vbaudiosoftware
    - label: Facebook
      url: https://www.facebook.com/vbaudiosoftware
    - label: X
      url: https://twitter.com/VB_Audio
used_by: []
used_by_note: "None found."
---

## Summary
A free virtual audio cable for Windows and Mac. It installs as a sound driver that adds one playback device, CABLE Input, and one recording device, CABLE Output: whatever an app plays into the input comes out of the output, so another app can record or stream it. It's for streamers, podcasters and producers who need to send audio from one program into another without extra hardware.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Pricing: VB-CABLE is donationware with a pay-what-you-want licence in VB-Audio's shop (shop.vb-audio.com, not reachable from this session); the extra A+B and C+D cables come with a donation. Exact minimums not checked.
- First release: December 2012 from VB-Audio's archive page via search results (medium). The Mac version appeared in June 2020 (MusicRadar).
- The Mac driver (Pack108, May 2021) is older than the Windows one; check it runs on current macOS.
- VB-Audio also offers Hi-Fi Cable (bit-perfect, with ASIO Bridge) as a separate donationware driver; not covered here.
- No official YouTube demo of VB-CABLE found; all demos are third-party tutorials.
- KVR and How-To Geek mentions come from search results (pages not opened).
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 6, thin shelves), requested by Gad; filed under Routing: VB-Audio describes it as "a virtual audio device working as virtual audio cable". Kept separate from Voicemeeter (same shelf), which is a mixer app built on top of these drivers. Facts from vb-audio.com/Cable and MusicRadar; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `pipewire` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `audinate-dante-virtual-soundcard` (batch 11b): still true, peer added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peers (tobias-erichsen-loopmidi); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `bome-midi-translator-pro` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).
