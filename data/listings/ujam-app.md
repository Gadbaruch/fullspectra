---
schema_version: 13
name: "UJAM App"
slug: ujam-app
developer: UJAM
developer_note: "Maker of the Virtual Drummer, Guitarist, Bassist, Beatmaker, Usynth, Finisher and Symphonic Elements plug-ins; the App is its free installer and manager"
category: utilities/plugin-managers
platforms: [macOS, Windows]
platforms_note: "Windows 10–11 · macOS 12 Monterey to 26 Tahoe, separate Intel and Apple silicon downloads (the page notes Rosetta is required on Apple silicon) · older builds for Catalina and Mojave on the support site"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free download for macOS and Windows on the App page (agree to the terms, then download) · signing in with a UJAM account is needed to sync licences and install plug-ins"
difficulty: beginner
difficulty_reason: "Sign in, and every product you own or want to try is one Download or Start Trial button away."
first_release: "2021"
first_release_confidence: low
last_update: "2026-12"
last_update_note: "v1.2.12 is the current version on the App page (9 Dec 2026)"
added: 2026-12-09
keywords:
  - k: minimal
    why: "One list of UJAM products with a search bar, two filters and a button per product."
  - k: lightweight
    why: "A small installer app; Windows download is about 123 MB."
  - k: high-level
    why: "Downloading, installing, activating and updating happen with one button, with no installers or licence files to handle."
differentiators:
  - text: "Starts free, time-limited trials of any UJAM plug-in from the app, counts the days left, and activates a plug-in in place once it's bought."
    vs: &peers [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, plugpane, softube-central, sonic-republic-pluginize, wide-blue-sound-audio-plugin-uninstaller]
  - text: "Manages only UJAM's own plug-ins, and some of them, such as Usynth and Virtual Pianist, need it installed to run."
    vs: *peers
  - text: "Can update every installed UJAM plug-in at once from an Updates filter, and uninstall them as well."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.ujam.com/app/
stores: []
links:
  - label: "UJAM App (free download)"
    url: https://www.ujam.com/app/
  - label: "UJAM App FAQ"
    url: https://support.ujam.com/hc/en-us/articles/4408406593938-UJAM-App-FAQ
  - label: "Changelog"
    url: https://support.ujam.com/hc/en-us/articles/4765716331538
images:
  - src: /images/tools/ujam-app/ui-1.webp
    alt: "UJAM App window: a product search bar and filters above a list of Usynth plug-ins with Buy, Download and Download Update buttons"
    source: "Image: UJAM"
    permission: "official site, https://www.ujam.com/app/ (UJAM-App-Front image), downloaded 2026-12-09"
  - src: /images/tools/ujam-app/ui-2.webp
    alt: "The UJAM App's product list with Buy, Start Trial and Install buttons, shown in front of several UJAM plug-in windows"
    source: "Image: UJAM"
    permission: "official site, https://www.ujam.com/app/ (ujamapp.png hero image), downloaded 2026-12-09"
demos:
  - title: "Free Plug-in Trials – Quick Start Tutorial"
    youtube_id: "QM-6fSHXAIA"
    source: "ujam Instruments (YouTube)"
    official: true
  - title: "7 Things you'll wish you'd known about UJAM Plug ins"
    youtube_id: "mld2swWXIMw"
    source: "ujam Instruments (YouTube)"
    official: true
  - title: "⚡ujam App: Como instalar los plugins de ujam⚡"
    youtube_id: "wyfs5CTjmYs"
    source: "Alonso Ararat (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Little discussion of the app itself; UJAM's support pages cover install problems, and one KVR forum user complained that it kept popping up whenever a host opened."
---

## Summary
UJAM's free app for getting its plug-ins onto your computer. You sign in, and it lists every UJAM instrument and effect, with buttons to download, install, activate, update, uninstall or start a free trial. It's for anyone who owns or wants to try UJAM plug-ins on Mac or Windows.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- installer / licence manager → function, not a Feel

## Missing / to check
- Replacement pick for UA Connect (Cloudflare-blocked); chosen because ujam.com/app loads and it's a maker's own manager like Native Access on this shelf. Not a single-host add-on: it's a standalone app.
- first_release: unknown. Support article IDs suggest the FAQ dates from about 2021, and Plugin Boutique's guide shows an early Windows installer "UJAM Setup 0.3.1"; no launch date found. Low confidence.
- The Rosetta note on the App page ("Supported on Intel Macs & Apple Silicon Macs (Rosetta required)") conflicts with the separate macOS ARM64 download; recheck.
- Changelog and FAQ (support.ujam.com) not reachable from this session; facts come from the App page.
- No independent reviews or news found (search returned UJAM's own pages, Trustpilot and one KVR forum post). Mentions left empty.
- Community: the App page footer links no socials for the app; UJAM's general channels weren't added.
- Famous use: not applicable; none found.

## History
- 2026-12-09 created and published by agent (batch 12A, replacement for UA Connect), requested by Gad; filed under Plugin managers: UJAM calls it "a quick and easy way for you to install, authorize, and update all existing and new plug-ins". Facts from www.ujam.com/app/ and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (plugindex); still hold, `vs` updated (Claude).
