# madmom: curator notes

For data/listings/madmom.md. Never shown on the site.

## Pending keywords
- music information retrieval / beat tracking → suggest: new (function, not a Feel)

## Missing / to check
- Maintenance: the last PyPI release (0.16.1) dates from 2018 and declares Python 2.7 to 3.7. Repo activity couldn't be checked because github.com (and its API) is blocked from this session with a 403; one search-result metadata record suggests repo activity in Sept 2025 (not verified). Newer Python and NumPy versions may need a source install. Not tested.
- Developer field: the README names the Department of Computational Perception at JKU Linz and OFAI Vienna; JKU's current unit is the Institute of Computational Perception. Check which name to use in developers.yaml.
- `tags: [ai]`: set because the detectors are neural networks. The model licence (CC BY-NC-SA 4.0) is shown in `licence` and `price_note`.
- Platforms: Windows support isn't stated in the README or docs, so it isn't listed.
- Images: no interface or editor screenshot in the docs or README, and no logo found. None added.
- Demos: no YouTube video found that clearly shows madmom (searches return unrelated "Mad Mom" videos and generic beat-tracking talks).
- Mentions: arXiv, ACM and Analytics Vidhya taken from search results, not opened; date for ACM is the conference month (Oct 2016).
- Used by: none found (Sound On Sound, MusicTech, MusicRadar, Equipboard, Attack searched). Research papers that use it weren't counted as `used_by`.
- first_release: earliest PyPI release 0.12 (16 Oct 2015).
- Reddit not searched.

## History
- 2026-12-08 created and published by agent (batch 5, thin shelves), requested by Gad; filed under Audio & analysis libraries: the README calls it "an audio signal processing library written in Python with a strong focus on music information retrieval (MIR) tasks". Facts from the README and CHANGES on raw.githubusercontent.com, madmom.readthedocs.io (index, installation, introduction, usage), PyPI and search results.
- 2026-12-08 differentiators re-checked against new shelf peer `opensmile` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `torchaudio` (batch 11b): still true, peer added to `vs`.
- 2026-12-10 differentiators re-checked against new shelf peer `mido` (batch 16): still hold, `peers_checked` updated (Claude).
- 2026-12-16 differentiators re-checked against the new DawDreamer: no change
- 2026-12-17 differentiators checked against new peer(s) isobar (agent loop). Nothing contradicted.
- 2026-12-17 differentiators checked against the new Supriya (agent loop).
- 2026-12-24 differentiators checked against TinySoundFont; no change
- 2026-12-24 differentiators checked against MidiTok; no change
- 2026-12-27 comparative claims checked against new peers in this category (labsound, slippery-chicken): still hold (agent loop).
- 2026-12-28 peer check against maelzel: differentiators read, nothing to change (agent loop).
- 2026-12-28 peer check against musicaiz: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against Brickworks: comparative claims searched, nothing to change (agent loop).
- 2026-12-28 peer check against subsequence: differentiators read, nothing to change (agent loop).
- 2027-01-01 peer check against DaisySP, JSyn, RustySynth and SoundFlow: comparative claims searched, nothing to change (agent loop).
