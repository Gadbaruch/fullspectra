---
schema_version: 13
name: "Voicemeeter"
slug: vb-audio-voicemeeter
developer: VB-Audio
developer_note: "VB-Audio Software (Sigoules, France), run by Vincent Burel; also makes VB-Cable, the VBAN network audio protocol and its apps"
category: utilities/routing
platforms: [Windows]
platforms_note: "Windows XP to Windows 11, 32/64-bit and Arm64, per vb-audio.com (Sep 2026 builds) · standalone app that installs its own virtual audio devices (MME, WDM/WASAPI, KS, DirectX) and virtual ASIO drivers · no macOS version (a Mac port was announced in 2020 and has not shipped)"
formats: [Standalone]
price_model: donation
prices:
  - { label: "Voicemeeter (Standard)", usd: 15, note: "suggested licence; pick P1–P5, $5–25" }
  - { label: "Voicemeeter Banana", usd: 30, note: "suggested licence; pick P1–P5, $10–50" }
  - { label: "Voicemeeter Potato", usd: 35, note: "suggested licence; pick P1–P5, $10–100; also covers Standard and Banana" }
price_note: "Donationware: every edition is free to download and use with all functions (except optional extras such as the VAIO extensions); after 30 days the About box invites you to buy a licence or keep evaluating. Prices are the shop's default 'P3 – I use it regularly' level on shop.vb-audio.com (9 Dec 2026, USD); you choose a level from P1 to P5. Volume licences for professional use are sold separately."
difficulty: intermediate
difficulty_reason: "Installs in minutes, but routing apps, buses and virtual devices takes some audio-setup knowledge; most users follow a setup video."
first_release: "2014"
first_release_confidence: low
last_update: "2026-09"
last_update_note: "Standard 1.1.3.0, Banana 2.1.3.0, Potato 3.1.3.0 (Sep 2026): Windows Audio Map view, Yellow and Green limiter effects, VBAN-Frame"
added: 2026-12-09
differentiators:
  - text: "A standalone Windows mixing console with its own virtual audio devices and virtual ASIO drivers, so apps, mics and a DAW can be mixed and routed to any output."
    vs: &peers [waves-immersive-wrapper, offscript-plugin-viewer, audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable]
  - text: "Comes in three editions (Standard, Banana, Potato) from 3 to 8 inputs and 2 to 8 buses, each free to use as donationware with a pay-what-you-want licence."
    vs: *peers
  - text: "Has built-in strip EQ, compressor and gate, a recorder/player, and in Potato reverb and delay, plus VBAN to send audio over a local network."
    vs: *peers
keywords:
  - k: real-time
    why: "Mixes and routes live audio from devices and apps as it plays."
  - k: live
    why: "Widely used for streaming, calls and broadcast mixes."
  - k: hands-on
    why: "A console of faders, routing buttons and knobs for every strip and bus."
  - k: detailed
    why: "Potato has 8 inputs, 8 buses, virtual ASIO and insert routing to set up."
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://vb-audio.com/Voicemeeter/index.htm
stores:
  - label: "VB-Audio shop (licences)"
    url: https://shop.vb-audio.com/en/win-apps/9-voicemeeter.html
links:
  - label: "Voicemeeter (Standard)"
    url: https://vb-audio.com/Voicemeeter/index.htm
  - label: "Voicemeeter Banana"
    url: https://vb-audio.com/Voicemeeter/banana.htm
  - label: "Voicemeeter Potato"
    url: https://vb-audio.com/Voicemeeter/potato.htm
  - label: "Voicemeeter site"
    url: https://voicemeeter.com
  - label: "VB-Audio forum"
    url: https://forum.vb-audio.com
