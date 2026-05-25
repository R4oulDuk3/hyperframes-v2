---
name: infinitetalk
description: Generate lip-synced "talking" videos from a still image plus an audio track using RunPod's InfiniteTalk public endpoint. Use whenever the user wants a talking-head/avatar video, to make a portrait or character "speak", to lip-sync a face to narration or a voiceover, to animate a still image to audio, or to produce a talking presenter/spokesperson clip for a HyperFrames composition. Triggers on phrases like "make this photo talk", "lip-sync this", "talking avatar", "animate this portrait to my voiceover", "InfiniteTalk", or "turn this image + audio into a talking video".
---

# InfiniteTalk (RunPod) — image + audio → talking video

InfiniteTalk takes **one portrait image** and **one audio track** and generates a video where the subject talks in sync with the audio (lips, head, expression). It runs on RunPod's hosted **public endpoint** — no GPU setup, fixed per-render pricing.

Use this to produce a talking presenter/avatar clip, then drop the resulting MP4 into a HyperFrames composition as a `<video>` clip.

## The verified API (do not trust the docs blindly)

The endpoint is `https://api.runpod.ai/v2/infinitetalk`. The official RunPod docs are **wrong** on two fields — the values below were confirmed by a live test call:

| What | Verified value | Docs claimed (wrong) |
| --- | --- | --- |
| Resolution field | `resolution` | ~~`size`~~ |
| Output URL field | `output.result` | ~~`output.video_url`~~ |

**Input** (`input` object):
| Field | Required | Value |
| --- | --- | --- |
| `image` | yes | **Public HTTP(S) URL** of the portrait. The endpoint fetches it itself — local paths do not work. |
| `audio` | yes | **Public HTTP(S) URL** of the speech (WAV/MP3). |
| `prompt` | no | Short description, e.g. `"a person talking naturally"`. |
| `resolution` | no | `"480p"` (default) or `"720p"`. |
| `enable_safety_checker` | no | `true` (default). |

**Response** (`/status/{id}` when done):
```json
{ "status": "COMPLETED",
  "output": { "result": "https://image.runpod.ai/infinitetalk/<id>/result.mp4", "cost": 0.25 } }
```
The `result` URL **expires in ~7 days** — always download it, don't link to it from a composition.

## Cost and reliability — tell the user before rendering

- **Fixed price per render: $0.25 (480p), $0.50 (720p).** Billed once a worker picks up the job — **a FAILED render can still cost money.**
- Renders are **slow**: ~2-3 minutes even for short clips.
- **Clips beyond ~30-40 seconds often FAIL.** Keep audio short. For longer content, split the audio into <30s segments, render each, and concatenate the resulting MP4s.
- `/runsync` does **not** return the video inline for real renders — it exceeds its sync window and hands back a job id you must poll. The script below uses `/run` + polling, which is the reliable path.

Because each call costs real money, confirm resolution and audio length with the user before kicking off a render, especially batches.

## Generating a video — use the bundled script

```bash
node --env-file=.env .agents/skills/infinitetalk/scripts/generate-infinitetalk.mjs \
  --image  https://example.com/portrait.jpg \
  --audio  https://example.com/speech.wav \
  --prompt "a cartoon computer talking" \
  --resolution 480p \
  --out    assets/infinitetalk/intro.mp4
```

It submits the job, polls `/status` until `COMPLETED`/`FAILED`, prints the billed cost, and downloads the MP4 to `--out` (default `assets/infinitetalk/<jobid>.mp4`). `RUNPOD_API_KEY` is read from `.env` via `--env-file`. Required: `--image`, `--audio`. Flags: `--resolution 480p|720p`, `--prompt`, `--out`, `--no-safety`.

## Getting public URLs for local files

The public endpoint can only fetch **public URLs** — it cannot read local files, and there's no usable upload step for it:

- RunPod's S3-compatible API uploads to a **network volume**, but that needs separate S3 credentials (not `RUNPOD_API_KEY`) and produces volume paths, not public URLs the public endpoint can fetch — so it does **not** solve this.
- Practical options: host the image/audio on any public host (S3 + public/presigned URL, Cloudflare R2, a CDN, GitHub raw, etc.) and pass those URLs. For project audio, you can upload an ElevenLabs voiceover MP3 from `assets/voiceover/` to such a host first.

If the user has only local files and no host, surface this and ask where they'd like to host them before rendering.

## Using the result in a HyperFrames composition

The output is a standard MP4. Treat it like any video clip — muted `<video>` with timing attributes, and a separate `<audio>` for the track if you need composition-level audio control (see the **hyperframes** skill for video/audio clip patterns):

```html
<video class="clip" muted
  data-start="0" data-duration="auto" data-track-index="1"
  src="assets/infinitetalk/intro.mp4"></video>
```

## Raw request (reference)

```bash
curl -X POST https://api.runpod.ai/v2/infinitetalk/run \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $RUNPOD_API_KEY" \
  -d '{"input":{"prompt":"a cartoon computer talking","image":"https://image.runpod.ai/assets/meigen-ai/poddy.jpg","audio":"https://image.runpod.ai/assets/meigen-ai/audio.wav","resolution":"480p","enable_safety_checker":true}}'
# -> {"id":"...","status":"IN_QUEUE"}  then poll GET /v2/infinitetalk/status/<id>
```
