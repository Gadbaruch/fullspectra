# STIMMVERK: curator notes

For data/listings/stimmverk.md. Never shown on the site.

## Pending keywords
- robotic / robot voice → suggest: cold (used)
- speech, talking, vocal synth → suggest: new keyword `vocal` or `speech` if more speech/singing synths arrive

## Missing / to check
- ROM data (checked 19 Dec 2026, hard-rule review): the SC-01 and SSI-263A ROM dumps (512-byte phoneme tables) are not in the download. The Windows installer fetches them "from third-party sources" with both boxes ticked by default; they can be unticked for an offline install, and VOICE, VT06 and VT06HF need no ROM. The developer's macOS CI workflow fetches the SSI-263A table from a public GitHub hardware project (hasseily/appletini-one, an Apple II card HDL file) with a pinned checksum; the SC-01 source was not inspected (the installer was not downloaded or run). Listed because the core instrument works without them and we link only the developer's page and GitHub; the ROM issue is stated in platforms_note. If a rights holder objects, consider removal per Step 8.
- Licence: the README says GPL-3.0-only with source in the release's source archive; the GitHub repo itself has no LICENSE file (GitHub shows none). The repo is a download/presentation repo; the plug-in source is in Stimmverk-v1.0-*-Source.zip.
- Risk label "use at your own risk": a new solo developer's Windows installer that also downloads third-party files by default.
- Mac: the repo has a macOS build workflow (Universal 2, AU + VST3), but only a Windows installer is released; BPB also notes no Mac version yet.
- Images: both screenshots show v0.12.19 (pre-1.0) in the corner; the official site and manual still use them for 1.0. Swap if newer ones appear.
- Shelf: filed under Experimental (speech synthesis as a "stranger method"); not Real instruments › Voices, because the developer says the machine is not trying to sound human (v12 realism rule). Synths › Physical modelling (vocal-tract model) is the alternative.
- Community: no Discord or forum found; developer's Telegram (Tribute) and Boosty links are donation pages, not communities. Reddit not searchable with our tool.
- Developer is based in Saratov (per the plug-in's about panel); no developers.yaml entry yet.
- Used by: none found (SOS, MusicTech, CDM, Synth Anatomy, Gearnews, Equipboard searched 19 Dec 2026; released 8 Dec 2026).

## History
- 2026-12-19 created and published by the agent loop (listings task), from the scout's queue
- 2026-12-19 filed under instruments/experimental from the developer page: "STIMMVERK builds on the analogue vocal tracts and speech chips of the 20th century" (VST3 instrument), and the README: "The machine is not trying to sound human."
- 2026-12-19 differentiators compared with every live listing in Instruments › Experimental
- 2026-12-22 comparative claims checked against the new Pedal Synth: still hold (agent loop).
- 2026-12-22 comparative claims checked against the new QSynthi: still hold (agent loop).
- 2026-12-24 comparative claims checked against the new Pendulate: still hold (agent loop).
- 2026-12-24 differentiators checked against Fragmenta; no change
- 2026-12-25 comparative claims checked against the new ThermoSpatial and Thermo3: still hold (agent loop).
- 2026-12-25 differentiators read against the new SSNN: still hold (agent loop).
- 2026-12-27 comparative claims checked against the new Oceanic: still hold (agent loop).
- 2026-12-27 peer check against gary4juce: comparative claims searched by keyword
- 2026-12-27 peer check against Binary Synth: comparative claims searched, nothing to change (agent loop).
- 2026-12-27 peer check against Amorph: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 peer check against liftFX: comparative claims searched, nothing to change (agent loop).
- 2026-12-29 peer check against RAIN: comparative claims searched, nothing to change (agent loop).
- 2026-12-31 peer check against Dawesome Abyss II, Dawesome KULT: comparative claims searched, nothing to change (agent loop).