images:
  - src: /images/tools/vb-audio-voicemeeter/product-1.webp
    alt: "Voicemeeter Potato mixing console with eight input strips and eight buses"
    source: "Image: VB-Audio"
    permission: "official site, https://vb-audio.com/Voicemeeter/potato.htm (VoicemeeterPotato.jpg), downloaded 2026-12-09"
  - src: /images/tools/vb-audio-voicemeeter/product-2.webp
    alt: "Voicemeeter Banana mixing console with recorder"
    source: "Image: VB-Audio"
    permission: "official site, https://vb-audio.com/Voicemeeter/banana.htm (VoicemeeterBanana.jpg), downloaded 2026-12-09; cropped to the interface (microphone artwork removed)"
  - src: /images/tools/vb-audio-voicemeeter/product-3.webp
    alt: "Voicemeeter Standard mixer window"
    source: "Image: VB-Audio"
    permission: "official site, https://vb-audio.com/Voicemeeter/index.htm (VoicemeeterAudioMixer.jpg), downloaded 2026-12-09; cropped to the mixer window (background photo removed)"
demos:
  - title: "How to setup Voicemeeter Potato (startup guide)"
    youtube_id: "qM3-hTEyo7A"
    source: "VB-AUDIO Software (YouTube)"
    official: true
  - title: "Record Computer/YouTube Audio into your DAW - Voicemeeter Banana"
    youtube_id: "jp34hdSR0R8"
    source: "BenoniStudio (YouTube)"
    official: false
  - title: "Voicemeeter Fried Banana routing guide into a DAW and OBS!"
    youtube_id: "Mb1rbvZlQcw"
    source: "Budood (YouTube)"
    official: false
  - title: "HOW TO USE VOICEMETER BANANA: Recording Spotify, DAW in OBS & System Audio"
    youtube_id: "1svhxQmd9_M"
    source: "Oversampled (YouTube)"
    official: false
  - title: "The VB-Audio VoiceMeeter Master Class !!"
    youtube_id: "hUqo2eKF5Hk"
    source: "Patchd Studio (YouTube)"
    official: false
  - title: "Voicemeeter Potato Setup Guide for Beginners (2022) | Mic setup + Mixer Overview!"
    youtube_id: "m3YOXkIHenQ"
    source: "DweebHub Tutorials (YouTube)"
    official: false
mentions:
  - outlet: "Rekkerd.org"
    title: "VB Audio's Voicemeeter updated with Windows Audio Map for complete system visibility"
    url: https://rekkerd.org/vb-audios-voicemeeter-updated-with-windows-audio-map-for-complete-system-visibility/
    date: "2026-09-16"
    note: "News on the Sep 2026 update to all three editions: a live map of Windows audio routing, new limiters and VBAN-Frame."
  - outlet: "KVR Audio"
    title: "VB-Audio releases “Voicemeeter Potato” Virtual Audio Mixer"
    url: https://www.kvraudio.com/news/vb-audio-releases-voicemeeter-potato-virtual-audio-mixer-43948
    date: "2019-01-17"
    note: "Launch of Potato (Voicemeeter 8): 5 physical and 3 virtual I/O, 8 buses, reverb and delay, virtual ASIO drivers."
  - outlet: "Rekkerd.org"
    title: "VB-Audio releases Voicemeeter 8 (Potato) virtual mixing console software"
    url: https://rekkerd.org/vb-audio-releases-voicemeeter-8-potato-virtual-mixing-console-software/
    date: "2019-01-17"
    note: "Launch news for Potato as the top edition of the series, with sample rates up to 192 kHz."
  - outlet: "MusicRadar"
    title: "The VB-Cable audio router comes to the Mac and you can download it for free"
    url: https://www.musicradar.com/news/the-vb-cable-audio-router-comes-to-the-mac-and-you-can-download-it-for-free
    date: "2020-06-23"
    note: "VB-Cable's Mac release, framed as the first step towards a Mac Voicemeeter (still unreleased)."
  - outlet: "KVR Audio"
    title: "VB-Audio Releases New Virtual Audio Mixer: Voicemeeter Banana"
    url: https://www.kvraudio.com/news/vb-audio-releases-new-virtual-audio-mixer-voicemeeter-banana-28595
    date: "2015-01-07"
    note: "Launch of Banana: 3 hardware and 2 virtual devices, parametric EQ on every bus, a recorder and virtual ASIO inserts for VST plugins."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/TF42rahAXS
      note: "invite linked from vb-audio.com/Voicemeeter (9 Dec 2026)"
    - type: Forum
      status: official
      url: https://forum.vb-audio.com
      note: "VB-Audio's own forum"
    - type: Subreddit
      status: unofficial
      url: https://www.reddit.com/r/VoiceMeeter/
      note: "r/VoiceMeeter, linked from vb-audio.com"
  channels:
    - label: YouTube
      url: https://www.youtube.com/vbaudiosoftware
    - label: Facebook
      url: https://www.facebook.com/vbaudiosoftware
    - label: Instagram
      url: https://www.instagram.com/vbaudiosoftware
    - label: X
      url: https://twitter.com/VB_Audio
  sentiment: "Forum users describe it as the usual free way on Windows to combine several interfaces into one device, route system audio into a DAW, or feed a DAW into calls and streams; recurring complaints are added latency in some setups and a confusing first setup."
