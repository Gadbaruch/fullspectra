---
path: utilities/mastering-assistants
title: Mastering assistants
summary: >-
  Mastering assistants listen to a finished mix and suggest or apply the final EQ, compression and
  loudness, so a song is ready for streaming, radio or a record. They give a starting point, not a verdict.
read_min: 7
demos:
  - id: loudness
    caption: >-
      Push the limiter and the loop gets louder; then flip the loudness-matched A/B. This is the last stage of
      every mastering chain, and the trade-off an assistant is trying to balance for you.
  - id: channel-strip
    caption: >-
      Switch gain, EQ and compressor on and off in turn. A mastering assistant builds a chain like this for
      your whole mix and sets each section from its analysis.
key_terms:
  - term: Mastering
    plain: >-
      The final step after mixing: small overall adjustments to tone and level so a song sounds balanced
      and consistent on any system, and is ready to release.
  - term: Limiter
    plain: >-
      A very fast compressor that stops peaks going above a ceiling. It's how masters are made louder.
  - term: Reference track
    plain: A released song you like the sound of, used to compare your track's tone and loudness.
  - term: Target loudness
    plain: >-
      The loudness (in LUFS) a master is aimed at. Streaming services play everything at about the same level
      anyway, so louder isn't automatically better.
  - term: Dynamic range
    plain: The difference between the quiet and loud parts. Too little makes music sound flat and tiring.
  - term: Tonal balance
    plain: How energy is spread between bass, middle and treble, compared with typical music in a genre.
benefits:
  - title: A fast, honest first draft
    text: >-
      In seconds you hear what your mix might sound like mastered, which helps you spot mix problems early.
  - title: Consistent releases
    text: >-
      Matching loudness and tone across an EP or a set of demos makes them feel like one body of work.
  - title: Learning by watching
    text: >-
      Seeing which EQ moves and limiter settings an assistant chooses teaches you what mastering actually does.
  - title: Affordable for demos and quick releases
    text: >-
      When a session with a mastering engineer isn't possible, an assistant can make a track release-ready.
famous:
  - artist: Metallica
    song: Death Magnetic
    year: 2008
    what: >-
      The CD master was pushed so loud that peaks clip and distort, and fans noticed that the version made for
      the game Guitar Hero III had far more dynamic range. A famous example of what over-limiting costs.
    source: https://en.wikipedia.org/wiki/Loudness_war
  - artist: Dua Lipa
    song: Houdini
    year: 2023
    what: >-
      Mastering engineer Chris Gehringer mastered the single in iZotope Ozone 11 with a small bass lift and a
      limiter chosen for its "movement", fixing any limiter distortion by hand in places.
    source: https://www.musicradar.com/news/dua-lipa-houdini-mastering
  - artist: Charli XCX
    song: Brat
    year: 2024
    what: >-
      Mastering engineer Idania Valencia works entirely on the computer ("in the box") and described matching
      the approved reference mixes, aiming only to make them "a little bit better". Listen to how hard and
      bright the album is, and how much of the mix character survives.
    source: https://www.musicradar.com/artists/producers-engineers/idania-valencia-charli-xcx-brat
genres:
  - name: Independent and self-released music
    how: Artists releasing often use assistants to finish singles quickly and consistently.
  - name: Electronic and club music
    how: Producers check how their tracks hold up at loud levels, often mastering demos themselves before sending them to labels.
  - name: Podcasts and content
    how: Automatic mastering brings speech and music to a standard loudness for platforms.
  - name: Professional mastering
    how: Engineers sometimes use assistant features as a starting point, then adjust every setting by ear.
try_this:
  - Export your mix with some headroom (peaks around −6 dBFS) and no limiter on the master.
  - Load it into a mastering assistant (many DAWs include one, and free online options exist) and pick a style or a reference track.
  - Listen to the result, then switch to the unmastered mix with the volume matched, so loudness doesn't fool you.
  - Note the EQ and limiter changes it made. Try reducing the amount by half and compare again.
  - If the assistant fights something (for example cutting a lot of bass), go back to your mix and fix it there.
choosing:
  - Look for loudness-matched before/after comparison; it's the most important control.
  - Choose whether you want a plugin (adjustable, works offline) or an online service (quick, usually per track or by subscription).
  - Reference-track matching helps if you know the sound you're aiming for.
  - Check that you can see and change the individual settings, not only a single "intensity" knob.
  - Make sure it can export the formats and loudness levels your distributor or platform asks for.
further:
  - label: Mastering (audio) — Wikipedia
    url: https://en.wikipedia.org/wiki/Mastering_(audio)
    kind: article
    note: What mastering is, its history from lacquer cutting to digital, and the tools involved.
  - label: LANDR, CloudBounce and the future of mastering — Sound on Sound
    url: https://www.soundonsound.com/techniques/landr-cloudbounce-future-mastering
    kind: article
    note: An early, sceptical look at automated mastering services and what they get right and wrong.
  - label: Loudness war — Wikipedia
    url: https://en.wikipedia.org/wiki/Loudness_war
    kind: article
    note: Why masters got louder, what it cost, and how streaming normalisation changed the picture.
  - label: Matchering — GitHub
    url: https://github.com/sergree/matchering
    kind: tool
    note: An open-source tool that masters a track to match a reference song, with an explanation of its steps.
  - label: Production Advice (Ian Shepherd)
    url: https://productionadvice.co.uk
    kind: article
    note: A mastering engineer's articles on loudness, dynamics and checking masters.
  - label: Loudness normalization — Spotify for Artists
    url: https://support.spotify.com/us/artists/article/loudness-normalization/
    kind: docs
    note: How a major streaming service adjusts volume, and what level to aim for when mastering.
---

## What it is

