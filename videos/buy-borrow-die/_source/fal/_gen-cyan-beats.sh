#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../.."

SCRIPT=".agents/skills/fal/scripts/generate-gpt-image.mjs"
OUT="assets/fal/storyboard/cyan"
SIZE="1152x2048"
mkdir -p "$OUT"

STYLE='Hand-drawn doodle cartoon in the EXACT rough style of the reference images: thick uneven wobbly black outlines, flat solid color fills, no shading, no gradients, simple small black DOT eyes. The ENTIRE background must be one solid uniform bright CYAN color (hex #00FFFF) filling the whole frame — absolutely NOT white. Vertical 9:16. No monkeys, apes, or animals — humans only.'

gen () {
  local name="$1"; local refs="$2"; local desc="$3"
  node --env-file=.env "$SCRIPT" \
    --prompt "$STYLE $desc" \
    --images "$refs" \
    --size "$SIZE" \
    --out "$OUT/${name}.png" > "$OUT/${name}.log" 2>&1 &
}

gen "beat2" "assets/fal/cast/char-billionaire.png,assets/fal/elements/stamp-zero.png,assets/fal/elements/taxman-confused.png" \
  'THREE clearly separated elements with wide empty cyan gaps between them so none of them touch each other: on the LEFT side the smug billionaire from the reference standing with arms crossed; in the TOP-CENTER a big red rubber stamp reading "$0" tilted, with red impact lines around it; on the RIGHT side the Uncle-Sam taxman from the reference scratching his head, confused, with little question marks and holding a money sack. Keep clear cyan space separating all three.'

gen "beat3" "assets/fal/elements/investor-worried.png,assets/fal/elements/stamp-tax.png" \
  'TWO clearly separated elements with a wide empty cyan gap between them: in the LOWER part of the frame the worried young man with simple dot eyes, sweating with cartoon sweat drops, looking UP anxiously; in the UPPER part a big red rubber stamp reading "TAX" falling downward with red motion lines. Keep a clear cyan gap so the stamp does not touch the man.'

gen "beat4" "assets/fal/cast/char-billionaire.png" \
  'Title card ONLY — no people, no characters, no objects, just text on the solid cyan background. Three giant bold hand-drawn black marker words stacked and centered: "BUY", "BORROW", "DIE", each underlined with a rough ink stroke. The word "DIE" is red with a small ink splatter.'

wait
echo "ALL_DONE"
