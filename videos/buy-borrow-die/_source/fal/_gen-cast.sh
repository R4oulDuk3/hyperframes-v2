#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/../.."

# Clean white-background color style refs (avoid composition bleed); monkeys forbidden in prompt
REFS="assets/tiktok/reference-frames/20250912_7549031442404117778_04.jpg,assets/tiktok/reference-frames/20250907_7547249412049816850_03.jpg"

STYLE='Copy ONLY the drawing STYLE of the reference images, NOT their contents. The style: thick wobbly hand-drawn black outlines, flat solid color fills, NO shading, NO gradients, crude childlike sketchbook proportions. Draw the described subject as a brand-new isolated drawing, centered on a completely plain EMPTY pure-white background. Do NOT include any room, walls, floor, furniture, posters, scenery, text, or extra objects from the references. ABSOLUTE HARD RULE: do NOT draw any monkeys, apes, gorillas, chimps, primates, or ANY animal — draw HUMAN characters only.'

SCRIPT=".agents/skills/fal/scripts/generate-gpt-image.mjs"
OUT="assets/fal/cast"
mkdir -p "$OUT"

gen () {
  local name="$1"; local size="$2"; local desc="$3"
  node --env-file=.env "$SCRIPT" \
    --prompt "$STYLE $desc" \
    --images "$REFS" \
    --out "$OUT/${name}.png" > "$OUT/${name}.log" 2>&1 &
}

# Characters (portrait)
gen "char-investor"   "1024x1536" 'Subject: a regular everyday young man in a plain t-shirt and jeans, standing, neutral slightly worried expression. He is the average retail investor.'
gen "char-billionaire" "1024x1536" 'Subject: a stylized comedic caricature of a smug billionaire tech CEO, short hair, smirk, wearing a dark t-shirt under a blazer, arms crossed, looking rich and confident. Obvious parody cartoon, NOT photorealistic.'
gen "char-banker"     "1024x1536" 'Subject: a friendly cartoon banker man in a navy blue suit, red tie, glasses, holding a briefcase, standing.'
gen "char-taxman"     "1024x1536" 'Subject: a cartoon government tax collector: tall thin man in a dark suit and a star-spangled Uncle Sam top hat, holding an empty money sack, grumpy expression.'

# Props (square)
gen "prop-stockpile"   "1024x1024" 'Subject: a tall neat stack of paper stock share certificates with tiny up-arrows and rising charts on them. Object only, NO people, NO animals.'
gen "prop-cash"        "1024x1024" 'Subject: a pile of green cash money bills with a few gold coins. Object only, NO people, NO animals.'
gen "prop-briefcase"   "1024x1024" 'Subject: an open briefcase stuffed full of green cash money bills. Object only, NO people, NO animals.'
gen "prop-chart-up"    "1024x1024" 'Subject: a simple stock candlestick chart with a big green arrow shooting up steeply to the top-right. Object only, NO people, NO animals.'
gen "prop-tax-stamp"   "1024x1024" 'Subject: a big bold red rubber ink stamp mark reading the word "TAX", and beside it a second stamp reading "$0". Object only, NO people, NO animals.'
gen "prop-mansion"     "1024x1024" 'Subject: a fancy cartoon mansion with columns next to a small luxury yacht. Objects only, NO people, NO animals.'

wait
echo "ALL_DONE"
