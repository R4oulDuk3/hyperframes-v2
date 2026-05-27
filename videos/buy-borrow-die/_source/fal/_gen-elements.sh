#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../.."

SCRIPT=".agents/skills/fal/scripts/generate-gpt-image.mjs"
OUT="assets/fal/elements"
mkdir -p "$OUT"

STYLE='Hand-drawn doodle cartoon in the EXACT rough style of the reference images: thick UNEVEN wobbly hand-drawn black outlines (deliberately imperfect and sketchy, NOT clean), flat solid color fills, no shading, no gradients. Faces use SIMPLE small SOLID BLACK DOT eyes — never detailed or realistic eyes. ONE single subject, isolated and centered on a completely plain EMPTY pure-white background, generous white margin all around, nothing else in frame. No comic panel border, no box, no frame. No monkeys, apes, or animals — humans only.'

gen () {
  local name="$1"; local size="$2"; local refs="$3"; local desc="$4"
  node --env-file=.env "$SCRIPT" \
    --prompt "$STYLE $desc" \
    --images "$refs" \
    --size "$size" \
    --out "$OUT/${name}.png" > "$OUT/${name}.log" 2>&1 &
}

gen "stack-300b" "1024x1536" "assets/fal/cast/prop-stockpile.png" \
  'Subject: a tall neat stack of green stock share certificates, with a big bold hand-drawn black marker label reading "$300B" floating just above the stack. Object only, NO people.'

gen "stamp-zero" "1024x1024" "assets/fal/cast/prop-tax-stamp.png" \
  'Subject: ONE big bold red rubber ink stamp reading "$0", tilted slightly, with small red impact/motion lines radiating around it. Object only, NO people, nothing else.'

gen "stamp-tax" "1024x1024" "assets/fal/cast/prop-tax-stamp.png" \
  'Subject: ONE big bold red rubber ink stamp reading "TAX", with small red motion lines around it as if falling. Object only, NO people, nothing else.'

gen "taxman-confused" "1024x1536" "assets/fal/cast/char-taxman.png" \
  'Subject: the Uncle-Sam tax collector man (dark suit, red tie, star-spangled top hat, dot eyes) standing and scratching his head with one hand, confused puzzled expression, holding an empty money sack in the other hand, with two or three little hand-drawn question marks floating around his head.'

gen "investor-worried" "1024x1536" "assets/fal/cast/char-billionaire.png" \
  'Subject: a regular everyday young man in a grey t-shirt and blue jeans, standing, looking UP anxiously with a worried frightened face and SIMPLE DOT eyes, big cartoon sweat droplets flying off his head. Match the rough uneven hand-drawn line style of the reference exactly. He is the average worried taxpayer.'

wait
echo "ALL_DONE"
