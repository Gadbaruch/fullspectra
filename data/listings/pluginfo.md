---
schema_version: 13
name: "PlugInfo"
slug: pluginfo
developer: ThinkerSnacks
developer_note: "ThinkerSnacks LLC; Sound On Sound names the developer as Kate Stone"
category: utilities/plugin-managers
platforms: [macOS]
platforms_note: "macOS 11.5 or later · reads AU, VST, VST3, AAX and CLAP plugins (format list per Sound On Sound)"
formats: [Standalone]
price_usd: 2.99
price_model: paid
price_note: "$2.99 on the Mac App Store · Sound On Sound reports it's also free from the ThinkerSnacks website (not reachable from here to confirm)"
difficulty: beginner
difficulty_reason: "Open it and it lists every installed plugin; sorting and filtering are the only things to learn."
first_release: "2022"
first_release_confidence: medium
last_update: "2026-02"
last_update_note: "2.1.0 (27 Feb): shows each plugin's installation date (Mac App Store version history)"
added: 2026-12-08
differentiators:
  - text: "Shows the CPU architectures in every plugin, so you can see which run natively on Apple silicon and which need Rosetta."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app, wide-blue-sound-audio-plugin-uninstaller]
  - text: "Only lists and reports: it doesn't install, update, disable or move plugins, but selects them in Finder for you to back up or delete."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app, wide-blue-sound-audio-plugin-uninstaller]
  - text: "Copies full plugin details for a spreadsheet, or exports them as a .tsv file."
    vs: [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginhub, plugpane, softube-central, sonic-republic-pluginize, ujam-app, wide-blue-sound-audio-plugin-uninstaller]
keywords:
  - k: lightweight
    why: "A 3.6 MB app that refreshes itself as plugins are added or removed."
  - k: minimal
    why: "One sortable, filterable list of plugins and their details."
  - k: detailed
    why: "Name, publisher, version, format, architectures, date and size for each plugin."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.thinkersnacks.com/pluginfo/
stores:
  - label: "Mac App Store"
    url: https://apps.apple.com/app/id1626412949
links:
  - label: "Developer"
    url: https://www.thinkersnacks.com/pluginfo/
images:
  - src: /images/tools/pluginfo/ui-1.webp
    alt: "PlugInfo window filtered to 'apple': a list of plugins with publisher, version, type, architectures (Apple, Intel 64), date and size"
    source: "Image: ThinkerSnacks"
    permission: "official Mac App Store page, https://apps.apple.com/app/id1626412949 (3rd screenshot), downloaded 2026-12-08; cropped to the app window, caption removed"
demos:
  - title: "Apple Silicon Plugin Checker - Are yours \"M1 Native\" ?"
    youtube_id: "tZe01thomYY"
    source: "Soundbed Videos (YouTube)"
    official: false
mentions:
  - outlet: Sound On Sound
    title: "PlugInfo Audio Plug-In Explorer"
    url: https://www.soundonsound.com/news/pluginfo-audio-plug-explorer
    note: "News on the free explorer that checks plugins for Apple silicon support and lists their details."
community:
  places:
    - type: Forum
      status: none-found
  channels: []
used_by: []
---

## Summary
A small Mac utility that lists every audio plugin installed on your computer with its publisher, version, format, CPU architectures, date and size. You sort and filter the list, open publishers' websites, and select plugins in Finder to back them up, move them or delete them. It's for Mac users checking which plugins are ready for Apple silicon and tidying a large collection.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- apple silicon check / plugin inventory → suggest: new (function, probably not a Feel)

## Missing / to check
- Replacement for Plugin Station (Gad's approved pick for this shelf): www.pluginstation.app answers automated requests with a Cloudflare challenge (HTTP 403), so its official page couldn't be read, and we don't work around that. PlugInfo was picked because its official store page is readable. Plugin Station remains a candidate once its site can be read.
- Developer site thinkersnacks.com isn't reachable from this session; url and links come from the App Store page's developer links.
- Formats (AU, VST, VST3, AAX, CLAP), the free website version and Kate Stone as developer come from Sound On Sound via search results, not read directly.
- first_release: App Store copyright says 2022–2026; the 1.0 date isn't shown.
- Plugin managers shelf fit: it inventories and inspects plugins rather than installing or disabling them; the shelf description ("install, update and organise") covers it loosely.
- Only one demo found (a third-party video on checking Apple-silicon support).
- Famous use: not applicable; none found.

## History
- 2026-12-08 created and published by agent (batch 8, thin shelves), requested by Gad; replaces Plugin Station (site blocked by a Cloudflare challenge). Filed under Plugin managers: the App Store page calls it an audio plug-in explorer that "instantly reveals details about installed audio plug-ins" with Finder access "for maintenance". Facts from the Mac App Store page; SOS news from search results; demo checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `wide-blue-sound-audio-plugin-uninstaller` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Native Access (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (ujam-app); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (plugindex); still hold, `vs` updated (Claude).
