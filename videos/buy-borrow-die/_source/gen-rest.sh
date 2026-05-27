#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/.."   # project root

SC=../../.agents/skills/fal/scripts/generate-gpt-image.mjs
ENV=../../.env
OUT=_source/sheets
MONKEY="_source/tiktok/reference-frames/20250912_7549031442404117778_01.jpg"
RICH="assets/layers/b1-rich.png"
BANKER="_source/fal/cast/char-banker.png"
MANSION="_source/fal/cast/prop-mansion.png"

STYLE='Hand-drawn doodle cartoon. The MONKEY image is a STYLE REFERENCE ONLY: copy its crude rough wobbly uneven hand-drawn black outlines and flat childlike coloring (NOT clean or smooth); do NOT draw any monkey, ape, or animal. ENTIRE background one solid uniform bright CYAN (#00FFFF), NOT white. Single scene, the element(s) centered with clear cyan space around them.'

gen () {
  local name="$1"; local refs="$2"; local desc="$3"
  node --env-file=$ENV $SC --prompt "$STYLE $desc" --images "$refs" --size 1152x2048 --quality medium --out "$OUT/$name.png" > "$OUT/$name.log" 2>&1 &
}

# ---- ACT 3 (BUY) ----
gen "a3-chart"  "$MONKEY" 'A big bold green upward stock chart: a few rising green candlestick bars with a thick green arrow shooting up steeply to the top-right corner. Object only, no people.'
gen "a3-shield" "$MONKEY" 'A sturdy protective shield (round/kite shape) with bold hand-written text across it reading "NOT SOLD = NOT TAXED". Object only, no people.'

# ---- ACT 4 (BORROW) ----
gen "a4-banker"   "$MONKEY,$BANKER"  'A friendly cartoon banker man in a navy blue suit and red tie, smiling, holding out an open briefcase overflowing with green cash money bills. He is a human.'
gen "a4-loan"     "$MONKEY"          'A big bold hand-written sign reading "LOAN = NOT TAXED". Object/label only, no people.'
gen "a4-mansion"  "$MONKEY,$MANSION" 'A fancy cartoon mansion with tall white columns, next to a small white luxury yacht. Objects only, no people.'
gen "a4-interest" "$MONKEY"          'A simple line chart comparing two rising lines: a small slow shallow red line labeled "interest", and a tall steep green arrow line labeled "stocks" rising much faster and higher. Object only, no people.'

# ---- ACT 5 (DIE) ----
gen "a5-ghost" "$MONKEY,$RICH" 'A smug rich man turned into a cute cartoon GHOST: a white floating rounded ghost shape with a wavy bottom, with the smug human male face and short brown hair on it. Clearly a human-faced ghost, no animal.'
gen "a5-heir"  "$MONKEY,$RICH" 'A small short child-sized version of a smug rich man (a young heir kid) wearing a dark blazer over a t-shirt, arms crossed, smug confident face. A human child, no animal.'
gen "a5-reset" "$MONKEY"       'A sparkly glowing magic label reading "BASIS RESET = $0" with little sparkle stars around it, and one small simple cartoon moth flying nearby. Label/objects only, no people.'

# ---- ACT 6 (PAYOFF / CTA) ----
gen "a6-legal" "$MONKEY" 'A big bold GREEN rubber ink stamp reading the word "LEGAL", tilted slightly, with small green impact lines around it. Object only, no people.'
gen "a6-outro" "$MONKEY" 'A title card with big bold hand-written black text reading "FOLLOW to learn how money really works", centered, with a small simple thumbs-up icon below it. Text card only, no people, no animals.'

wait
echo "ALL_DONE"
