---
schema_version: 13
name: "Audio Plugin Uninstaller"
slug: wide-blue-sound-audio-plugin-uninstaller
developer: Wide Blue Sound
developer_note: "Founded in 2015 by producer Nathan Rightnour and film composer Jeff Rona; also makes the Orbit, Eclipse and Elysium synths"
category: utilities/plugin-managers
platforms: [macOS]
platforms_note: "Mac only · macOS 10.14 Mojave and later, Sequoia listed as supported (product page, 8 Dec 2026) · no Windows version"
formats: [Standalone]
price_usd: 9
price_model: paid
price_note: "$9 one-time (product page, 8 Dec 2026) · given away free at launch in Aug 2023, earlier list price $10 · updates by re-downloading from the purchase email"
difficulty: beginner
difficulty_reason: "Pick a plugin from a list and press Uninstall; the receipt-based mode decides which files go."
first_release: "2023-08"
first_release_confidence: medium
last_update: "2023"
last_update_note: "Current version 1.1.2 (product page); its release date wasn't found. v1.1 was covered in Dec 2023"
added: 2026-12-08
differentiators:
  - text: "Removes a plugin by reading its original installer receipts and reversing them, while keeping files that other installed plugins still use."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app]
  - text: "Does one job, uninstalling: it doesn't update, disable, back up or track licences for your plugins."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app]
  - text: "Lets you open a plugin's installer package to find the presets, preferences and other hidden files it put on your Mac."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app]
keywords:
  - k: lightweight
    why: "A small single-purpose Mac app for removing plugins and their leftovers."
  - k: automatic
    why: "Uninstaller mode works out from the install receipts which files belong to a plugin and removes them."
  - k: minimal
    why: "One window with two modes, Uninstallers and All Plugins, plus a search field."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.widebluesound.com/audio-plugin-uninstaller/
stores: []
links:
  - label: "Developer"
    url: https://www.widebluesound.com/audio-plugin-uninstaller/
  - label: "About Wide Blue Sound"
    url: https://www.widebluesound.com/about/
images:
  - src: /images/tools/wide-blue-sound-audio-plugin-uninstaller/ui-1.webp
    alt: "Audio Plugin Uninstaller window in Uninstallers mode, listing plugin packages with install date and size, and View Package and Uninstall Package buttons"
    source: "Image: Wide Blue Sound"
    permission: "official site, https://www.widebluesound.com/audio-plugin-uninstaller/ (product screenshot), downloaded 2026-12-08"
demos:
  - title: "Audio Plugin Uninstaller"
    youtube_id: "Xh9cETSU3eA"
    source: "Wide Blue Sound (YouTube)"
    official: true
  - title: "Use THIS to safely uninstall [audio] plugins!"
    youtube_id: "l3_tp2BfUOA"
    source: "Danny Danymal Lee (YouTube)"
    official: false
  - title: "Streamline Your Mac for Peak Performance: Mastering Wide Blue Sound's Audio Plugin Uninstaller"
    youtube_id: "UOvm_vuqI_s"
    source: "Adrian Earnshaw (YouTube)"
    official: false
  - title: "INCREÍBLE: Audio Plugin Uninstaller 100% GRATIS (REG $10) | (Cómo borrar plugins de audio?)"
    youtube_id: "BnIjcWZLsHc"
    source: "Eddie Productor Musical (YouTube)"
    official: false
mentions:
  - outlet: Bedroom Producers Blog
    title: "Wide Blue Sound Offers FREE Audio Plugin Uninstaller For macOS"
    url: https://bedroomproducersblog.com/2023/08/15/mac-audio-plugin-uninstaller/
    date: "2023-08"
    note: "Launch news from the free giveaway; explains the receipt-based removal."
  - outlet: Production Expert
    title: "Plugin Hoarder? You Need This Free Application"
    url: https://www.production-expert.com/production-expert-1/plugin-hoarder-you-need-this-free-application
    note: "Points out that deleting a plugin file from its folder often leaves other files behind, which this app clears."
  - outlet: Synth Anatomy
    title: "Wide Blue Sound Audio Plugin Uninstaller makes uninstalling plugins a breeze"
    url: https://synthanatomy.com/2023/08/wide-blue-sound-audio-plugin-uninstaller-makes-uninstalling-plugins-a-breeze.html
    date: "2023-08"
    note: "First look; hopes for a Windows version."
  - outlet: Sonicstate
    title: "Uninstalling Mac Audio Plug-Ins Gets Easier"
    url: https://sonicstate.com/news/2023/12/04/easy-way-to-uninstall-mac-audio-plug-ins/
    date: "2023-12"
    note: "News on version 1.1."
  - outlet: Mix
    title: "Audio Plugin Uninstaller 1.1 Debuts"
    url: https://www.mixonline.com/technology/news-products/audio-plugin-uninstaller-1-1-debuts
    note: "Product news on the 1.1 update."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@WideBlueSound
    - label: "Facebook"
      url: https://facebook.com/widebluesound
  sentiment: "Reviews and forum posts welcome a clean way to remove Mac plugins; the usual wishes are a Windows version, and one blogger preferred another manager's layout."
used_by: []
---

## Summary
A Mac app for removing audio plugins and everything they installed. In Uninstallers mode it reads each plugin's installation receipt and undoes it; in All Plugins mode you can work with single plugin files, filter by format and clear out formats you don't use, such as AU or AAX. It's for Mac producers who try a lot of demos and want their plugin folders and drives kept clean.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- uninstaller / cleanup → suggest: new (function, probably not a Feel)

## Missing / to check
- Current OS support: the product page lists macOS 10.14 to Sequoia (15). A July 2025 KVR user comment (seen only in search results; KVR is blocked) reports a helper/XPC error on 15.5, and the developer's Notion help page lists an XPC error and a crash on launch as known issues. Support for macOS 26/27 isn't stated. reality_confidence set to medium for this reason.
- Release date of 1.1.2 not found; last_update kept at 2023 (low).
- Mix (mixonline.com) mention date not seen.
- Famous use: none found; the product page only quotes reviewers and forum users.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 10a, thin shelves), requested by Gad; filed under Plugin managers: the developer lists it under Utilities and calls it "the missing plugin uninstaller for Mac". Facts from widebluesound.com (product and about pages); mentions and dates from search results; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Native Access (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ujam-app); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (plugindex); still hold, `vs` updated (Claude).
