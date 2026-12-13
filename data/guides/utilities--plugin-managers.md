---
path: utilities/plugin-managers
title: Plugin managers
summary: >-
  Plugin managers install, update, activate and tidy the effects and instruments in your DAW, so a growing
  collection stays usable instead of becoming a long, confusing list.
read_min: 6
demos:
  - id: fx-chain
    caption: >-
      Switch effects on and off and reorder them. Each one stands for a plugin in your DAW; a plugin manager
      decides which plugins are installed, up to date and visible in that list in the first place.
key_terms:
  - term: Plugin
    plain: A small program that runs inside your DAW, adding an instrument or an effect.
  - term: Plugin format
    plain: >-
      The "plug shape" a plugin uses to connect to a DAW: VST3, Audio Units (AU, Apple only), AAX (Pro Tools)
      or CLAP. Many plugins come in several formats.
  - term: Plugin scan
    plain: When the DAW looks through the plugin folders on your computer and checks every plugin it finds.
  - term: Activation / authorisation
    plain: Proving you have a licence, often by signing in to an account or using a code or a USB key.
  - term: 32-bit / 64-bit, Intel / Apple silicon
    plain: >-
      Plugins must match your DAW and computer. Older ones may not load in a modern 64-bit DAW or on newer
      processors without an update.
  - term: Plugin folder
    plain: The system location where installers put plugin files and where DAWs look for them.
benefits:
  - title: Everything up to date in one place
    text: >-
      Instead of visiting dozens of websites, see which plugins have updates and install them together.
  - title: A shorter, clearer list in your DAW
    text: >-
      Hide what you never use, group the rest by type, and the right tool is quicker to find.
  - title: Fewer crashes and failed scans
    text: >-
      Outdated or duplicate plugins cause many DAW problems. A manager helps find and remove them.
  - title: Easier moves to a new computer
    text: >-
      Licences and installers in one account make setting up a new machine much faster.
famous:
  - artist: Fred again..
    song: Interview on the Tape Notes podcast
    year: 2026
    what: >-
      Said he had spent "thousands of hours" on plugins and now keeps only about a dozen in one menu in Logic,
      preferring to focus on songwriting. A clear example of pruning a plugin list on purpose.
    source: https://www.musicradar.com/artists/ive-spent-so-many-thousands-of-hours-wasted-on-plugins-it-just-doesnt-matter-fred-again-on-how-getting-into-the-weeds-with-software-can-distract-from-songwriting-and-make-you-less-creative
  - artist: FINNEAS
    song: Interview on the Tape Notes podcast
    year: 2022
    what: >-
      Named one software instrument that he says is on about 99% of the songs he has made: a reminder that
      many producers lean on a few well-known tools rather than a huge collection.
    source: https://www.musicradar.com/news/finneas-one-plugin-i-couldnt-live-without
  - artist: Steve Lacy
    song: Steve Lacy's Demo
    year: 2017
    what: >-
      Most of the songs were made on an iPhone, with guitar and bass arranged on the phone and drums programmed
      in Ableton Live. Listen to how much character comes from a very small set of tools.
    source: https://en.wikipedia.org/wiki/Steve_Lacy
genres:
  - name: Professional studios
    how: Studios keep the same plugin versions on every machine so sessions open the same way everywhere.
  - name: Mixing and mastering engineers
    how: Engineers who open clients' sessions need the matching plugins and versions installed and activated.
  - name: Electronic producers
    how: Large instrument collections and frequent updates make an organised, searchable plugin list essential.
  - name: Live performance
    how: Performers freeze a tested set of plugin versions before a tour, so an update can't break the show.
try_this:
  - Open your DAW's plugin list or plugin manager window and count how many plugins you have.
  - Look for duplicates (the same plugin in VST3 and AU, or old and new versions) and note which you actually use.
  - Hide or disable the duplicates and anything you haven't opened in months; most DAWs let you do this without deleting files.
  - Make a "favourites" folder or tag with the ten plugins you reach for most.
  - Check the developers' own installer apps for pending updates, and back up your project before installing them.
choosing:
  - Check which plugin formats and operating systems it supports, and whether it works with the developers you use.
  - Developer apps only manage their own products; cross-brand tools can list everything but usually can't install it.
  - Look for safe uninstalling that removes every file the installer added, not just the plugin itself.
  - If you work with others, see whether it can export a list of installed plugins and versions.
  - Read how it handles licences and offline use, in case you work without internet.
further:
  - label: Audio plug-in — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_plug-in
    kind: article
    note: What plugins are, how hosts load them, and the main formats.
  - label: Virtual Studio Technology (VST) — Wikipedia
    url: https://en.wikipedia.org/wiki/Virtual_Studio_Technology
    kind: article
    note: The history of the VST format, introduced by Steinberg in 1996, and its later versions.
  - label: Audio Units — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_Units
    kind: article
    note: Apple's plugin format for macOS and iOS and how it differs from VST.
  - label: CLAP — CLever Audio Plug-in
    url: https://cleveraudio.org
    kind: docs
    note: The open plugin format launched in 2022, with a list of hosts and plugins that support it.
  - label: KVR Audio
    url: https://www.kvraudio.com
    kind: tool
    note: A long-running database of plugins and their versions, with developer news and forums.
