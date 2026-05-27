# Asset Generation (fal gpt-image-2/edit)

All images are generated with `scripts/generate-gpt-image.mjs`, which calls fal's
`openai/gpt-image-2/edit`. Needs `FAL_API_KEY` (or `FAL_KEY`) in the project `.env`.

```bash
node --env-file=.env <skill>/scripts/generate-gpt-image.mjs \
  --prompt "<prompt>" \
  --images "<ref1,ref2,...>"   # local paths or URLs; local files auto-upload \
  --size 1152x2048 \           # WxH (edges multiple of 16) OR named preset; default auto \
  --quality medium \           # low | medium | high ; default medium \
  --out "<output.png>"
```

## The cyan-background technique (critical)

Generate every scene on a **solid uniform bright cyan background (`#00FFFF`)**, NOT white. Cyan
does not appear anywhere in the doodle art, so it chroma-keys out cleanly later while preserving
all the *internal* whites (a white shirt, a stamp's interior, a certificate). White backgrounds
fail because they're indistinguishable from those internal whites.

Always state it forcefully in the prompt, because the model defaults to white:

> "The ENTIRE background must be one solid uniform bright CYAN color (hex #00FFFF), absolutely
> NOT white."

## Quality

- **medium** is the default and the right choice for nearly everything. **low** is cheaper but
  has visible artifacts/tells — avoid for anything kept. **high** only for hero finals.

## Resolution / sizes

The endpoint accepts a **named preset** (`auto`, `square_hd`, `portrait_16_9`, …) OR a custom
`{width,height}` object where **both edges are multiples of 16**. The script converts `--size WxH`
into that object automatically. (A raw `"1024x1536"` string with no conversion is rejected with
422 — always go through the script.)

- **Per-beat scenes and single assets: `1152x2048`** (true 9:16, matches the 1080×1920 frame).
- True-9:16 sizes that are multiples of 16: `1152x2048` or `1728x3072` (bigger/crisper).
- You *can* batch multiple beats into one wide/grid image (e.g. a row of four at `2304x1024`),
  but **per-beat full-bleed cyan images extract far more cleanly** — grids leave seam/border
  artifacts and lower per-panel resolution. Prefer one image per beat.

## Prompt structure

Layer the prompt in this order:

1. **Style clause** — "Hand-drawn doodle cartoon. The MONKEY image is a STYLE REFERENCE ONLY:
   copy its crude rough wobbly uneven hand-drawn black outlines and flat childlike coloring; do
   NOT draw any monkey, ape, or animal — humans only."
2. **Background clause** — the cyan instruction above.
3. **Character-consistency clause** (when a recurring character appears) — "The other reference
   shows the young man to stay consistent with: simple emoticon face, NO nose, grey t-shirt,
   blue jeans."
4. **Scene clause** — what's in this image. For multi-element scenes, **demand clear cyan gaps
   between elements so they can be cut apart** ("…separated by wide empty cyan space so they
   never touch").

## References to pass (`--images`)

- A **style ref** from `assets/style-refs/` (always — keeps the crude look).
- A **character ref** when the subject is a recurring character (pass the already-generated
  cast PNG so the face/outfit stay consistent).
- For objects/labels (charts, signs, stamps), the style ref alone is usually enough.

## Charts, cards, stamps, "UI" — generate them as doodle assets too

Data visuals are part of the art, not an exception. A line/bar/donut chart is a **crayon-drawn
wobbly chart** on cyan; a stat badge ("+115%") is a **hand-drawn wobbly badge**; an approval
stamp is a **wobbly rubber-stamp drawing**; a "card" is a **wobbly drawn card** with hand-lettered
text. Generate and extract these exactly like characters and props.

Do NOT reach for clean HTML/CSS/SVG charts, cards, or stamps because they're quick — a crisp
infographic element next to wobbly doodles looks like two different videos and breaks the whole
piece (this was a real failure: a storyboard routed half its beats through "html-css + svg" and
would have rendered as a polished dashboard with doodle stickers). HTML/CSS is reserved for
**layout, the paper background, and plain caption text** — nothing that should look hand-drawn,
and never glassmorphism/gradients/polished UI.

Prompt these like any asset: "a crude hand-drawn wobbly line chart with a green crayon arrow
shooting up, flat fills, thick uneven outline … on solid cyan #00FFFF, no clean lines." If a
chart needs to animate (a line growing, a number ticking), you can still build that motion in the
composition, but the *look* must come from drawn assets, not styled DOM.

## Phase 3: the shared-asset gallery checkpoint

Before generating per-beat scenes, generate the **recurring cast + key props** as their own
cyan images, extract them (see extraction.md), and assemble a small **HTML gallery** (thumbnails
+ names + palette swatches). Present it to the user. This is the cheapest moment to course-correct
the look ("make 'you' more meme", "the billionaire should look smugger") before committing to a
full set of per-beat generations. Wait for confirmation.

## Parallelize generation

These calls are independent and slow (~20–60s each). Run them with `run_in_background` and/or a
small bash loop with `&` + `wait`, so a whole act's images generate at once. Verify each by
viewing it before extracting.
