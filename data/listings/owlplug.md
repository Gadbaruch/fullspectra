---
schema_version: 13
name: "OwlPlug"
slug: owlplug
developer: DropSnorz
developer_note: "Free, open-source project maintained on GitHub by DropSnorz since 2018, with outside contributors; also behind the OwlPlug plugin registry"
category: utilities/plugin-managers
platforms: [Windows, macOS, Linux]
platforms_note: "Windows 10/11 64-bit · macOS 10.15+ (Intel) or 11+ (Apple Silicon) · Linux x64 as .deb (Ubuntu 20.04+ or equivalent) or AppImage · about 200 MB disk space"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0): no subscription, trial limit or premium tier, and no account needed"
licence: "GPL-3.0"
difficulty: beginner
difficulty_reason: "It finds installed plugins on first launch; registries and project scanning are one tab away."
first_release: "2018"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "2.1.1 (9 Nov 2026): smaller minimum window, AU install fix, .tar.xz packages"
added: 2026-12-07
differentiators:
  - text: "The only plugin manager on this shelf that runs on Linux, and it finds LV2 plugins as well as VST2, VST3 and AU."
    vs: &peers [wide-blue-sound-audio-plugin-uninstaller, midifex-plugoff, softube-central, pluginhub, sonic-republic-pluginize, ujam-app, native-instruments-native-access, pluginfo, plugindex, plugpane]
  - text: "Browses and installs free plugins from open community registries that any developer or distributor can publish to."
    vs: *peers
  - text: "Scans Ableton Live, Reaper and Studio One projects to list the plugins they need and which are missing."
    vs: *peers
  - text: "Free and open source (GPL-3.0), with no account, subscription or premium tier."
    vs: *peers
keywords:
  - k: automatic
    why: "Scans every standard plugin folder on first launch, with no manual registration."
  - k: collaborative
    why: "Installs from community registries that any developer or distributor can publish to."
  - k: detailed
    why: "Shows each plugin's version, path and components, and lists which plugins your DAW projects need."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://owlplug.com/
links:
  - label: "Developer"
    url: https://owlplug.com/
  - label: "Download"
    url: https://owlplug.com/download
  - label: "Source code (GitHub)"
    url: https://github.com/DropSnorz/OwlPlug
  - label: "Releases"
    url: https://github.com/DropSnorz/OwlPlug/releases
  - label: "Wiki"
    url: https://github.com/DropSnorz/OwlPlug/wiki
  - label: "Open Audio Stack registry"
    url: https://github.com/open-audio-stack/open-audio-stack-registry
images:
  - src: /images/tools/owlplug/ui-1.webp
    alt: "OwlPlug Plugins tab: installed plugins in a folder tree, with the selected plugin's version, path and components"
    source: "Image: OwlPlug"
    permission: "official site, https://owlplug.com/ (owlplug-screenshot-plugins-no-border.png), downloaded 2026-12-07"
  - src: /images/tools/owlplug/ui-2.webp
    alt: "OwlPlug Explore tab: free instruments and effects from the OwlPlug Registry, each with formats and an Install button"
    source: "Image: OwlPlug"
    permission: "official site, https://owlplug.com/ (owlplug-screenshot-explore-crop.png, cropped by OwlPlug), downloaded 2026-12-07"
  - src: /images/tools/owlplug/ui-3.webp
    alt: "OwlPlug Projects tab: an Ableton Live project with the plugins it uses marked Found or Missing"
    source: "Image: OwlPlug"
    permission: "official site, https://owlplug.com/ (owlplug-screenshot-projects-crop.png, cropped by OwlPlug), downloaded 2026-12-07"
demos: []
mentions:
  - outlet: MusicTech
    title: "Best freeware of the month: June 2021"
    url: https://musictech.com/guides/buyers-guide/best-freeware-roundup-june-2021/
    date: "2021-06"
    note: "Freeware pick: plugin management and installation for Windows and Mac, with a community store that other distributors can copy."
  - outlet: "KVR Audio forum"
    title: "OwlPlug - An audio plugin manager"
    url: https://www.kvraudio.com/forum/viewtopic.php?t=527349
    note: "The developer's long-running thread, from the early betas through Mac, AU, Linux and LV2 support."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/nEdHAMB
      note: "linked from owlplug.com and the GitHub README"
    - type: GitHub Discussions
      status: official
      url: https://github.com/DropSnorz/OwlPlug/discussions
      note: "linked from owlplug.com footer"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "GitHub"
      url: https://github.com/DropSnorz/OwlPlug
  sentiment: "The KVR thread is mostly feature requests and thanks; users welcomed Mac, Linux and LV2 support as it arrived."
used_by: []
---

## Summary
A free, open-source plugin manager for Windows, macOS and Linux. It finds the VST2, VST3, AU and LV2 plugins you already have, lets you browse and install free plugins from open community registries, and scans Ableton Live, Reaper and Studio One projects to show which plugins are missing. It suits anyone with a messy plugins folder, especially Linux users and fans of free plugins.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- decentralized / open registries → suggest: existing `collaborative` (used)

## Missing / to check
- First release: the GitHub repo dates from Jan 2018 (Ecosyste.ms, via search) and the site says "8+ years active"; the first public beta seems to be around 2019 (KVR / The Sound Board threads). GitHub pages (releases, repo) refuse this session, so the exact first tag wasn't read. Confidence low.
- Demos: no YouTube video about OwlPlug found (searches return unrelated "Owl" products). Recheck.
- Developer: the GitHub owner is DropSnorz (Arthur, per a forum post seen in search results); location and team size unknown. The site footer reads "© 2026 OwlPlug".
- KVR product page and forum pages block automated requests; the forum summary comes from search-result text.
- Supported DAWs for project scanning: Ableton Live, Reaper and Studio One (site); more may be listed on the wiki page "Projects and DAW Support" (not read).
- CLAP isn't mentioned on the site; the Explore screenshot shows a CLAP badge on one registry entry.
- Famous use: dedicated searches found nothing; none expected for a plugin manager.
- Reddit, Instagram and TikTok not searchable from this session.

## History
- 2026-12-07 created and published by agent, requested by Gad; filed under Plugin managers: owlplug.com calls it "The Audio Plugin Manager" that "discovers and organizes your installed audio plugins, and lets you install new ones". Facts from owlplug.com (home, /download with 2.1.1 release notes), the GitHub README and LICENSE (raw.githubusercontent.com), and search results for KVR, MusicTech and Ecosyste.ms.
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 4 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields.
