# InspireMusic: curator notes

For data/listings/inspiremusic.md. Never shown on the site.

## Pending keywords
- text-to-music → suggest: new (function, probably not a Feel)

## Missing / to check
- Weights licence: not confirmed. LICENSE.txt in the GitHub repo is Apache-2.0 (code); the README states no licence for the model weights and ends with "The content provided above is for research purposes only." A search-result snippet of the Hugging Face model card (InspireMusic-1.5B-24kHz) showed `license: apache-2.0`, but huggingface.co returns 401 from this session, so it wasn't read. Check the model cards and update `licence`.
- Demo page funaudiollm.github.io/inspiremusic now says it moved to qwenaudio.github.io (not reachable from this session); not linked.
- Demos: two Chinese-language YouTube videos about it no longer pass oEmbed (removed or private); no other videos found.
- Last update: commit history not checked (github.com blocked); README roadmap stops at Feb 2025, and "InspireSong" / "InspireAudio" are listed as future work. A search summary mentioned an InspireSong-1.5B model; not confirmed.
- Platforms: Linux assumed from CUDA/flash-attention requirements and the Docker setup; Windows/macOS not stated.
- Images: logo banner only (code-tool exception); the README's other image is an architecture diagram.
- Developer: "Tongyi Lab, Alibaba Group" comes from press (ComfyUI Wiki) and search summaries; the README itself doesn't name the lab.
- English-only prompts were mentioned for the early release (search summary); not confirmed.

## History
- 2026-12-10 created and published by agent (batch 16B), requested by Gad; filed under Code › AI music models: the README calls it "a toolkit for music, song, and audio generation" with downloadable pretrained models. Replaced Tencent SongGeneration in Phase 1 (its GitHub repo couldn't be read and its licence couldn't be confirmed). Facts from the GitHub README and LICENSE.txt (via raw.githubusercontent.com), search results and YouTube oEmbed.
- 2026-12-15 differentiators re-checked against new peer ACE Music V1 Flash; no change
- 2026-12-19 differentiators re-checked against new tools in this category (`minimax-music-3`): no claim broken (agent loop).
- 2026-12-20 peers re-checked against new listing stable-audio-3: no differentiator needed rewriting.
- 2026-12-30 peer check against MIDI-GPT: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against latentscore: comparative claims searched, nothing to change (agent loop).
