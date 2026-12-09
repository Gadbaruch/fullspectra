---
schema_version: 13
name: "Softube Central"
slug: softube-central
developer: Softube
developer_note: "Plugin and hardware maker (Console 1, Modular, Flow subscription suites); Central is its installer and licence app"
category: utilities/plugin-managers
platforms: [macOS, Windows]
platforms_note: "Mac (universal build) and Windows installers · current version 3.1.0 per Softube's known-issues page (updated 5 Nov 2026)"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free; download it from My Account after signing in to a Softube account with a linked iLok account · direct per-plugin installers remain available, but then licences are activated in PACE's iLok License Manager instead"
difficulty: beginner
difficulty_reason: "Sign in, then install, update, activate or uninstall Softube plug-ins from Installed, Available and Updates tabs."
first_release: "2020"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "3.1.0 linked from the Softube Central known-issues page, last updated 5 Nov 2026; the release date of 3.1.0 itself wasn't found"
added: 2026-12-09
keywords:
  - k: automatic
    why: "Installs, updates and activates your Softube licences from one list, with an Update All action."
  - k: minimal
    why: "Three tabs (Installed, Available, Updates), a search box and per-plug-in buttons."
  - k: lightweight
    why: "Does one job, for one maker: getting Softube products installed and licensed."
differentiators:
  - text: "Manages only Softube's own plug-ins and Flow subscription products, and activates them on iLok without the iLok License Manager."
    vs: &peers [midifex-plugoff, native-instruments-native-access, owlplug, plugindex, pluginfo, pluginhub, plugpane, sonic-republic-pluginize, ujam-app, wide-blue-sound-audio-plugin-uninstaller]
  - text: "Shows the installed and the newest version of each Softube plug-in side by side, with Uninstall All and Update All actions."
    vs: *peers
  - text: "Downloaded from a signed-in Softube account page rather than a public link, and needs an iLok account linked to it."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.softube.com/softube-central-and-installers
stores: []
links:
  - label: "Softube Central (free)"
    url: https://www.softube.com/softube-central-and-installers
  - label: "How to install your products"
    url: https://www.softube.com/support/support-getting-started/how-do-i-install-my-products
  - label: "Known issues"
    url: https://www.softube.com/support/known-issues/softube-central
images:
  - src: /images/tools/softube-central/ui-1.webp
    alt: "Softube Central's My Plug-ins view: Installed, Available and Updates tabs over a list of Softube plug-ins with version, activation status and Uninstall buttons"
    source: "Image: Softube"
    permission: "official site, https://www.softube.com/softube-central-and-installers (softube-central-and-installers-sc-block.jpeg), cropped to the app window, downloaded 2026-12-09"
demos:
  - title: "Softube Installation & Activation Process"
    youtube_id: "8bY_0kx5bzw"
    source: "Plugin Boutique (YouTube)"
    official: false
mentions:
  - outlet: Production Expert
    title: "Plugin Managers Compared: Which Is Best for Your Studio In 2026?"
    url: https://www.production-expert.com/production-expert-1/plugin-managers-compared-which-is-best-for-your-studio-in-2026
    note: "Comparison of plugin and licence managers; not read directly, so Softube Central's coverage in it is unconfirmed."
  - outlet: KVR Audio
    title: "New Softube Central"
    url: https://www.kvraudio.com/forum/viewtopic.php?p=9243852
    date: "2026-05"
    note: "Forum thread on the new version's Auto Activate setting, which puts licences on the computer unless switched off."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/user/SoftubeStudios
    - label: Instagram
      url: https://www.instagram.com/softubestudios/
    - label: Facebook
      url: https://www.facebook.com/SoftubeStudios/
  sentiment: "Forum threads mostly discuss setup problems (helper install failures, update loops, licences landing on the computer instead of an iLok key); Softube lists the update loop and missing iLok-dongle support as known issues."
---

## Summary
Softube's free app for installing and activating its plug-ins. You sign in with your Softube account, and it lists the plug-ins you own with their installed and latest versions, so you can install, update, activate or uninstall them from one window. It's for anyone who owns Softube plug-ins or a Flow subscription.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- installer / licence manager → suggest: new (function, probably not a Feel)

## Missing / to check
- Research limits: Softube Central & Installers, the install support article and the known-issues page on softube.com read 2026-12-09. Softube publishes no release notes or launch date for Central itself; first_release 2020 is a guess from a Cakewalk forum thread of Dec 2020 ("Run SC to update!") seen in search results, so confidence low.
- Known issues (Softube's page): iLok dongle activation not yet supported in Central (use iLok License Manager); "Uninstall All" has no per-product progress; no auto-deactivation on uninstall.
- Demos: only one video found (Plugin Boutique's install walkthrough), checked with oEmbed; no official Softube video about Central. Recheck SoftubeStudios channel.
- Mentions: no review of Central itself found. Production Expert's 2026 comparison and the KVR thread known only from search results (KVR is Cloudflare-blocked).
- Image is a small official composite (879 × 550) cropped to the app window, so it's only 565 px wide; swap for a larger one if Softube publishes it.
- Famous use: not applicable to an installer; none found.

## History
- 2026-12-09 created and published by agent (batch 13A), requested by Gad; filed under Plugin managers: Softube calls it "the best way to install and activate your plug-ins". Facts from softube.com support pages and search results.
- 2026-12-09 differentiators re-checked against new shelf peers (plugindex); still hold, `vs` updated (Claude).
