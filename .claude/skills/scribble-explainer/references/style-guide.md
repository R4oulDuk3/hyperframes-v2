# Style Guide — the scribble/doodle visual DNA

The whole charm: a topic (often finance/economics, but works for anything) explained through
art that looks like a smart kid drew it badly on purpose. Adapted from Monkey Economics —
**but humans and objects only, never monkeys or animals.**

## Visual DNA

- **Thick, uneven, wobbly black outlines** — deliberately imperfect, NOT clean vector lines.
- **Flat solid color fills** — no gradients, no soft shadows, no 3D shading.
- **Simple faces** — small black **dot eyes** and a single curved mouth line (a `:)` / `:(`
  emoticon). The protagonist "you" should be **noseless** — it reads more meme. Antagonists
  (a billionaire, a tax man) can have a touch more detail to feel like "characters."
- **Warm-paper background** in the final video (`#f7f4ec`), generous negative space.
- **Crude childlike proportions**, lumpy and asymmetric. Perfection is the enemy.

## Palette (keep it colorful)

| Role | Hex |
| --- | --- |
| paper / background | `#f7f4ec` |
| ink (outlines, body text) | `#141414` |
| money green | `#2e7d32` |
| accent yellow | `#ffd23f` |
| danger / tax red | `#d62828` |
| suit navy | `#1f3a93` |

Colorfulness matters — a video drifting toward grey/empty frames feels cheap in the bad way.
Props (cash, charts, stamps, signs) are where most color comes from; lean into them.

## Using the bundled style references

`assets/style-refs/` ships with crude doodle frames (`paint_style_*.png`, `monkey_doodle_*.jpg`).
**Always pass one as a STYLE reference** in image generations and say so explicitly in the prompt:

> "The MONKEY image is a STYLE REFERENCE ONLY: copy its crude rough wobbly uneven hand-drawn
> outlines and flat childlike coloring; do NOT draw any monkey, ape, or animal — humans only."

This is load-bearing. Left alone, the image model cleans everything up into a polished cartoon
and the crude charm evaporates. The crude reference + explicit "style only, no animals" pull it
back toward scrappy. Medium quality also helps (it's slightly rougher than high). Even so, expect
the model to resist going full MS-Paint — the reference gets you most of the way, and motion
(snappy entrances) sells the rest.

## DESIGN.md template

Write this into the project root at the start so every composition traces back to one identity.
HyperFrames' `hyperframes` skill also looks for a DESIGN.md as its visual-identity gate.

```markdown
# Visual Identity — <project> scribble explainer

Crude hand-drawn doodle (Monkey-Economics lineage), HUMANS/OBJECTS ONLY — never monkeys/animals.
AI-generated (fal gpt-image-2), chroma-keyed off cyan, animated as flat transparent layers that
pop/slam in on the spoken word.

## Colors
- #f7f4ec paper · #141414 ink · #2e7d32 money green · #ffd23f accent yellow · #d62828 tax red · #1f3a93 suit navy

## Typography
- Display: bold marker/comic face (e.g. Bangers). Captions: handwritten sans (e.g. Patrick Hand).

## Motion
- Snappy entrances synced to VO words. 2–3+ elements animate per beat. Scenes switch every 1–3s (varied).
- Impact shakes on slams. Sparse SFX (max ~1 per 2–3s).

## What NOT to do
- No monkeys/animals. No gradients/soft shadows/3D. No clean thin vector lines. No sparse/empty
  frames or dead transitions. No washed-out palette.
```
