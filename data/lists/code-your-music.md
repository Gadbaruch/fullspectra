---
title: "Code your music: live coding and audio languages"
status: approved
group: tech
premise: "Write a few lines, hear them, change them while they play. All free and open source."
how_picked: "Languages and environments where code is the instrument, from browser tabs you can try now to the sound engines underneath them. Every pick is free and open source."
updated: 2026-12-18
sections:
  - heading: Start in a browser tab
    picks:
      - tool: strudel
        why: "TidalCycles' pattern language rewritten in JavaScript: open the page, type a pattern and it plays, with built-in samples and synths."
      - tool: mercury
        why: "A small, readable language designed with beginners and audiences in mind: a line like new sample kick starts a part. Try it in the browser Playground."
      - tool: gibber
        why: "Live codes music and 3D visuals together in JavaScript, with code annotations that animate as the patterns play."
      - tool: walzer
        why: "Write a song in a few lines of JavaScript and hear each edit at the next bar; drag clips on the timeline and the code changes with them."
      - tool: webassembly-music
        why: "Write the song in JavaScript and its instruments in AssemblyScript or Faust, all in one web page, and change them while it plays."
  - heading: Patterns, live
    picks:
      - tool: tidalcycles
        why: "The Haskell pattern language much of the algorave scene grew up on: speed up, reverse, layer and randomise patterns while they play."
      - tool: sonic-pi
        why: "Write short Ruby-style programs and change them while they play. Ships a full tutorial, runs in the browser and also as a plugin inside a DAW."
      - tool: sardine
        why: "Turns the Python interpreter into a live-coding instrument that sends patterns to MIDI gear, OSC software or SuperCollider."
  - heading: Languages for sound
    picks:
      - tool: supercollider
        why: "A real-time audio server plus its own language, under TidalCycles and Sonic Pi. Much of the sound design on Björk's Vespertine was done in it (Sound On Sound)."
      - tool: csound
        why: "One of the oldest sound languages still in use, with 1,500+ building blocks. BT composed a whole piece on This Binary Universe in it (MusicRadar)."
      - tool: chuck
        why: "Time is part of the code: you say exactly when things happen and run many processes side by side. Grew out of laptop orchestras at Princeton and Stanford."
  - heading: Down to the signal
    picks:
      - tool: extempore
        why: "Live-code the synths and effects themselves, not just the notes: xtlang compiles to native code for real-time DSP."
      - tool: glicol
        why: "Chain nodes like synth modules, oscillator into filter into delay, and rewire them while the sound runs. Runs in the browser."
      - tool: bytebeat-composer
        why: "A whole piece is one formula that computes every sample from a time counter. Edit it in the browser and hear it change, or study a library of community songs."
---