Mastering is the last creative step before a song is released. The mix is done; mastering makes small, overall changes so the track sounds balanced, sits at a sensible loudness and plays well on earbuds, car speakers and club systems. Traditionally a specialist engineer does it in a carefully tuned room.

A mastering assistant is software that does a first pass for you. It listens to your mix, compares it with a target (a genre profile or a reference song you choose), and then sets up a chain of processors. Think of it like an automatic mode on a camera: often good, sometimes wrong, and best used by someone who knows how to override it.

## How it works

Most assistants follow similar steps:

1. **Analyse.** Measure the mix's tonal balance, loudness, peaks, dynamics and stereo width.
2. **Compare.** Check those measurements against a target: a genre profile, a style you pick, or a reference track.
3. **Process.** Build a chain, usually EQ, then compression, sometimes stereo adjustments, and finally a limiter to reach the chosen loudness.
4. **Let you adjust.** Show the settings so you can change intensity, tone or loudness, and compare before and after.

<figure class="g-fig">
<svg viewBox="0 0 640 240" role="img" aria-label="Diagram: an assistant box at the top analyses your mix and sends suggested settings down to a chain of EQ, compressor and limiter, which turns your mix into a master.">
<rect class="acc-fill" x="150" y="20" width="350" height="62" rx="8"/>
<rect class="acc" fill="none" x="150" y="20" width="350" height="62" rx="8" stroke-width="2"/>
<text class="ink" font-size="14" x="325" y="46" text-anchor="middle">Assistant: analyse, compare with a target,</text>
<text class="ink" font-size="14" x="325" y="68" text-anchor="middle">suggest settings for each stage</text>
<line class="acc" x1="195" y1="82" x2="195" y2="122" stroke-width="1.5" stroke-dasharray="5 4"/>
<path class="acc" d="M195,130 L190,120 L200,120 Z"/>
<line class="acc" x1="325" y1="82" x2="325" y2="122" stroke-width="1.5" stroke-dasharray="5 4"/>
<path class="acc" d="M325,130 L320,120 L330,120 Z"/>
<line class="acc" x1="455" y1="82" x2="455" y2="122" stroke-width="1.5" stroke-dasharray="5 4"/>
<path class="acc" d="M455,130 L450,120 L460,120 Z"/>
<rect class="panel" x="20" y="130" width="100" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="70" y="160" text-anchor="middle">Your mix</text>
<rect class="panel" x="150" y="130" width="90" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="195" y="160" text-anchor="middle">EQ</text>
<rect class="panel" x="270" y="130" width="110" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="325" y="160" text-anchor="middle">Compressor</text>
<rect class="panel" x="410" y="130" width="90" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="455" y="160" text-anchor="middle">Limiter</text>
<rect class="panel" x="530" y="130" width="90" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="575" y="160" text-anchor="middle">Master</text>
<line class="ink" x1="120" y1="155" x2="141" y2="155" stroke-width="2"/>
<path class="ink" d="M150,155 L140,150 L140,160 Z"/>
<line class="ink" x1="240" y1="155" x2="261" y2="155" stroke-width="2"/>
<path class="ink" d="M270,155 L260,150 L260,160 Z"/>
<line class="ink" x1="380" y1="155" x2="401" y2="155" stroke-width="2"/>
<path class="ink" d="M410,155 L400,150 L400,160 Z"/>
<line class="ink" x1="500" y1="155" x2="521" y2="155" stroke-width="2"/>
<path class="ink" d="M530,155 L520,150 L520,160 Z"/>
<text class="dim" font-size="13" x="320" y="216" text-anchor="middle">You stay in charge: listen, adjust, compare at equal loudness</text>
</svg>
<figcaption>The assistant doesn't replace the chain; it sets it up for you, and you can change every stage.</figcaption>
</figure>

## The main kinds

- **Online services**: upload a mix, choose a style and download a master. Quick and simple, with few controls.
- **Plugins with an assistant mode**: a full mastering suite in your DAW that proposes settings you can then edit.
- **Reference matchers**: tools that adjust your track's tone and loudness to resemble a song you choose.
- **Smart single processors**: a limiter or EQ that analyses the audio and sets itself, used as one stage of a chain you build.

## What an assistant can't know

An assistant measures your track, but it doesn't know what you meant. A quiet, intimate song may be quiet on purpose; a harsh, distorted guitar may be the whole point. The software only sees that the numbers differ from its target, and it will try to close the gap. That's why the before/after comparison matters more than any preset name.

It also can't hear your listeners. A track for a club, a film scene and a late-night playlist may each want a different balance. Tell the assistant what you can (a style, a reference, a loudness), then trust your ears on two or three different speakers before you decide.

## A short history

Mastering began as a cutting job: transferring a finished tape to the lacquer disc that vinyl records are pressed from, while keeping bass and loudness within what the groove could hold. With CDs and digital audio, mastering engineers gained new tools, and from the 1990s many records were pushed ever louder in the "loudness war". Automated online mastering arrived in the mid-2010s, using analysis of large numbers of tracks to choose settings, and assistant features soon appeared inside mastering plugins and DAWs. Meanwhile, streaming services began turning loud tracks down, which made extreme loudness much less useful.

## Common mistakes

- **Judging by loudness.** The mastered version is louder, so it seems better. Always compare at matched volume.
- **Mastering a mix with problems.** An assistant can't fix a buried vocal or a booming bass; go back to the mix.
- **Leaving no headroom.** If your mix already hits 0 dBFS with a limiter on it, the assistant has nothing to work with.
- **Picking the wrong reference.** A reference should be in the same style and arrangement density as your song.
- **Trusting presets over ears.** Use the suggestion as a starting point, then listen on several systems before releasing.
