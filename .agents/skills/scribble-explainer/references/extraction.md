# Extraction — cyan chroma-key → transparent assets

Turn each cyan scene image into individual transparent PNG layers, each with a recorded position.
Tool: `scripts/extract_elements.py` (needs `pip install pillow numpy scipy`).

```bash
python <skill>/scripts/extract_elements.py <input.png> <out_dir> \
  --min-area-frac=0.003 --dilate=10 [--main-area-frac=0.02]
```

It chroma-keys the cyan (`#00FFFF`) background, labels connected components, and writes:
- `<stem>_NN.png` — one transparent crop per element (left-to-right)
- `<stem>.layout.json` — each element's `{x,y,w,h}` within the source frame (**this is the
  position data you compose with**)
- `<stem>_preview.png` — all elements recomposited on white (sanity check — always view it)

## Do NOT use u2net / `hyperframes remove-background`

It's a human-segmentation model: it works on people but **destroys props** (stamps, charts,
signs, money) because it hunts for a human and finds none. The cyan chroma-key is the reliable,
universal method. (Learned the hard way.)

## Tuning the three knobs

- `--min-area-frac` — drop components smaller than this fraction of the frame (kills speckles and
  thin border-line artifacts). ~0.003 default; raise to ~0.004 if slivers survive.
- `--dilate` — grows the mask before labeling, to **merge nearby pieces into one element**.
  Essential for text/labels whose letters aren't pixel-connected ("$300B", "NOT SOLD = NOT
  TAXED") and for keeping a held prop attached to its figure. Too low → text splits into glyphs;
  too high → separate elements merge. Typical 10–25; bump to 30–40 to force a multi-part object
  (chart+arrow, card+icon) into one.
- `--main-area-frac` — when set, components ≥ this are "mains"; smaller fragments attach to the
  **nearest main**. Use to glue motion-lines to a stamp, sparkles to a label, question-marks to a
  character. **Do not** use it when you need a small label to stay *separate* from a nearby big
  figure (e.g. "-25%" beside the tax man) — it would glue them together; use plain `--dilate`
  there instead.

Iterate: run, view the `_preview.png` and the individual crops, adjust, rerun until the element
count and grouping are right and edges are clean (no cyan halo, nothing clipped).

## Promote + record positions

Copy the wanted crops into the project's `assets/layers/` with **clean descriptive names**
(`you-stock.png`, `taxman-grab.png`, `chart-up.png` — not `frame_02.png`). Record each asset's
`{x,y,w,h}` from the layout.json; you'll scale these into composition coordinates (see
composition.md: `frame_coord = bbox × (1080 / source_width)`).

## Orchestrate: one subagent per image (parallel)

Extraction is per-image and benefits from a human-like tuning loop (run → view → adjust). Spawn
**one Sonnet subagent per image** to do this in parallel — each: runs the extractor on its image,
views the preview/crops, retunes the flags until clean, copies the wanted elements to
`assets/layers/` with given names, and **reports back each promoted filename + its `{x,y,w,h}`
and the source frame size**. Give each agent: the image path, the expected elements, the target
layer names, the flag guidance above, and "only extract + copy + report; don't touch other
files." Collect all the reported positions — they're the input to composition. This pattern cut a
15-image extraction down to a couple of minutes.
