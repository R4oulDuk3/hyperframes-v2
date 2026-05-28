# Composition (HyperFrames)

Assemble the extracted layers into a vertical HyperFrames composition. First invoke the
**`hyperframes` skill** for the framework's authoritative rules; this file covers what's specific
to scribble-explainers and the gotchas that bit us.

## Project structure (self-contained)

Mirror this so a project is portable and lints cleanly:

```
videos/<name>/
  index.html            # the composition (root)
  hyperframes.json      # { paths: { blocks:"compositions", components:"compositions/components", assets:"assets" } }
  meta.json             # { id, name }
  DESIGN.md             # visual identity (see style-guide.md)
  STORYBOARD.md
  assets/layers/        # extracted transparent PNGs (descriptive names)
  assets/voiceover/     # mp3 + timing.json
  assets/sfx/           # short sfx
  scripts/              # vo script json
  renders/  _source/    # raw generation material under _source/
```

## Root composition + the white-tail gotcha

Standalone root (no `<template>`):

```html
<div id="vid" data-composition-id="vid" data-start="0" data-duration="<TOTAL>"
     data-width="1080" data-height="1920"> ... </div>
```

**Always set the root `data-duration` to cover the FULL timeline.** If you omit it, the playable
duration gets inferred from the last GSAP tween, and any content after that (a final beat's tail)
renders on a **white background instead of the paper bg**. This bit us — the symptom is the last
beat going white. Set `data-duration` to the last clip's end + a little.

Give the root a paper background in CSS: `#vid { background:#f7f4ec; position:relative;
overflow:hidden; width:1080px; height:1920px; }`.

## Beats are timed clip divs

Each beat is a `<div class="clip scene" data-start data-duration data-track-index="1">` holding
its layer `<img class="layer">`s. `class="clip"` is required — the framework uses it for
visibility. Beats share **track-index 1** (sequential, hard cuts — which is on-brand for this
style). VO on track 2, SFX on track 3+.

### Float-boundary overlaps

If beat A ends exactly where beat B starts (e.g. both at 33.76), floating-point math
(`30.76 + 3.0 = 33.7600001`) triggers an `overlapping_clips_same_track` lint error. Fix: shave
**0.02s** off the earlier clip's `data-duration` so they don't exactly kiss.

## Positioning extracted assets

Layout JSON positions are in the **source frame** (e.g. 1152×2048). Scale to the 1080×1920 comp:

```
frame_left  = bbox.x * (1080 / source_width)     # 1152 → ×0.9375 ; 1728 → ×0.625
frame_top   = bbox.y * (1080 / source_width)
frame_width = bbox.w * (1080 / source_width)
```

Place each layer absolutely: `#id { position:absolute; left:Npx; top:Npx; width:Npx; }`
(`transform-origin:center center; will-change:transform,opacity;`). Reproducing the source bbox
position recreates the scene the model composed. **Check for overlaps** with snapshots — e.g. a
tall stack landing on a character's face. Nudge so faces/labels stay readable.

## The single GSAP timeline

One paused timeline, registered once:

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<script>
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  /* ... all tweens/sets ... */
  window.__timelines["vid"] = tl;
</script>
```

Elements from later beats exist in the DOM at load but their clip is hidden until its window, so
drive them with `tl.set(sel, vars, time)` / `tl.from(...)` at absolute times — never `gsap.set()`
at load.

## Animate 2–3+ things per beat, on the words (the heart of it)

This is the quality bar the user cares about most. For each beat:

1. **Hide all its layers** at the beat start: `tl.set(["#a","#b","#c"], {opacity:0}, <beatStart>)`.
2. **Reveal each on its trigger word** (from timing.json + VO offset), staggered — never all at
   once. Two or three distinct entrances per beat minimum.
3. **Vary the entrance** across elements and beats — don't repeat one move. Mix:
   - instant pop: `tl.set(sel,{opacity:1}, t)` — the "cheap" snap; great default.
   - scale punch: `tl.fromTo(sel,{opacity:0,scale:0.6},{opacity:1,scale:1,duration:0.18,ease:"back.out(2)"}, t)`
   - slide: `tl.from(sel,{x:-80,opacity:0,duration:0.25,ease:"power3.out"}, t)`
   - drop/slam: `tl.from(sel,{y:-300,opacity:0,duration:0.3,ease:"bounce.out"}, t)`

Keep entrances snappy (≤~0.3s) — the look is scrappy and energetic, not smooth/corporate. The
goal is that on every spoken keyword, something new lands. A beat where only one thing moves, or
that sits half-empty, is the failure the user flagged — push for density and color.

### Impact shakes

On hard slams (a stamp, a big reveal), shake the beat's scene div for weight:

```js
const shake = [{x:-11,y:7,duration:0.05,ease:"none"},{x:9,y:-5,duration:0.05},
               {x:-5,y:3,duration:0.05},{x:3,y:-2,duration:0.05},{x:0,y:0,duration:0.05}];
tl.to("#beatN", { keyframes: shake }, <impactTime>);
```

## SFX — sparse

Max ~1 SFX per 2–3s; a tasteful few beats the spam. A cash "ka-ching" on money reveals works
well. Source short clips (Myinstants: `curl -sL -A "Mozilla/5.0 ... Chrome/124" -e
"https://www.myinstants.com/" https://www.myinstants.com/media/sounds/<name>.mp3 -o out.mp3`, or
ElevenLabs SFX). Trim long ones (`ffmpeg -t 1.0 -af afade=out`). Each SFX = an `<audio class=clip
data-start data-duration data-track-index>` on its own track to avoid same-track overlap.

## Verify (don't render unless asked)

- `npx hyperframes lint <project>` after every edit — fix errors (warnings like
  `timeline_track_too_dense` / `duplicate_media_discovery_risk` from reusing a PNG across beats
  are harmless).
- `npx hyperframes snapshot <project> --at <t1,t2,...>` to eyeball beats (it builds a contact
  sheet). Snapshot mid-beat AND at word-pop moments to confirm sync and catch overlaps/white-tail.
- Preview server: `npx hyperframes preview <project>`. Browser autoplay blocks VO until a click;
  to hear it without interaction, launch Chrome with `--autoplay-policy=no-user-gesture-required`
  and a throwaway `--user-data-dir`.
- The CLI writes renders to the **cwd's** `renders/` — `cd` into the project before rendering so
  output lands in `videos/<name>/renders/`.