---

## What it is

A plugin manager is a control centre for the extra instruments and effects you add to your DAW. As soon as you have more than a handful of plugins, practical questions appear. Which ones need an update? Which are activated? Why does this one show up twice? Why did the DAW crash while scanning? A plugin manager answers those questions in one window.

Think of it like the app store and settings screen on a phone, but for your studio's tools.

## How plugins get into your DAW

When you install a plugin, its installer copies one or more files into special folders on your computer, one for each **format** (VST3, AU, AAX, CLAP). The next time your DAW starts, it **scans** those folders, tests each plugin, and adds the ones that pass to its list. Most commercial plugins also need **activation**, which links the copy on your computer to your licence.

<figure class="g-fig">
<svg viewBox="0 0 640 245" role="img" aria-label="Diagram: on the left, three plugin folders labelled VST3, AU and CLAP feed into a central plugin manager that installs and updates, activates licences, and hides or removes plugins. An arrow leads from the manager to your DAW, which scans the folders.">
<text class="dim" font-size="13" x="80" y="26" text-anchor="middle">Plugin folders</text>
<rect class="panel" x="20" y="40" width="120" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="80" y="65" text-anchor="middle">VST3</text>
<rect class="panel" x="20" y="100" width="120" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="80" y="125" text-anchor="middle">AU</text>
<rect class="panel" x="20" y="160" width="120" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="80" y="185" text-anchor="middle">CLAP</text>
<line class="ink" x1="140" y1="60" x2="180" y2="60" stroke-width="1.5"/>
<line class="ink" x1="140" y1="120" x2="180" y2="120" stroke-width="1.5"/>
<line class="ink" x1="140" y1="180" x2="180" y2="180" stroke-width="1.5"/>
<line class="ink" x1="180" y1="60" x2="180" y2="180" stroke-width="1.5"/>
<line class="ink" x1="180" y1="120" x2="210" y2="120" stroke-width="2"/>
<path class="ink" d="M220,120 L209,114 L209,126 Z"/>
<rect class="acc-fill" x="220" y="60" width="200" height="120" rx="8"/>
<rect class="acc" fill="none" x="220" y="60" width="200" height="120" rx="8" stroke-width="2"/>
<text class="ink" font-size="15" x="320" y="90" text-anchor="middle">Plugin manager</text>
<text class="dim" font-size="13" x="320" y="118" text-anchor="middle">install and update</text>
<text class="dim" font-size="13" x="320" y="140" text-anchor="middle">activate licences</text>
<text class="dim" font-size="13" x="320" y="162" text-anchor="middle">hide, sort, remove</text>
<line class="ink" x1="420" y1="120" x2="490" y2="120" stroke-width="2"/>
<path class="ink" d="M500,120 L489,114 L489,126 Z"/>
<rect class="panel" x="500" y="90" width="120" height="60" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="560" y="116" text-anchor="middle">Your DAW</text>
<text class="dim" font-size="13" x="560" y="136" text-anchor="middle">scans folders</text>
<text class="dim" font-size="13" x="320" y="228" text-anchor="middle">The manager tidies what the DAW will find when it scans</text>
</svg>
<figcaption>Installers place plugins in format folders; a manager keeps those folders current and tidy, and the DAW lists what it finds.</figcaption>
</figure>

## The main kinds

- **The DAW's own plugin manager**: most DAWs let you rescan, disable, hide and sort plugins into folders. It costs nothing and solves many problems.
- **Developer apps**: big plugin companies provide their own apps to download, update and activate their products. Each one only handles that company's plugins.
- **Cross-brand organisers**: independent tools that list every plugin on your system, show versions and formats, find duplicates and sometimes check for updates.
- **Uninstallers and cleaners**: tools that remove a plugin and the extra files and folders its installer left behind.

## Keeping sessions safe

A project file only stores which plugins you used and their settings, not the plugins themselves. If a plugin is missing, renamed or updated in an incompatible way, the project may open silently without it, and a sound you spent hours on is gone. That's why many people keep a simple list of the plugins each project uses, and why some managers can export that list.

A few habits help. Update in one batch between projects, not during one. Keep installers or an account login for everything you own, so you can reinstall later. Before archiving a finished song, export each track as audio as well, so it can be opened in the future even if a plugin no longer exists.

## A short history

Plugins became common in the 1990s, when Steinberg introduced the VST format with Cubase VST in 1996. Apple added Audio Units to macOS in the early 2000s, Avid introduced AAX for Pro Tools in 2011, and a group of developers launched the open CLAP format in 2022. Each change in computers (from 32-bit to 64-bit, and on Macs from Intel to Apple silicon) left some older plugins behind, which is part of why tools for tracking versions and compatibility appeared.

## Common mistakes

- **Updating in the middle of a project.** A new version can sound or behave slightly differently. Finish the project, or back it up first.
- **Deleting by hand.** Removing only one file can leave presets, licences and other formats behind. Use the developer's uninstaller or a dedicated tool.
- **Installing every format.** If your DAW uses VST3, you rarely need the VST2 and AAX versions too; extra copies slow down scans and clutter lists.
- **Hoarding.** A smaller set of tools you know well is usually faster to work with than hundreds you've never opened.
