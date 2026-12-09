---
schema_version: 13
name: "Plugin Viewer"
slug: offscript-plugin-viewer
developer: OFFSCRIPT
developer_note: "One-person developer run by Turan Baghmanov (Azerbaijan), per OFFSCRIPT's terms page; sales handled by Paddle as reseller"
category: utilities/routing
platforms: [Windows]
platforms_note: "Windows 10/11 · Ableton Live 11.3+ or 12 with Max for Live · 64-bit VST3 and VST2 plugins (VST2 on a best-effort basis) · a Mac version (macOS 11+, Live 11.2.7+) is being updated and not on sale on 9 Dec 2026; buyers get it when it returns"
formats: [Max for Live]
price_usd: 10
price_model: paid
price_note: "$10 one-time on offscriptaudio.com (9 Dec 2026), personal licence · 14-day no-questions refund · plugins you load need their own licences"
difficulty: beginner
difficulty_reason: "Drag a plugin in from Live's browser and it appears in the device chain."
first_release: "2026-12"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "Site shows 'Out now'; terms updated 7 Dec 2026. No changelog or version number published; updates are offered inside Live."
added: 2026-12-09
differentiators:
  - text: "Runs as a Max for Live device, showing VST plugin interfaces right in Ableton Live's device view instead of floating windows."
    vs: &peers [waves-immersive-wrapper, vb-audio-voicemeeter, audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable]
  - text: "Works only in Ableton Live, on Windows for now."
    vs: *peers
  - text: "Hosts up to eight plugins side by side per device, effects or an instrument on a MIDI track."
    vs: *peers
keywords:
  - k: lightweight
    why: "A single small device: up to 8 plugins side by side, add another device for more."
  - k: minimal
    why: "Does one job: load plugins inline, open them in windows, map up to 64 knobs."
  - k: visual
    why: "Plugin interfaces sit in Live's device chain where you can see them."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://offscriptaudio.com/
stores: []
links:
  - label: "Developer"
    url: https://offscriptaudio.com/
  - label: "Refund policy"
    url: https://offscriptaudio.com/refund.html
images:
  - src: /images/tools/offscript-plugin-viewer/ui-1.webp
    alt: "Plugin Viewer device in Ableton Live hosting two VST plugins"
    source: "Image: OFFSCRIPT"
    permission: "official site, https://offscriptaudio.com/ (assets/plugin-viewer.webp), downloaded 2026-12-09; cropped to the device. The plugins shown (u-he Diva, XLN RC-20) are third-party and not included"
  - src: /images/tools/offscript-plugin-viewer/ui-2.webp
    alt: "Plugin Viewer in an Ableton Live set"
    source: "Image: OFFSCRIPT"
    permission: "official site, https://offscriptaudio.com/ (assets/plugin-viewer.webp), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A Max for Live device that loads your VST3 and VST2 plugins inside Ableton Live's device view, up to eight side by side per device, effects or an instrument on a MIDI track. You drag plugins in from Live's browser or pick them from a list, open any of them in its own window, automate up to 64 of their knobs from Live, and the plugins and their settings are saved with the Live Set. For Live users on Windows who want third-party plugins in the device chain rather than in floating windows.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Mac version: "Updating" on 9 Dec 2026; add macOS to platforms when it's back on sale.
- Launch date and version not published; first_release set from the site's "Out now" and the 4–7 Dec 2026 policy dates.
- Demos: no video found that clearly shows this product (searched YouTube).
- Mentions: none found (general search, KVR, CDM, BPB, Rekkerd, MusicRadar, Gearnews, Synthtopia).
- Instagram: the link Gad sent came from Instagram (utm_source=ig), so OFFSCRIPT has an account, but no handle is linked from the site; none listed.
- No Discord, forum or subreddit linked from the site; contact is hello@offscriptaudio.com.
- Used by: none found; new indie tool.
- Reality confidence medium: working purchase page and clear terms, but brand new with no independent coverage yet.
- Coming next from OFFSCRIPT: "The Best Looper" (live looping in Ableton with one foot pedal); also Live-only, would need its own exception.

## History
- 2026-12-09 created and published by agent from link sent by Gad (found on Instagram)
- 2026-12-09 first skipped as a single-host add-on (Max for Live device); Gad: "its a utility, we should have it". Listed as an exception to the add-on rule (see DECISIONS.md)
- 2026-12-09 first filed under workstations/plugin-hosts: developer describes it as hosting "Your VST plugins, inside Ableton Live", same job as Metaplugin and PatchWork on that shelf (Utilities has no plugin-host shelf)
- 2026-12-09 new format value `Max for Live` added for it
- 2026-12-09 moved to utilities/routing at Gad's request ("move it to utilities"); Routing chosen as it holds the other plugin wrapper (Waves Immersive Wrapper); Plugin managers is for installing and updating plugins. Differentiators rewritten against waves-immersive-wrapper; first shelf peer checked, so 'only' claims avoided.
- 2026-12-09 differentiators re-checked against new shelf peer (vb-audio-voicemeeter); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers `audinate-dante-virtual-soundcard`, `bome-midi-translator-pro`, `existential-audio-blackhole`, `jack-audio-connection-kit`, `pipewire`, `rogue-amoeba-audio-hijack`, `rogue-amoeba-loopback`, `rogue-amoeba-soundsource`, `sameset`, `tobias-erichsen-loopmidi`, `vb-audio-vb-cable` after merging main: still hold, `vs` updated (Claude).
