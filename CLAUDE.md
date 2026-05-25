# HyperFrames Composition Project

Compositions target **1080×1920 @ 30fps** (vertical).

## Skills — USE THESE FIRST

**Always invoke the relevant skill before writing or modifying compositions.** Skills encode framework-specific patterns (e.g., `window.__timelines` registration, `data-*` attribute semantics, shader-compatible CSS rules) that are NOT in generic web docs. Skipping them produces broken compositions.

| Skill                      | Command                   | When to use                                                                                       |
| -------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------- |
| **hyperframes**            | `/hyperframes`            | Creating or editing HTML compositions, captions, TTS, audio-reactive animation, marker highlights |
| **hyperframes-cli**        | `/hyperframes-cli`        | CLI commands: init, lint, preview, render, transcribe, tts                                        |
| **hyperframes-registry**   | `/hyperframes-registry`   | Installing blocks and components via `hyperframes add`                                            |
| **website-to-hyperframes** | `/website-to-hyperframes` | Capturing a URL and turning it into a video — full website-to-video pipeline                      |
| **gsap**                   | `/gsap`                   | GSAP animations for HyperFrames — tweens, timelines, easing, performance                          |
| **infinitetalk**           | `/infinitetalk`           | Lip-synced talking-head/avatar video from a still image + audio (RunPod InfiniteTalk)             |

> **Skills not available?** Ask the user to run `npx hyperframes skills` and restart their
> agent session, or install manually: `npx skills add heygen-com/hyperframes`.

## Registry Catalog — REUSE BEFORE BUILDING

**[CATALOG.md](CATALOG.md) lists every block and component available in the registry** (caption styles, transitions, text effects, charts, overlays, VFX, lower thirds, etc.). Before hand-building any of these, check CATALOG.md — if a matching item exists, install it instead of reimplementing:

```bash
npx hyperframes add <name>                  # install one item by name
npx hyperframes add <tag>                    # install all blocks with a tag (e.g. captions)
npx hyperframes catalog --human-friendly     # interactive browse + install
```

Installed items are vendored into `compositions/` (blocks) and `compositions/components/` (components) and committed — no runtime fetch. See the **hyperframes-registry** skill for wiring details. Refresh CATALOG.md with `node scripts/build-catalog-index.mjs` after the registry updates.

**Reading the source:** [`.catalog/`](.catalog/) holds the full source of every registry item (reference only, excluded from the build). Read it to understand *how* an item is built — shader code, GSAP timelines, structure — before installing or customizing. **Do not copy from `.catalog/` to use an item** — still run `hyperframes add <name>`, which handles component snippet merging and dependency wiring a raw copy would miss. Refresh with `node scripts/build-catalog-mirror.mjs`.

## Commands

```bash
npx hyperframes preview           # preview in browser (studio editor)
npx hyperframes render            # render to MP4
npx hyperframes lint              # validate compositions (errors + warnings)
npx hyperframes lint --verbose    # include info-level findings
npx hyperframes lint --json       # machine-readable output for CI
npx hyperframes docs <topic>      # reference docs in terminal

# Project helpers (not part of the framework CLI)
node --strip-types --env-file=.env generate-vo.mts <id>  # ElevenLabs TTS + word timing
node scripts/build-timeline.mjs                          # regenerate timeline-offsets.json
node scripts/build-catalog-index.mjs                     # regenerate CATALOG.md from the registry
node --env-file=.env .agents/skills/infinitetalk/scripts/generate-infinitetalk.mjs --image <url> --audio <url>  # talking-head video (RunPod InfiniteTalk)
```

## Documentation

**For quick reference**, use the local CLI docs command (no network required):

```bash
npx hyperframes docs <topic>
```

Topics: `data-attributes`, `gsap`, `compositions`, `rendering`, `examples`, `troubleshooting`

**For full documentation**, discover pages via the machine-readable index — do NOT guess URLs:

```
https://hyperframes.heygen.com/llms.txt
```

## Project Structure

- `index.html` — main composition (root timeline)
- `compositions/` — sub-compositions referenced via `data-composition-src`
- `compositions/components/` — sub-composition snippets installed via `hyperframes add`
- `assets/` — media root (`voiceover/`, `models/`, `logos/`, etc.)
- `renders/` — MP4 output with `.meta.json` sidecars
- `scripts/build-timeline.mjs` — regenerates `timeline-offsets.json`
- `generate-vo.mts` — ElevenLabs TTS + word-timing generator (voice via `--voice=<id>`, default `JZ3e95uoTACVf6tXaaEi`, model `eleven_multilingual_v2`, 30fps)
- `timeline-offsets.json` — master scene offsets (source of truth for scene starts/durations)
- `hyperframes.json` — registry config; paths: `blocks → compositions`, `components → compositions/components`, `assets → assets`
- `meta.json` — project metadata (id, name)
- `transcript.json` — whisper word-level transcript (if generated)

## Libraries loaded in compositions

Pin to these versions for new work so CDN imports stay consistent across compositions:

- **GSAP 3.14.2** + plugins: `SplitText`, `MotionPathPlugin`, `CustomEase`, `MorphSVGPlugin`, `DrawSVGPlugin`, `ScrambleTextPlugin`, `Flip` — via `cdn.jsdelivr.net/npm/gsap@3.14.2/dist/`
- **Three.js 0.137.0** + `GLTFLoader`, `RGBELoader` — via `cdn.jsdelivr.net/npm/three@0.137.0/`

## Linting — ALWAYS RUN AFTER CHANGES

After creating or editing any `.html` composition, **always** run the linter before considering the task complete:

```bash
npx hyperframes lint
```

Fix all errors before presenting the result. Warnings are informational and usually safe to ignore.

## Voiceover (ElevenLabs)

Generate word-level timing for caption sync and animation beats.

**Setup:** Copy `.env.example` to `.env` and add your `ELEVENLABS_API_KEY`.

**1. Write a script** — `scripts/<id>.json`:
```json
[
  { "id": "scene-01", "text": "Your narration for scene one." },
  { "id": "scene-02", "text": "And scene two." }
]
```

**2. Generate audio + timing:**
```bash
node --strip-types --env-file=.env generate-vo.mts <id>
```

Outputs to `assets/voiceover/<id>/`:
- `scene-01.mp3` — audio file
- `scene-01.timing.json` — word-level timestamps (start/end in seconds + frames at 30fps)
- `timing.json` — all scenes combined

**3. Reference in compositions:**
```html
<audio id="vo" class="clip"
  data-start="0" data-duration="auto" data-track-index="2"
  src="assets/voiceover/<id>/scene-01.mp3" data-volume="1"></audio>
```

Use `timing.json` word timestamps to align GSAP animation delays to exact spoken frames.

---

## Key Rules

1. Every timed element needs `data-start`, `data-duration`, and `data-track-index`
2. Elements with timing **MUST** have `class="clip"` — the framework uses this for visibility control
3. Timelines must be paused and registered on `window.__timelines`:
   ```js
   window.__timelines = window.__timelines || {};
   window.__timelines["composition-id"] = gsap.timeline({ paused: true });
   ```
4. Videos use `muted` with a separate `<audio>` element for the audio track
5. Sub-compositions use `data-composition-src="compositions/file.html"` to reference other HTML files
6. Only deterministic logic — no `Date.now()`, no `Math.random()`, no network fetches
