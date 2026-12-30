---
title: "Open AI music models you can run yourself"
status: approved
group: tech
premise: "Song generators, sound generators, a MIDI writer, live models and stem splitters that run on your own machine. Read the licences."
how_picked: "Every model here has code and weights you can download and run locally. We note each one's licence, because several restrict commercial use."
updated: 2026-12-30
sections:
  - heading: Whole songs
    picks:
      - tool: ace-step
        why: "Style description plus lyrics in, a full song with vocals out, in seconds on modest GPUs or Apple Silicon. Code and weights are MIT."
      - tool: ace-music-v1-flash
        why: "Plays the song while it writes it, in a desktop app with an editable score. Code is Apache-2.0; the weights allow commercial use up to $500,000 in yearly revenue."
      - tool: yue
        why: "Writes an editable melody-and-chord plan, then renders the song. Weights are CC BY-NC with an extra permission: individuals may sell the results, companies need a licence."
      - tool: diffrhythm
        why: "A full song from a lyrics file and a style in words or a reference clip, in one pass. Main weights Apache-2.0, but its VAE carries Stability AI's Community licence."
      - tool: minimax-music-3
        why: "Songs with vocals up to five minutes from tagged lyrics and a style, vocals and arrangement caption; needs a large NVIDIA GPU. Its own licence allows commercial use below $20M revenue, with credit."
  - heading: Clips and sounds
    picks:
      - tool: musicgen
        why: "Meta's text-to-music model makes short instrumental clips and can follow a melody you give it. The weights are non-commercial only: for experiments, not releases."
      - tool: stable-audio-open
        why: "Sounds rather than songs: drum loops, foley and textures up to 47 seconds, trained on Creative Commons audio. Stability AI's Community licence; commercial use free below a revenue cap."
      - tool: stable-audio-3
        why: "Stability's 2026 models: instrumental tracks up to about six minutes or short sounds, plus inpainting. Small and Medium weights download; free under the Stability AI Community License below $1M revenue."
  - heading: Write the notes
    picks:
      - tool: midi-gpt
        why: "Writes MIDI rather than audio: refills the bars you choose or adds tracks to your arrangement, from Python. Code is MIT; the weights are for non-commercial research and education."
  - heading: Play it live
    picks:
      - tool: magenta-realtime
        why: "Streams instrumental music continuously while you steer it with text and audio prompts. Ships Mac apps and an AUv3. Weights CC BY 4.0 plus Google's additional terms."
      - tool: rave
        why: "Train it on your own recordings and it turns any incoming sound into that timbre, live, in Max, Pure Data or a DAW. Code and models are non-commercial (CC BY-NC 4.0)."
  - heading: Take audio apart
    picks:
      - tool: demucs
        why: "Splits a finished mix into four or six stems and powers several free stem-splitting apps. Code is MIT; no separate licence is stated for the weights."
      - tool: spleeter
        why: "Deezer's 2019 splitter: two, four or five stems, lightweight and still behind various apps. Code is MIT; the weights state no licence."
      - tool: basic-pitch
        why: "Spotify's audio-to-MIDI model writes out notes, chords and pitch bends from a recording. Try it in the browser. Code and weights are Apache-2.0."
---
