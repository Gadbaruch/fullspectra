# Shelf guides ("Learn" pages) — format

Every shelf and sub-shelf has a beginner's guide at `/<category>/<shelf>[/<sub>]/learn/`.
The shelf page itself only gets a one-line link under its intro, so the tools keep their place.

Files: `data/guides/<category>--<shelf>[--<sub>].md` (e.g. `effects--reverb.md`,
`instruments--synths--wavetable.md`). Markdown body + YAML frontmatter, validated at build.

Visitor-facing text says **category** and **subcategory**, never "shelf" (except EQ shelves).

## Who it's for

A total beginner: someone who has just opened a DAW, or has never heard the word "sidechain".
Plain words, short sentences, no jargon without a one-line explanation the first time it appears.
Warm and direct, never cute. British/neutral English is fine; match the site's voice (calm, factual).
No praise of products, no "best", no hype. Feels-style rule: describe what things *sound* like,
not how good they are.

## Frontmatter

```yaml
path: effects/reverb                 # must match a taxonomy path exactly
title: Reverb                        # the guide's H1 (the shelf name, or a short variant)
summary: >-                          # 1–2 sentences, ≤ 220 chars. Shown on the shelf link and as meta description.
  Reverb is the sound of a space: the thousands of reflections that make a voice sound like it's in a room, a hall or a cave.
read_min: 7                          # honest estimate for the body + sections
demos:                               # 1–2 interactive sound demos (ids below). Order = order on page.
  - id: reverb
    caption: >-                      # what to do and what to listen for, 1–2 sentences
      Press play, then slide Mix up. Notice how the drums move "back" as the room gets bigger.
    params: { source: drums }        # optional, only the params listed for that demo
key_terms:                           # 4–7 words a beginner will meet on this shelf's tools
  - term: Decay (RT60)
    plain: How long the tail lasts before it fades out. Short = small room, long = cathedral.
benefits:                            # 3–5 "why people use it": what it does for a track
  - title: Puts sounds in a place
    text: A dry vocal sounds like it's in your ear; a little reverb puts it on a stage.
famous:                              # 4–8 well-documented uses in released music (see Accuracy)
  - artist: Phil Collins
    song: In the Air Tonight
    year: 1981
    what: >-                         # what to listen for, and when (e.g. "the drum fill at 3:40")
      The huge, abruptly cut-off drums: gated reverb, from the room mics on Hugh Padgham's SSL desk.
    source: https://en.wikipedia.org/wiki/In_the_Air_Tonight   # page that documents the claim
genres:                              # 3–6 genres/scenes where this is central, and how it's used there
  - name: Shoegaze
    how: Guitars drowned in long reverb until chords blur into a wall.
try_this:                            # 3–6 numbered steps: a first exercise in any DAW with free tools
  - Put a free reverb on an aux/return track…
choosing:                            # 3–5 things to look for when picking a tool from THIS shelf
  - Start with presets named after real spaces (room, plate, hall)…
further:                             # 4–8 links to learn more (see Links)
  - label: Reverb — Wikipedia
    url: https://en.wikipedia.org/wiki/Reverberation
    kind: article                    # article | video | course | docs | tool | book
    note: The physics, with a short history of echo chambers and plates.   # our own one-line summary
```

## Body (Markdown)

500–1000 words. Use `##` headings (H2 only, 3–6 of them). Suggested shape (adapt to the subject):

1. **What it is** — the idea in one paragraph, with an everyday comparison.
2. **How it works** — the mechanism in beginner terms.
3. **The main kinds / approaches** — short bullets or a small table.
4. **A short history** — where it came from (hardware, people, studios), 1 paragraph.
5. **Common mistakes** — what beginners overdo or miss.

### Visual aids: one or two inline SVG figures (required: at least one)

Place them in the body where they help. Wrap each like this:

```html
<figure class="g-fig">
<svg viewBox="0 0 640 240" role="img" aria-label="Diagram: …a full sentence describing it…">
  …
</svg>
<figcaption>One sentence explaining what the picture shows.</figcaption>
</figure>
```

Rules for the SVG (it must look right in dark and light theme):
- `viewBox` width 640; height 180–320. No `width`/`height` attributes, no `<style>`, no scripts, no external images, no `<foreignObject>`.
- Colours only through these classes: `class="ink"` (main lines/text), `class="dim"` (secondary, grid, labels), `class="acc"` (the one highlight, in the category colour), `class="acc-fill"` (soft accent fill), `class="panel"` (box fill). Add `fill="none"` on lines/paths that shouldn't be filled. Strokes: `stroke-width="1.5"` or `2`.
- Text: `<text class="ink" font-size="14">` (minimum 12), `text-anchor` as needed. Keep labels short; nothing smaller than 12.
- Keep everything inside the viewBox with ≥ 10 px margin. Keep it simple and clear: signal-flow boxes and arrows, a waveform, an envelope, a frequency curve, a timeline, a before/after pair.
- Blank lines inside the `<figure>` break Markdown: keep the SVG with no empty lines.

Other allowed body HTML: `<figure class="g-fig">`, `<table>` (Markdown tables are fine), `<kbd>`.
No images from other sites, no iframes, no embedded audio files.

## Interactive sound demos (ids)

All are synthesised live in the visitor's browser (Web Audio), so no audio files. Pick 1–2 that teach
the subject best. `params` are optional.

