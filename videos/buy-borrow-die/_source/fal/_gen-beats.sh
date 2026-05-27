#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../.."

SCRIPT=".agents/skills/fal/scripts/generate-gpt-image.mjs"
OUT="assets/fal/storyboard/beats-clean"
SIZE="1152x2048"   # exact 9:16, edges multiple of 16
mkdir -p "$OUT"

STYLE='Hand-drawn doodle cartoon in the EXACT style of the reference images: thick wobbly black outlines, flat solid color fills, no shading, no gradients. Reuse the SAME characters and objects from the references, perfectly consistent. CRITICAL: full-bleed single illustration on a plain EMPTY white background — NO comic panel border, NO box, NO frame, NO rectangle outline around the scene; the art floats directly on white. Vertical 9:16 composition with empty white space at the TOP for a caption. No monkeys, apes, or animals — humans only.'

gen () {
  local name="$1"; local refs="$2"; local desc="$3"
  node --env-file=.env "$SCRIPT" \
    --prompt "$STYLE $desc" \
    --images "$refs" \
    --size "$SIZE" \
    --out "$OUT/${name}.png" > "$OUT/${name}.log" 2>&1 &
}

gen "beat1" "assets/fal/cast/char-billionaire.png,assets/fal/cast/prop-stockpile.png" \
  'Scene: the smug billionaire stands on the LEFT, arms crossed, smiling. On the RIGHT towers a giant pile of green stock certificates with a big hand-drawn black marker label "$300B" floating above it.'

gen "beat2" "assets/fal/cast/char-billionaire.png,assets/fal/cast/char-taxman.png,assets/fal/cast/prop-tax-stamp.png" \
  'Scene: the same smug billionaire stands on the LEFT, arms crossed. A huge red rubber stamp reading "$0" is slammed diagonally in the upper area with impact lines. On the RIGHT the Uncle-Sam taxman scratches his head, confused, with little hand-drawn question marks around him.'

gen "beat3" "assets/fal/cast/char-investor.png,assets/fal/cast/prop-tax-stamp.png" \
  'Scene: the ordinary worried young man stands center, sweating with big cartoon sweat drops, looking up anxiously as a large red "TAX" rubber stamp falls down toward his head from above.'

gen "beat4" "assets/fal/cast/char-billionaire.png" \
  'Title card ONLY — no people, no characters, no objects. Three giant bold hand-drawn black marker words stacked and centered: "BUY", "BORROW", "DIE", each underlined with a rough ink stroke. The word "DIE" is red with a small ink splatter.'

wait
echo "ALL_DONE"
