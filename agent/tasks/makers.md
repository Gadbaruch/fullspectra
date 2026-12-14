# Makers — find developers we don't list yet

Runs daily at 01:30. The scout reacts to the news, which mostly covers makers we already know.
This task goes looking for **new makers**: developers (companies, small studios, solo coders,
research labs) with no listing on Fullspectra yet, and queues their best tools for the listings
task. Follow `agent/LOOP.md` first.

A *maker* is new when no file in `data/listings/` has them as `developer` (compare names loosely:
"u-he" = "u-he GmbH"; a person and their studio name are the same maker) and nothing from them is
already in `agent/queue.json` with status `queued`, `claimed` or `listed`.

## Steps
1. Build the list of known makers: every `developer` in `data/listings/*.md` plus every queue item's
   `developer`, normalised (lower case, no "GmbH/Ltd/Inc/LLC/Audio" suffixes, no punctuation).
   Read `agent/state/makers.json` (create it if missing): sources already worked through and
   makers already looked at and passed over, so no run repeats another's work.
2. Pick **today's sources**: the two lines below whose number matches the weekday (Mon = 1 … Sun = 7),
   plus any source in `makers.json` → `next` left unfinished by the last run. Check each site's
   robots.txt before reading it (skip it, and note it in `makers.json`, if it blocks ClaudeBot or
   anthropic-ai). Use official APIs where they exist; no logins, no social platforms, a few seconds
   between requests to one host.
   1. GitHub topics, sorted by recently updated, ≥ 20 stars, pushed in the last 12 months:
      `audio-plugin`, `vst3`, `clap-plugin`, `lv2`, `juce`, `synthesizer` (GitHub search API
      `search/repositories?q=topic:…`, unauthenticated is fine at this pace, or `gh api`).
      · GitHub topics `daw`, `live-coding`, `web-audio`, `music-generation`, `drum-machine`,
      `sequencer`, `tracker`.
   2. Hugging Face models and Spaces for `text-to-audio`, `text-to-music`, `audio-to-audio`
      (sorted by recent likes; only models with a stated licence and a real model card).
      · "awesome" lists on GitHub (e.g. awesome-music, awesome-audio-plugins, awesome-webaudio,
      awesome-livecoding, awesome-music-production): read the entries, not the stars.
   3. KVR Audio's developer and product pages for recent first releases, if robots.txt allows
      (KVR is discovery only: link the developer's own site, never KVR downloads).
      · Plugin-format directories: CLAP's list of plugins (cleveraudio.org), the LV2 plugin
      list (lv2plug.in), linuxaudio.org's app list.
   4. Hacker News "Show HN" posts about music/audio software (Algolia API,
      `hn.algolia.com/api/v1/search_by_date?query=…&tags=show_hn`, last 2 years).
      · JUCE forum "Made with JUCE" / showcase threads and the KVR Developer Challenge entries
      of the last two years (both list first products by small makers).
   5. itch.io tools tagged `music` / `audio` (sound toys, trackers, generators; skip game assets
      and sample packs).
      · Web audio toys and instruments: Chrome Experiments / Web Audio showcases, the Web Audio
      Conference demo pages: standalone sites by a named maker (not one-off code snippets).
   6. Apple's official RSS charts for the Music category, iPhone and iPad, new and top free/paid
      (`rss.applemarketingtools.com`), keeping only music-making apps (not players, not
      streaming, not lessons).
      · Bedroom Producers Blog, Synthtopia and CDM archives searched for "first plugin",
      "debut", "new developer", "first release" over the last 12 months.
   7. Empty spots: run `npm run scorecard` and read `reports/scorecard/latest.json`; for every
      shelf with < 8 tools, search the web for makers of that kind of tool that we don't list.
      · Makers named in our own listings' Alternatives, Mentions or Notes that have no listing.
3. For each candidate maker (aim for **25–40 new makers per run**):
   - Find their **official site** (or the GitHub repo / Hugging Face page when that is the
     official home). No official home at all → pass over.
   - Check they're **alive**: a release, commit or post in the last 2 years, or a product that is
     still sold/downloadable from them. Abandoned → pass over (unless it's a well-known classic
     still offered officially).
   - Check **scope** with the same rules as the scout (`tasks/scout.md`, "Never queue"): music
     software, not single-host add-ons, presets, sample packs, courses, cracks or leaks.
   - Queue their **1–3 most distinct tools** (flagship first; skip near-duplicates such as
     "Lite" editions). Usually one is enough; a maker with several clearly different tools gets
     up to three.
   - If they have an official news/changelog feed or GitHub releases feed, add it to
     `agent/feeds.json` (`"kind": "developer"` / `"github"`) so the scout follows them.
   Record every maker looked at in `makers.json` → `seen` (`{name, url, outcome: "queued" |
   "passed", reason?, date}`) so they aren't looked at again for 90 days.
4. Queue format as in `tasks/scout.md`, plus `"new_maker": true` and the source in `why`
   (e.g. `"new maker: GitHub topic clap-plugin, 312★, release 2026-11"`). Scoring as in the
   scout (which includes the +2 for a new maker). Duplicate check against `data/listings/` and
   the whole queue first, as always.
5. Save `makers.json` (`next`: where to resume an unfinished source, e.g. a GitHub results page),
   then publish the queue, `makers.json` and any feed additions in one commit:
   `makers: +N new makers queued (<source names>)`. Data-only push: deploy check only.

## Report
`## <time> makers — M new makers, Q tools queued (<sources>)`, then one line per source
(`GitHub clap-plugin: 14 checked, 6 queued, 8 passed (3 abandoned, 5 out of scope)`), and sources
skipped for robots.txt.