used_by: []
---

## Summary
A virtual mixing console for Windows. It installs virtual audio devices and virtual ASIO drivers, so you can mix microphones, audio interfaces, apps and a DAW on input strips and send them to any combination of outputs and buses, with EQ, dynamics and a recorder on board. Three editions grow from 3 inputs (Standard) to 5 (Banana) and 8 inputs with 8 buses and effects (Potato). For streamers, podcasters and producers who need to get audio between apps, interfaces and calls on a PC.

<!-- Everything below is for curators and is never shown on the site. -->

## Keywords
- real-time — live mixing and routing of device and app audio
- live — streaming, calls and broadcast
- hands-on — fader-and-button console
- detailed — many buses, virtual ASIO and insert routing

## Community
- Reddit: not fetched (reddit.com blocked for search tools); r/VoiceMeeter linked from vb-audio.com. Sentiment above comes from Sound On Sound forum threads (latency complaints vs. low latency on Potato; used to aggregate interfaces and route into Zoom).
- Instagram / TikTok: official Instagram @vbaudiosoftware (linked from site); nothing else checked.

## Links
- Developer: https://vb-audio.com/Voicemeeter/index.htm
- Equipboard: https://equipboard.com/items/vb-audio-voicemeeter-potato (no artist usage listed)

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- First release: KVR news on ASIO support dates it to early 2014; Wikipedia's infobox reportedly says Aug 2013 (seen only in a search summary, not read). Set to 2014, low confidence.
- Prices: shop shows USD by default; a euro option exists but wasn't fetched (robots.txt disallows currency switching URLs). KVR lists Standard at 0–25 €. Tier prices read from the shop page data (P1–P5); recheck if the shop changes.
- Images are official but date from the 2015 (Banana) and 2014 (Standard) web pages; the UI looks the same in current builds but newer screenshots (e.g. Windows Audio Map) would be better.
- Used by: none found (Sound On Sound, MusicRadar, MusicTech, Mix, Tape Op, Attack search; Equipboard Potato page empty).
- Rogue Amoeba Loopback (macOS) is being added to this shelf concurrently; add `rogue-amoeba-loopback` to `vs` once it's live.
- developers.yaml may have no VB-Audio entry yet.

## History
- 2026-12-09 created and published by agent loop (listings run)
- 2026-12-09 filed under utilities/routing: VB-Audio describes it as an "Audio Mixer Application endowed with Virtual Audio Device used as Virtual I/O" for mixing and routing audio between devices and apps; matches the shelf description "Audio and MIDI routing between apps and devices". One listing for all three editions, priced per edition.
- 2026-12-09 differentiators checked against all live shelf peers (waves-immersive-wrapper, offscript-plugin-viewer).
- 2026-12-09 differentiators re-checked against new shelf peers `audinate-dante-virtual-soundcard`, `bome-midi-translator-pro`, `existential-audio-blackhole`, `jack-audio-connection-kit`, `pipewire`, `rogue-amoeba-audio-hijack`, `rogue-amoeba-loopback`, `rogue-amoeba-soundsource`, `sameset`, `tobias-erichsen-loopmidi`, `vb-audio-vb-cable` after merging main: still hold, `vs` updated (Claude).
