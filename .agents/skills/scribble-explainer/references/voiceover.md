# Voiceover (ElevenLabs) + word-synced timing

The VO is the clock for the whole video. Animation entrances are pinned to **word-level
timestamps**, so generate VO before finalizing beat timings.

## Generate

This project uses `generate-vo.mts` (ElevenLabs TTS + word timing). Run it from the project dir
so paths resolve there:

```bash
# scripts/<id>.json  ==  [ { "id": "full", "text": "the narration..." } ]
node --strip-types --env-file=<env> <project>/../../generate-vo.mts <id>
# outputs to assets/voiceover/<id>/ : full.mp3 + full.timing.json (word start/end in s + frames)
```

Default voice and 30fps timing are baked into that script. (If a fresh project lacks
`generate-vo.mts`, the equivalent is any ElevenLabs TTS call + a forced-alignment/word-timestamp
step; the key requirement is **word-level timestamps**.)

## One continuous take per act/section

Generate the narration for an act (or the whole back half) as **one continuous take**, not many
tiny clips — it sounds natural and avoids inter-clip silence. Put the full text in a single
script entry.

## Trim the long pauses

ElevenLabs leaves noticeable gaps at sentence boundaries. Tighten them: read `full.timing.json`,
find gaps where `next.start - prev.end` is large (>~0.15s), and splice the silence down with
ffmpeg, keeping the spoken ranges:

```bash
ffmpeg -i full.mp3 -af "aselect='between(t,0,<gapStart>)+between(t,<gapEnd>,<next>)+...',\
asetpts=N/SR/TB" -y full-tight.mp3
```

Cap each sentence gap at ~0.10s. Then recompute downstream word/beat times by subtracting the
cumulative removed durations (the spoken words shift earlier by the silence you cut before them).
Snappier delivery = better retention.

## Drive beat & animation timing from the words

For each beat, the trigger words from the storyboard map to concrete timestamps in
`timing.json`. Use them directly:
- a beat's clip starts at (≈) the first word of its sentence,
- each asset inside the beat pops at its trigger word's `start`,
- add the act's base offset if the VO clip starts partway through the composition
  (`pop_time = word.start + vo_clip_data_start`).

Place the VO as `<audio>` clips on a dedicated track (see composition.md). If you trimmed,
reference `full-tight.mp3` and set its `data-duration` to the trimmed length.