| id | What it does | params |
|---|---|---|
| `synth` | Subtractive synth with keyboard: waveform, filter cutoff/resonance, attack/release | `wave: saw\|square\|triangle\|sine` |
| `wavetable` | Morphs through a wavetable; draws the current wave | — |
| `analog` | Detuned saws through a resonant low-pass playing a bassline: cutoff, resonance, detune | — |
| `fm` | Two-operator FM: ratio and index, with bell/e-piano/bass presets | — |
| `additive` | Draggable harmonic bars building a tone | — |
| `pluck` | Karplus-Strong plucked string (physical model): damping, brightness | — |
| `modular` | A tiny patch: switch cables on (LFO→pitch, LFO→filter, envelope→filter, noise→filter) | — |
| `velocity` | One hit played soft→hard, with and without velocity layers and round-robin | — |
| `vowel` | Formant voice singing a–e–i–o–u | — |
| `sampler` | A phrase chopped into pads; pitch/speed knob, reverse | — |
| `granular` | Grain cloud from a phrase: grain size, density, position, spray, freeze | — |
| `drum-machine` | 16-step grid (kick, snare, hat, clap), tempo and swing | `preset: house\|hiphop\|breakbeat\|techno` |
| `kick-synth` | Synthesised kick/tom: pitch drop, decay, click, tone | — |
| `layers` | A sound built from layers (sampled-style attack + synth body + noise air), toggle each | — |
| `chaos` | Unpredictable generative noise/feedback instrument with a "chaos" knob | — |
| `reverb` | Reverb on a loop: size/decay, pre-delay, mix | `source: drums\|keys\|voice` |
| `delay` | Delay on a loop: time (incl. dotted 1/8), feedback, mix, tape-style filtering | `source: drums\|keys\|voice` |
| `distortion` | Waveshaper with live oscilloscope: drive, type (soft, hard, fold), tone | `source: bass\|keys\|drums` |
| `amp` | Guitar-like pluck through amp stages: gain, bass/mid/treble, cabinet on/off | — |
| `compressor` | Compressor on uneven drums/bass: threshold, ratio, attack, release, makeup, gain-reduction meter | — |
| `eq` | Filter/EQ with live frequency-response curve: type, frequency, Q/gain | `source: drums\|keys\|noise` |
| `modulation` | Chorus / flanger / phaser / tremolo / vibrato on chords: rate, depth | — |
| `stereo` | Pan and stereo width (mid/side) on a loop; headphones advised | — |
| `autotune` | A sliding melody pulled to the nearest note: retune speed from natural to robotic | — |
| `freeze` | Spectral/granular freeze and smear of a phrase | — |
| `fx-chain` | A chain of effects you can switch on, off and reorder | — |
| `lofi` | Bit depth, sample rate, wow/flutter, noise | — |
| `channel-strip` | Gain → EQ → compressor on one channel, each section switchable | — |
| `analyzer` | Live spectrum and level meter; switch between kick, bass, voice, hats, full mix | — |
| `send` | Aux send: several parts sharing one reverb, per-part send levels | — |
| `stems` | A short song as four stems: solo/mute each | — |
| `loudness` | Limiter making a loop louder, with loudness-matched A/B to hear the cost | — |
| `editor` | Waveform you can select, cut, fade, normalise and reverse | — |
| `arp` | Pick a chord, choose an arpeggio pattern and rate | — |
| `chords` | Chord helper: pick a key, play I–V–vi–IV style progressions | — |
| `tracker` | Scrolling tracker pattern (notes as text in columns) playing chiptune | — |
| `tiny-daw` | Four tracks on a timeline: play, mute, solo, volume | — |
| `looper` | Loop builder: add layers bar by bar, undo, clear | — |
| `tone-grid` | 16×8 pentatonic matrix: click cells to draw a loop | — |
| `generative` | Loops of different lengths drifting in and out of phase (Eno-style) | — |
| `live-code` | Type a tiny pattern (`bd sd [hh hh] sd`) and hear it change as it plays | — |
| `web-audio-code` | Shows a short real Web Audio code snippet and runs it | — |
| `ai-pipeline` | No sound: a step-through diagram of prompt → model → audio (for AI models only) | — |

Every guide page also shows, automatically, up to 3 demo videos from tools on that shelf and the
shelf's beginner-level tools, so don't list products in the frontmatter.

## Accuracy (hard rule)

- `famous` entries must be well-documented facts, each with a `source` URL that actually documents
  it (Wikipedia article for the song/artist/technique, Sound on Sound, MusicRadar, Mix, the artist's or
  manufacturer's own pages, a reputable interview). If unsure, verify with a search; if you still can't
  confirm it, leave it out. Fewer, solid examples beat many shaky ones.
- Name songs where the technique is clearly audible, and say where to listen.
- History: dates, names and devices must be right. If unsure of a year, leave the year out.
- Software products may be mentioned in the body only as history (e.g. "Ableton Live (2001) made
  clip launching common"); never rank or praise them.

## Links (`further`)

- 4–8 links, mixed kinds: a reference article (Wikipedia), a deep article (Sound on Sound, MusicRadar,
  Attack Magazine, iZotope/Ableton/Native Instruments learning pages, Learning Synths by Ableton,
  Splice blog), a video (well-known channels), docs or a free course where relevant.
- Only URLs you're confident exist (prefer stable, canonical pages; check with a fetch when unsure).
- `note` is our own one-line summary, never copied text.
