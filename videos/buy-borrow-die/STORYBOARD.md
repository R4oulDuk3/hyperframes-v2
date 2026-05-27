# Buy · Borrow · Die — Full Storyboard

Vertical 1080×1920, ~55s, doodle style (cyan-keyed assets, instant pops, sparse SFX).
Narrative: hook → the normal way (you get taxed) → the 3-step billionaire trick → payoff/CTA.

**Production model:** every asset is shared across scenes. We generate elements on a
solid-cyan background (grouped into "generation sheets"), chroma-key + connected-component
extract them, record positions, then animate them in. New assets only need generating once;
after that they live in `assets/layers/` and get reused anywhere.

---

## Shared Asset Library (already extracted)

| Key | File | Description |
| --- | --- | --- |
| `rich` | b1-rich / b2-rich | Smug billionaire, arms crossed |
| `stack` | b1-stack | Tall green stock-certificate stack + "$300B" |
| `zero` | b2-zero | Red "$0" stamp |
| `taxman` | b2-taxman | Uncle-Sam taxman, scratching head, empty sack |
| `taxstamp` | b3-taxstamp | Red "TAX" stamp |
| `you` | b3-you | Worried young man, sweating |
| `BUY/BORROW/DIE` | b4-buy/borrow/die | Hand-lettered step words (reused as Act headers) |

Also in `_source/fal/cast` (white-bg, can be re-generated on cyan when needed):
banker (navy suit), cash pile, briefcase of cash, up-chart, mansion+yacht, plain stock stack.

---

## ACT 1 — HOOK  *(DONE, ~0–9.4s)*
Built. $300B man → pays $0 → meanwhile you pay → BUY·BORROW·DIE title.

---

## ACT 2 — THE NORMAL WAY  *(~9.4–18.5s)*  "why you get taxed"

| t | On-screen event | VO | Assets |
| --- | --- | --- | --- |
| 9.4 | `you` holds up a single stock certificate | "Normally, to get cash, you sell your stocks." | REUSE `you` (calmer variant) · **NEW** small-stock-cert |
| 11.7 | Stock turns into a `cash` pile; you smile | "You sell, and the money comes in." | **NEW** cash-pile · REUSE `you` |
| 13.9 | `taxman` swipes a chunk; big red "−25%" pops | "But selling triggers tax — a huge slice, gone." | REUSE `taxman` · **NEW** "−25%" label |
| 16.2 | `you` left with a tiny pile, frowning | "You keep less than you earned." | **NEW** you-small-pile (sad) |

## ACT 3 — BUY  *(~18.5–27.5s)*  "step one"

| t | On-screen event | VO | Assets |
| --- | --- | --- | --- |
| 18.5 | `BUY` word slams center; `rich` + `stack` below | "Step one: Buy. Billionaires own assets — stocks, companies." | REUSE `BUY`, `rich`, `stack` |
| 20.8 | Big green up-arrow `chart` rockets; stack grows | "Over the years, these explode in value." | **NEW** up-chart-arrow |
| 23.1 | `taxman` reaches in, bounces off a shield: "NOT SOLD = NOT TAXED" | "But unsold gains aren't taxed." | REUSE `taxman` · **NEW** "NOT SOLD = NOT TAXED" shield-label |
| 25.4 | `taxman` stands empty-handed, steam | "The tax man gets nothing… yet." | REUSE `taxman` |

## ACT 4 — BORROW  *(~27.5–38.5s)*  "step two"

| t | On-screen event | VO | Assets |
| --- | --- | --- | --- |
| 27.5 | `BORROW` word slams; `banker` walks in with `briefcase` | "Step two: Borrow. He needs cash, so the bank lends it." | REUSE `BORROW` · **NEW** banker, briefcase-of-cash |
| 29.8 | Arrow from `stack` → bank labeled "collateral" | "His stocks are the collateral." | REUSE `stack` · **NEW** collateral-arrow |
| 32.0 | Big "LOAN = NOT TAXED" label; `taxman` blocked again | "And a loan isn't income — so it's not taxed." | **NEW** "LOAN = NOT TAXED" label · REUSE `taxman` |
| 34.3 | `rich` next to a `mansion`+yacht | "He spends millions, tax-free, living large." | REUSE `rich` · **NEW** mansion+yacht |
| 36.5 | Small "interest" line vs the steep `chart` | "Interest is tiny next to how fast his stocks grow." | **NEW** interest-vs-chart |

## ACT 5 — DIE  *(~38.5–47.5s)*  "step three"

| t | On-screen event | VO | Assets |
| --- | --- | --- | --- |
| 38.5 | `DIE` word thuds; `rich` turns into a little ghost | "Step three… he dies." | REUSE `DIE` · **NEW** rich-ghost |
| 40.8 | A mini-`rich` heir inherits the `stack` | "His kid inherits all the stock." | **NEW** heir (mini billionaire) · REUSE `stack` |
| 43.0 | Sparkle: "BASIS RESET → $0"; old gains vanish | "And the tax basis resets to zero." | **NEW** "RESET" sparkle-label · REUSE `zero` |
| 45.2 | `taxman` opens an empty sack, a moth flies out | "Those gains? Never taxed. Ever." | REUSE `taxman` · **NEW** moth |

## ACT 6 — PAYOFF + CTA  *(~47.5–54.5s)*

| t | On-screen event | VO | Assets |
| --- | --- | --- | --- |
| 47.5 | Split: `you` (tiny pile) vs `rich` (huge `stack`) | "You pay every year. He pays almost never." | REUSE `you`, `rich`, `stack`, cash |
| 49.8 | Green "LEGAL." stamp slams over the whole thing | "And it's completely legal. That's the problem." | **NEW** "LEGAL" green stamp |
| 52.0 | Outro card: logo + "Follow for how money really works" | "Follow to learn how money really works." | **NEW** outro card |

---

## NEW assets to generate, grouped into cyan generation sheets

Each sheet = one gpt-image-2 call on solid cyan, sized to hold N elements with clear cyan
gaps (custom `{width,height}`, edges ×16). After generating, run `extract_elements.py`.

**Sheet A — Act 2 (5 elements):** small-stock-cert · cash-pile · "−25%" red label ·
you-small-pile(sad) · (calm `you` variant if needed).
→ ~3-wide × 2-tall, e.g. 2304×2048.

**Sheet B — Act 3 (2 elements):** up-chart-arrow · "NOT SOLD = NOT TAXED" shield-label.
→ 2 across, e.g. 2048×1024.

**Sheet C — Act 4 (5 elements):** banker · briefcase-of-cash · collateral-arrow ·
"LOAN = NOT TAXED" label · mansion+yacht · interest-vs-chart line.
→ ~3-wide × 2-tall, e.g. 2304×2048.

**Sheet D — Act 5 + 6 (6 elements):** rich-ghost · heir(mini-rich) · "RESET→$0" sparkle ·
moth · "LEGAL" green stamp · outro card.
→ ~3-wide × 2-tall, e.g. 2304×2048.

Reused step words (BUY/BORROW/DIE) and characters (rich, taxman, you, stack, zero) need
NO regeneration — they're pulled straight from `assets/layers/`.

**Net new generations: ~4 sheets** to cover the remaining ~45s of video.

---

## Style/timing rules (carry over from Act 1)
- Instant opacity pops, no eased motion. Frame-shake only on hard impacts.
- SFX sparse — ka-ching kept; max ~1 SFX per 2–3s.
- Step words (BUY/BORROW/DIE) act as recurring section headers — visual throughline.
- Single continuous VO per act, long pauses trimmed, beats aligned to word timestamps.
