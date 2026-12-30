# Online Sequencer: curator notes

For data/listings/online-sequencer.md. Never shown on the site.

## Pending keywords
- browser / no install → suggest: lightweight (not added)
- piano roll → suggest: linear (not added)
- beginner-friendly, used in classrooms → suggest: educational (not added; no source that says schools use it)

## Missing / to check
- onlinesequencer.net sits behind a Cloudflare "verify you are human" check for our fetch tools and headless browser (14 Dec 2026), so the main domain and its wiki couldn't be read directly. Facts came from https://rooms.onlinesequencer.net/ (the same app on an official subdomain, served without the check): page text, menus, instrument panel and footer. The wiki (onlinesequencer.net/wiki/) was only seen through search snippets ("58 unique instruments in 6 categories" on the Instruments page, "60" on the main page), so the differentiator says "around 60".
- robots.txt allows `*` with Content-Signal search=yes, ai-train=no, use=reference; it disallows AI training crawlers by name. We only read pages for reference.
- Credits: footer reads "Made by Jacob Morgan and George Burdell"; Jacob Morgan links to twitter.com/Jacob__, George Burdell links to the Wikipedia page for the Georgia Tech prank persona. GitHub user "buildist" (name Jacob Morgan, blog buildism.net) is credited in Playtronica's Web Synths Collection entry ("by Jacob Morgan and George Burdell"); none of its public repos is Online Sequencer. The Buy Me a Coffee link goes to "ashduino101", presumably a co-maintainer; not confirmed.
- first_release: "since 2013" from the footer; month unknown (confidence medium).
- last_update: no changelog; "2026" only means it's live. The rooms subdomain shows sequence #1601 as "created 2026-07-22", which suggests rooms has its own sequence numbering; not used.
- Whether saving to the site needs an account wasn't tested (Login/Register buttons exist; "Save offline" also exists). Collaborate/sharing not tried. Footer counter read "Hosting 0 sequences" on the rooms subdomain; search snippets of the main site show 2,289,181 and later 5,336,180 sequences. Not used in the listing.
- Ads: a "Close ad" control shows; no consent dialog appeared in the headless browser.
- Demos: all independent YouTube tutorials, each checked with oEmbed. v6JBxYIiCmM ("How to Use Online Sequencer") failed oEmbed and was dropped. No official YouTube channel found.
- Mentions: MakeUseOf (Dec 2021). Outlet searches (CDM, Synthtopia, MusicRadar, BPB, KVR, MusicTech, Gearnews) returned only unrelated "online sequencer" articles (Soundation, Otomata). AlternativeTo lists it (developer Jacob Morgan, free, proprietary) but isn't a review.
- Reddit could not be searched (blocked for our search tool); r/onlinesequencer linked from the site, activity not checked. Instagram, TikTok, Equipboard not checked.
- Used by: none found.

## History
- 2026-12-14 created and published by agent from the scout queue (browser instruments for /browser/). Filed under Workstations › Browser DAWs: the site calls itself "an online music sequencer" to "make tunes in your browser and share them"; it has a multi-instrument piano roll, mixing, effects, an audio track and MP3/WAV/MIDI export, so you can make a whole track with it (not a Toy, not a single Instrument). Differentiators checked against every browser-daws listing (16: amped-studio, audiotool, bandlab, beepbox, draum-1040, fl-studio-web, gridsound, jummbox, loopdaw, opendaw, riffle, sesh, signal-midi-sequencer, soundation, soundtrap, ultrabox); closest peers Signal (piano roll, MIDI) and BeepBox (link sharing). Facts from rooms.onlinesequencer.net (live app and footer), synth.playtronica.com, github.com/buildist, alternativeto.net, MakeUseOf, the Discord invite API and YouTube oEmbed.
- 2026-12-15 differentiators checked against the new My Synthesizers Online (agent loop).
- 2026-12-19 differentiators re-checked against new shelf peer(s) hyperscore: still hold; `peers_checked` updated (Claude, social finds round).
- 2026-12-19 checked against new shelf peer(s) ComposeYogi, NoteFlow Studio: differentiators still hold, no change (agent loop, listings)
- 2026-12-26 peers checked against OpenBand: all differentiators read, none broken.
- 2026-12-26 peers checked against Vibero Studio: differentiators read, none broken.
- 2026-12-30 peer check against PulseQuaver: comparative claims searched, nothing to change (agent loop).
