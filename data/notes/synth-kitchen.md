# Synth Kitchen: curator notes

For data/listings/synth-kitchen.md. Never shown on the site.

## Pending keywords
- patching / cables → covered by modular (already used)
- educational: possible (blank canvas, a /learn route exists in the source) but no tutorial content found on the live site; not used

## Missing / to check
- Developer: the queue note says "Ryan Morrow"; nothing read this run confirms that name. The GitHub repo rain-sk/synth.kitchen (homepage https://synth.kitchen) belongs to the profile "Rain", Berlin, whose website field is synth.kitchen; commits are by "Rain" plus a bot (pxl-bot). Searches for "Ryan Morrow" + Synth Kitchen found nothing. Listed as "Rain (rain-sk)"; rename if Gad knows the real credit. No data/developers.yaml entry exists (grep for Morrow / synth kitchen / rain found none).
- The site's About link is a placeholder (href "#", in the source too); no about text, credits or socials on the site.
- first_release: unknown exactly. The GitHub repo was created 27 Mar 2018 (API created_at); its history was rewritten ("initial commit" 16 Jun 2025), so no early commits. The Wayback Machine has synth.kitchen captures from 22 Nov 2019. Set "2018-03", low confidence.
- Licence: the repo has no licence file (GitHub API licence: null), so not tagged open-source even though the source is public.
- Features read from the live app on 14 Dec 2026 (headless Chrome via Playwright: Random patch, Start button, module text) and the repo source (main branch, 12 Dec 2026): module types clock, compressor, delay, envelope, filter, gain, gate, limiter, midi-cc, midi-clock, midi-trigger, noise, oscillator, output, pan, scope, sequencer, shift, vca (all confirmed as names in the live JS bundle); toolbar record downloads <patch name>.wav; drafts kept in localStorage; "save to cloud" says "sign in to save"; dashboard has duplicate ("fork") and delete. Random opens patches saved by others (URLs like ...-fork-...). MIDI not tested with hardware.
- Mobile behaviour not tested.
- Mentions: none found (general search, plus youtube.com, cdm.link, synthtopia.com, musicradar.com, kvraudio.com, news.ycombinator.com). Reddit not reachable with our search tool; Instagram, TikTok, Equipboard not checked.
- Demos: no YouTube videos found.
- reality_confidence medium: the app loads and works and the repo is active, but no independent mentions or developer presence beyond GitHub.
- Shelf: Instruments › Synths › Modular synths. It records WAV and takes MIDI input and clock, so a track can realistically be made with it; not a toy. Alternative would be Workstations › Modular & patching (Cardinal, Neon Patcher), but its modules are synth building blocks with no host/DAW features, like WebModular, which sits on Modular synths.
- Peer claim now untrue: webmodular's differentiator "The only browser synth in this category: it runs on a web page with no install, sound generated in JavaScript." needs rewriting (not edited by this agent).
- Used by: none found.

## History
- 2026-12-14 created and published by agent from the scout queue (browser instruments for /browser/). Filed under Instruments › Synths › Modular synths: the page describes itself as "Synth Kitchen - Modular Synthesizer" and the repo as in-browser modular synthesis with Web Audio and Web MIDI; it records WAV and takes MIDI, so it's a tool, not a toy. Differentiators checked against every modular-synths listing (21); closest peers WebModular (browser, fixed panel, shareable URL patches) and SynthVR (shared patches browsed at random). Facts from synth.kitchen (live app and JS bundle), github.com/rain-sk/synth.kitchen (API and source), the GitHub profile rain-sk, and the Wayback Machine CDX index.
- 2026-12-14 differentiators re-checked against new shelf peer `sugar-bytes-factory`: still hold; `peers_checked` updated (agent loop).
- 2026-12-15 checked against new shelf peers (nextepochs-audio-sovrana): differentiators still hold, no change.
- 2026-12-17 differentiators checked against the new 64klang: still true (agent loop).
- 2026-12-18 differentiators re-checked against new shelf peer Helin (Tanel Teemusk); all hold.
- 2026-12-22 differentiators re-checked against new shelf peer `virsyn-tera-pro`: still hold; `peers_checked` updated (agent loop).
- 2026-12-24 differentiators checked against the new Waveboard: still hold (agent loop).
- 2026-12-24 comparative claims checked against the new TimewARP 2600: still hold (agent loop).
- 2026-12-25 comparative claims checked against the new ModulAir: still hold (agent loop).
- 2026-12-26 peers checked against Model 15 and iVCS3: differentiators read, all still hold (agent loop).
- 2026-12-29 peer check against Hyperion: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against Agent Synth, COPRIMIA, Firefly Synth 2: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against modsynth: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against CA2600: comparative claims searched, nothing to change (agent loop).
