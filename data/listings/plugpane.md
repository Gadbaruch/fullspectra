---
schema_version: 13
name: "PlugPane"
slug: plugpane
developer: Aaron Glass
developer_note: "Independent Mac developer; sells PlugPane licences through Gumroad"
category: utilities/plugin-managers
platforms: [macOS]
platforms_note: "macOS 12 Monterey or later · universal app for Apple Silicon and Intel, signed and notarized · scans VST, VST3, AU, AAX, CLAP and Waves folders; works with plugin files, so it doesn't matter which DAW you use"
formats: [Standalone]
price_usd: 0
price_model: freemium
price_note: "Free download with a 7-day trial of every feature · after the trial, scanning, search, filters, plugin details and the Bin stay free with no time limit · $9.99 one-time licence (Gumroad, one Mac) unlocks updates, enabling/disabling, tags, the Duplicate Finder, licence vault and snapshots · versions up to 3.0.1 were free (plugpane.com, 8 Dec 2026)"
difficulty: beginner
difficulty_reason: "One scan lists every plugin; turning plugins off, tagging and clearing duplicates are single clicks with a recoverable Bin."
first_release: "2024-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "4.0.3 on 2 Dec 2026 (better Session Viewer matching, cleaner developer names); 4.0.0 on 30 Nov 2026 added the paid licence and the Session Viewer; earliest listed release 1.01 on 20 Dec 2024 (plugpane.com release notes)"
added: 2026-12-08
keywords:
  - k: automatic
    why: "Checks every plugin for updates, then downloads and installs them, moving the old version to the Bin first."
  - k: detailed
    why: "Shows each plugin's format, version, size, location and licence, and exports the whole list to CSV."
  - k: visual
    why: "Colour-coded tags and format badges let you sort a large library by eye."
differentiators:
  - text: "Opens Logic Pro, Pro Tools, Cubase, Ableton Live, Reaper and Studio One sessions to list the plugins they use and which are missing."
    vs: &peers [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, softube-central, sonic-republic-pluginize, ujam-app, wide-blue-sound-audio-plugin-uninstaller]
  - text: "Saves your whole collection, with tags and licence details, as a CSV snapshot, and imports iLok License Manager exports to restore them."
    vs: *peers
  - text: "After a 7-day trial, scanning and browsing stay free; a $9.99 one-time licence unlocks updates, tags and cleanup."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.plugpane.com/
stores:
  - label: "Gumroad (licence)"
    url: https://rnglss.gumroad.com/l/plugpane
links:
  - label: "Developer"
    url: https://www.plugpane.com/
  - label: "Documentation"
    url: https://www.plugpane.com/learn
  - label: "Release notes"
    url: https://www.plugpane.com/release-notes
images:
  - src: /images/tools/plugpane/ui-1.webp
    alt: "PlugPane Plugin Library: plugins listed with format, vendor, path and an on/off switch, with a details panel on the right"
    source: "Image: PlugPane"
    permission: "official site, https://www.plugpane.com/ (main.png), downloaded 2026-12-08; not cropped"
  - src: /images/tools/plugpane/ui-2.webp
    alt: "PlugPane Duplicate Finder: duplicate groups with Preserve Types buttons for AU, VST, VST3 and AAX"
    source: "Image: PlugPane"
    permission: "official site, https://www.plugpane.com/ (dupefinder.png), downloaded 2026-12-08; not cropped"
  - src: /images/tools/plugpane/ui-3.webp
    alt: "PlugPane Session Viewer listing the plugins in a Reaper project, marked installed or missing with download links"
    source: "Image: PlugPane"
    permission: "official site, https://www.plugpane.com/ (session_viewer.png), downloaded 2026-12-08; not cropped"
demos: []
mentions:
  - outlet: Gearspace
    title: "PlugPane: free macOS audio plugin manager"
    url: https://gearspace.com/threads/plugpane-free-macos-audio-plugin-manager.1459736/
    note: "Title reconstructed from the thread URL. Forum thread from the free era where the developer answers questions on scanning preset folders and subfolders (seen in search results, not opened)."
  - outlet: Production Expert
    title: "Plugin Managers Compared: Which Is Best for Your Studio In 2026?"
    url: https://www.production-expert.com/production-expert-1/plugin-managers-compared-which-is-best-for-your-studio-in-2026
    note: "2026 roundup of multi-brand plugin managers that includes PlugPane (per search results; page not opened)."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://gearspace.com/threads/plugpane-free-macos-audio-plugin-manager.1459736/
      note: "Gearspace thread with developer replies (seen in search results)"
    - type: Discord
      status: none-found
  channels: []
  sentiment: "Gearspace users liked a free tool for finding duplicates and tagging; questions were about preset folders and subfolder scanning (search snippets)."
used_by: []
---

## Summary
A Mac app that finds every VST, VST3, AU, AAX, CLAP and Waves plugin on your computer and lets you manage them outside the DAW. You can switch plugins off without deleting them, tag them, clear out duplicate formats, track and install updates, keep licence keys, and open a DAW session to see which of its plugins you're missing. It's for Mac producers whose plugin folders have grown messy.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- plugin management / update tracking → function, not a Feel

## Missing / to check
- Developer name: plugpane.com doesn't name the developer; "Aaron Glass" comes from AlternativeTo (search results) and matches the brief. The Gumroad seller handle is "rnglss". Confirm before adding more to the developer entry.
- Price change: PlugPane was free until 3.0.1 (Oct 2026); 4.0.0 (30 Nov 2026) introduced the trial plus $9.99 licence. Older mentions call it free.
- The home page mock-up shows "v4.1.0" but the release notes stop at 4.0.3 (2 Dec 2026).
- Demos: no YouTube videos found (searches for "PlugPane" returned nothing relevant).
- Mentions: Gearspace and Production Expert pages seen only in search results; no review read.
- Famous use: none found (Production Expert, Gearspace searches only).
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Plugin managers: the developer calls it "a purpose-built plugin manager for macOS". Facts from plugpane.com (home, /learn, /release-notes) and search results.
- 2026-12-08 differentiators re-checked against new shelf peer `wide-blue-sound-audio-plugin-uninstaller` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Native Access (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ujam-app); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (plugindex); still hold, `vs` updated (Claude).
