# Storyboard: Act 3 — "The Structural Shift"
**Voiceover Script Segment:**
*"But Wall Street isn't just buying AMD for the current quarter. They're positioning for a massive structural shift in AI computing. Up until now, ninety percent of AI spend went to training models. But as AI moves from research labs to daily production, the market is shifting to inference. That is where NVIDIA's margins get squeezed, and AMD's price-to-performance makes them the undisputed winner."*

**Timing Segment:** `36.684s – 57.000s` (Duration: `20.316s`)
**Audio Source:** `assets/voiceover/amd-vs-nvidia/scene-04.mp3` (To be generated / verified)
**Brand Aesthetic:** Bloom Editorial (Cream paper ground `#F5F1EC`, warm ink `#0e0905`, signature Bloom blue `#1658FF` accents, gold `#f0c14b` highlight accents, Kalam/Caveat handwriting, absolute font floor 32px, grain overlay, custom spring-settled eases).

---

## Technical Baseline Rules (Strictly Enforced)
1. **Typography Floor:** All sizes mapped below fit the vertical 1080×1920 viewport. Absolute text floor is **32px**. Display metrics are at **140px+**, headlines at **80px+**, and labels at **36px–48px**. No micro-captions.
2. **Tabular Numerics:** Applied to all metrics, percentages, and lists (`font-variant-numeric: tabular-nums;`) to prevent dynamic content layout jitter.
3. **Easing System:** Asymmetric curves registered via GSAP CustomEase:
   * `snapIn`: `0.22, 1, 0.36, 1` (entrances, drawings, scaleX reveals, duration 0.4–0.6s)
   * `settle`: `0.16, 1, 0.3, 1` (hero reveals, big stats, duration 0.7–1.0s)
   * `snapOut`: `0.5, 0, 0.75, 0` (exits, fast off, duration 0.2s)
   * `smooth`: `0.65, 0, 0.35, 1` (linear camera drifts, zoom-ins, duration full cut)
4. **Anti-Clutter:** No decorative warning badges, no radial background glows, no text-shadow effects. The canvas is flat, textured paper with an overlay grain `#grain` (mix-blend-mode: soft-light, opacity: 0.16).
5. **No Layout Stacking:** Absolute-positioned containers with opacity toggles for sequential beats to avoid layout shifts.

---

## Cut-by-Cut Storyboard Sheets (Cuts 17–22)

### CUT 17 / THE KEYNOTE REVEAL / 36.684s – 39.800s (3.116s)
* **VO Narration:** *"But Wall Street isn't just buying AMD for the current quarter."*
* **Cadence Type:** **MIXED** (Real Portrait + Typographic Overlay)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: INCOMING TRANSITION] (t = 36.684s)                │
│ The legal pad checklist slides down rapidly to exit.   │
│ A full-screen, high-end widescreen photo of Lisa Su   │
│ mid-speech at an AMD Keynote zooms in slowly.         │
│                                                        │
│ [02: KEYNOTE OVERLAY] (t = 37.200s)                    │
│ A frosted glass card slides up containing:             │
│ - Headline: "BEYOND THE QUARTER"                       │
│ - Eyebrow label: "AMD KEYNOTE KEY TAKEAWAY"            │
│ - Corner pill: "LIVE FROM KEYNOTE"                     │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Keynote Backdrop Photo (`lisa-su-keynote.png`):      │
│   Real photographed/rendered Lisa Su portrait on black  │
│   stage with blue ambient lighting.                    │
│   (Sourced locally from assets/lisa-su-keynote.png).   │
│                                                        │
│ • Frosted glass overlay card:                          │
│   Width: 920px, height: 420px, absolute bottom: 200px. │
│   Background: rgba(14, 9, 5, 0.72) (dark mode glass),  │
│   border: 2px solid rgba(255, 255, 255, 0.15).         │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. TRANSITION WIPE:                                   │
│     Checklist container slides down: translateY(0 →     │
│     1920px), duration: 0.4s, ease: "snapOut".           │
│                                                        │
│ 02. PORTRAIT ENTRANCE (t = 36.684s):                   │
│     Lisa Su Keynote backdrop slides in and begins slow  │
│     zoom-in drift: scale(1.02 → 1.05), duration:        │
│     3.116s, ease: "smooth".                             │
│                                                        │
│ 03. GLASS CARD SLIDE (t = 37.200s):                    │
│     Frosted glass card slides up: y(150px → 0px),       │
│     opacity: 0 → 1, duration: 0.5s, ease: "settle".     │
│                                                        │
│ 04. TEXT REVEAL:                                       │
│     Headline "BEYOND THE QUARTER" staggers in:         │
│     Inter Tight 700 (48px), opacity: 0 → 1, stagger:    │
│     0.06s, ease: "snapIn".                             │
│                                                        │
│ 05. CORNER PILL (t = 37.600s):                         │
│     Source pill "LIVE FROM KEYNOTE" slides in from the   │
│     right: x(30px → 0px), opacity: 0 → 1, duration:     │
│     0.4s, ease: "snapIn".                              │
└────────────────────────────────────────────────────────┘
```

---

### CUT 18 / THE STRUCTURAL SHIFT / 39.800s – 43.000s (3.200s)
* **VO Narration:** *"They're positioning for a massive structural shift in AI computing."*
* **Cadence Type:** **MIXED** (Twin-Card Comparison Mapping)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: LANDING THE MAP] (t = 39.800s)                    │
│ Keynote card and backdrop fade out rapidly.            │
│ Cream paper legal-pad ground slides back in.           │
│ Two comparison cards slide in side-by-side:            │
│ - Left: "TRAINING MODELS" (muted gray card)            │
│ - Right: "INFERENCE DEPLOYMENT" (Bloom blue outline)   │
│                                                        │
│ [02: THE SHIFT ANNOTATION] (t = 40.800s)               │
│ A thick, hand-drawn gold arrow draws dynamically from  │
│ the Training card, bending sharply to point directly   │
│ at the Inference card. Gold highlight circles the      │
│ word "INFERENCE".                                      │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Hand-drawn Shift Arrow SVG (`shift-arrow.svg`):      │
│   Vector curved arrow path, stroke-width: 6px,         │
│   color: #f0c14b, stroke-linecap: round.               │
│                                                        │
│ • Training/Inference Icons:                            │
│   - Training: Muted computer gear cluster SVG.         │
│   - Inference: Soaring lightning bolt SVG in Bloom blue.│
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. SCENE CROSSFADE:                                   │
│     Keynote elements fade out: opacity(1 → 0), dur:     │
│     0.25s, ease: "snapOut".                             │
│     Cream paper background slides up: dur: 0.4s,        │
│     ease: "snapIn".                                     │
│                                                        │
│ 02. TWIN CARDS ENTRANCE (t = 40.000s):                 │
│     Left (Training) and Right (Inference) cards slide   │
│     up together: y(80px → 0px), opacity: 0 → 1,         │
│     duration: 0.5s, stagger: 0.1s, ease: "settle".      │
│                                                        │
│ 03. ARROW DRAW (t = 40.800s):                          │
│     Highlighter shift arrow draws: strokeDashoffset     │
│     (100% → 0%), duration: 0.45s, ease: "snapIn".       │
│                                                        │
│ 04. GOLD LASSO REVEAL (t = 41.200s):                   │
│     Gold highlighter circles the "INFERENCE" label:     │
│     strokeDashoffset(100% → 0%), duration: 0.35s,      │
│     ease: "snapIn".                                    │
└────────────────────────────────────────────────────────┘
```

---

### CUT 19 / THE SPEND CHART / 43.000s – 46.500s (3.500s)
* **VO Narration:** *"Up until now, ninety percent of AI spend went to training models."*
* **Cadence Type:** **MIXED** (Typographic Callout + Dynamic Donut Chart)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: CHART ENTRANCE] (t = 43.000s)                     │
│ Twin cards slide out to the left.                      │
│ A large, minimal donut chart scales up in the center.  │
│ The chart segment representing Training (90%) is styled│
│ in bold dark ink. The remaining 10% is light paper-gray.│
│                                                        │
│ [02: HERO STAT REVEAL] (t = 43.800s)                   │
│ A giant number "90%" ticks up rapidly in the center    │
│ of the donut hole. The label "TRAINING SPEND" staggers │
│ in underneath. A hand-drawn red margin underline draws │
│ below the percent sign.                                │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • SVG Donut Chart Component (`spend-donut`):           │
│   Frosted paper card containing:                       │
│   - Outer circle path (radius: 200px)                  │
│   - Ink stroke path representing 90% training arc      │
│   - Light grey stroke path representing 10% remaining  │
│   - Ticker value text element in center.               │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. TWIN CARDS EXIT:                                   │
│     Twin cards slide left: translateX(0 → -900px),      │
│     duration: 0.35s, ease: "snapOut".                   │
│                                                        │
│ 02. DONUT SCALE ENTRANCE (t = 43.100s):                │
│     Donut card scales up: scale(0.9 → 1.0), opacity:    │
│     0 → 1, duration: 0.5s, ease: "springSettle".        │
│                                                        │
│ 03. ARC DRAWING (t = 43.400s):                         │
│     Ink training segment (90%) draws around the ring:   │
│     strokeDashoffset(100% → 0%), duration: 0.8s,       │
│     ease: "settle".                                     │
│                                                        │
│ 04. TICKER COUNT-UP (t = 43.800s):                     │
│     Giant center stat counts up: 0% → 90%, duration:     │
│     0.7s, snap: textContent, ease: "settle".           │
│     Type: Inter Tight Bold 140px, tabular-nums.        │
│                                                        │
│ 05. RED UNDERLINE DRAW (t = 44.500s):                  │
│     Red ink underline below "90%" draws on:             │
│     strokeDashoffset(100% → 0%), duration: 0.35s.      │
└────────────────────────────────────────────────────────┘
```

---

### CUT 20 / THE SHIFT TO INFERENCE / 46.500s – 50.000s (3.500s)
* **VO Narration:** *"But as AI moves from research labs to daily production, the market is shifting to inference."*
* **Cadence Type:** **MIXED** (Donut Transition + Exponential Bar Chart)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: THE FLIP] (t = 46.500s)                           │
│ The donut chart center stat "90%" blurs and fades.     │
│ The chart ring pivots 180 degrees. The Bloom blue segment│
│ (Inference) grows and replaces the ink segment, expanding│
│ from 10% to dominate.                                  │
│                                                        │
│ [02: INFERENCE GROWTH CHART] (t = 47.500s)             │
│ The donut morphs into a side-by-side bar chart:        │
│ - "2024 INFERENCE" (Muted, $12B)                       │
│ - "2028 INFERENCE" (Bloom Blue, $180B)                 │
│ A large hand-written annotation "15× GROWTH" zooms     │
│ dynamically in at the top-right.                       │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • SVG Growth Bar Chart Component (`inference-bars`):   │
│   Frosted paper card containing:                       │
│   - Y-Axis gridlines (dashed, low-alpha #0e0905)       │
│   - Left Bar: 2024 Expected, height: 80px, $12B label  │
│   - Right Bar: 2028 Projected, height: 420px, $180B    │
│   - Handwritten Callout Tag "15× GROWTH" in Caveat.    │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. DONUT MORPH (t = 46.500s):                         │
│     Donut hole stat "90%" fades out: opacity(1 → 0),    │
│     duration: 0.2s. Donut ring rotates 180 degrees:      │
│     rotate(0 → 180deg), duration: 0.6s, ease: "snapIn". │
│                                                        │
│ 02. BAR CHART REVEAL (t = 47.100s):                    │
│     Donut ring morphs/fades out as the twin-bars card   │
│     scales in: scale(0.95 → 1.0), opacity: 0 → 1,       │
│     duration: 0.5s, ease: "springSettle".               │
│                                                        │
│ 03. BAR HEIGHTS GROW (t = 47.600s):                    │
│     Left bar ($12B) and Right bar ($180B) scaleY:        │
│     0 → 1, duration: 0.7s, ease: "settle".              │
│                                                        │
│ 04. GOLDEN GROWTH TAG IMPACT (t = 48.300s):            │
│     "15× GROWTH" hand-written tag slams down at top:    │
│     scale(1.8 → 1.0), opacity: 0 → 1, rotation(12deg),  │
│     duration: 0.3s, ease: "springSettle".               │
│     Type: Caveat Bold 64px, color: #f0c14b.             │
└────────────────────────────────────────────────────────┘
```

---

### CUT 21 / THE MARGIN SQUEEZE / 50.000s – 53.500s (3.500s)
* **VO Narration:** *"That is where NVIDIA's margins get squeezed,"*
* **Cadence Type:** **MIXED** (Phone Mockup + Declining Margin Trend)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: PHONE MOCKUP SLIDE] (t = 50.000s)                 │
│ The bar chart slides off screen to the right.          │
│ A highly visual frosted mobile phone mockup slides up  │
│ in the center of the viewport. The phone screen shows  │
│ a Robinhood-style stock chart for NVDA margins.        │
│                                                        │
│ [02: THE MARGIN CRASH] (t = 50.800s)                   │
│ A declining trend line draws downwards across the phone│
│ screen: starting at "78% PEAK" and crashing down to    │
│ "64% SQUEEZE". A thick, hand-drawn red strike-through   │
│ draws across the "78% PEAK" bubble.                    │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Woven Phone Mockup SVG (`phone-device.svg`):         │
│   Vector outline of an iPhone screen viewport, dark    │
│   ink borders, frosted translucent glass background.   │
│                                                        │
│ • Red Strike Path SVG (`red-strike-margin.svg`):      │
│   Aggressive red marker strike vector path,            │
│   stroke-width: 6px, color: #C8261E.                   │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. BAR CHART EXIT:                                    │
│     Bar chart slides right: translateX(0 → 900px),      │
│     duration: 0.35s, ease: "snapOut".                   │
│                                                        │
│ 02. PHONE ENTRANCE (t = 50.100s):                      │
│     Phone mockup slides up: translateY(1200px → 0px),    │
│     duration: 0.6s, ease: "springSettle".               │
│                                                        │
│ 03. MARGIN TREND DRAW (t = 50.800s):                   │
│     Margin line draws downwards on the screen:         │
│     strokeDashoffset(100% → 0%), duration: 0.75s,      │
│     ease: "settle".                                     │
│     Labels "78% PEAK" and "64%" fade in at endpoints.   │
│                                                        │
│ 04. RED MARGIN STRIKE (t = 51.700s):                   │
│     Red strikethrough slams across the 78% peak label:  │
│     strokeDashoffset(100% → 0%), duration: 0.3s,       │
│     ease: "snapIn".                                    │
└────────────────────────────────────────────────────────┘
```

---

### CUT 22 / THE AMD WINNER / 53.500s – 57.000s (3.500s)
* **VO Narration:** *"...and AMD's price-to-performance makes them the undisputed winner."*
* **Cadence Type:** **MIXED** (3D Card Settle + Diagonal APPROVED Climax Stamp)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: AMD CARD SPIN] (t = 53.500s)                      │
│ The phone mockup slides down and out.                  │
│ A beautiful, glassmorphic AMD MI300X performance card  │
│ spins in from the background in 3D space:               │
│ - Headline: "AMD MI300X PLATFORM"                      │
│ - Stat: "2.4× PRICE-PERFORMANCE ADVANTAGE"             │
│                                                        │
│ [02: WINNER STAMP IMPACT] (t = 54.800s)                │
│ A large, distressed ink stamp labeled "WINNER" with a   │
│ double border slams diagonally onto the AMD card,      │
│ staining it gold. The entire canvas shakes on impact.  │
│ Lisa Su's keynote backdrop fades back in at low-alpha. │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Distressed Ink Approved Stamp SVG (`stamp-winner`):   │
│   Oversized rectangular stamp path with text "WINNER"  │
│   in JetBrains Mono bold, border: 4px double,          │
│   color: #f0c14b, texture: grunge noise mask.           │
│                                                        │
│ • AMD MI300X Chip Asset (`mi300x-chip.png`):           │
│   High-fidelity render of AMD's AI chip.               │
│   (Sourced locally from assets/chip-hero.png).         │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. PHONE EXIT:                                        │
│     Phone mockup slides down: translateY(0 → 1200px),    │
│     duration: 0.4s, ease: "snapOut".                   │
│                                                        │
│ 02. AMD CARD 3D SPIN ENTRANCE (t = 53.600s):           │
│     AMD card spins in from 3D space: scale(0.6 → 1.0), │
│     rotationY(-80deg → 0deg), rotationX(15deg → 0deg),  │
│     opacity: 0 → 1, duration: 0.75s, ease: "settle".    │
│                                                        │
│ 03. CHIP RENDER SLIDE (t = 54.000s):                   │
│     MI300X chip graphic slides in from the right side  │
│     of the card: x(100px → 0px), opacity: 0 → 0.95,     │
│     duration: 0.5s, ease: "settle".                    │
│                                                        │
│ 04. WINNER STAMP IMPACT (t = 54.800s):                 │
│     "WINNER" gold stamp slams down diagonally:          │
│     scale(1.8 → 1.0), opacity(0 → 0.95),               │
│     rotation(18deg), duration: 0.25s, ease: "snapIn".   │
│                                                        │
│ 05. IMPACT SHAKE (t = 55.05s):                         │
│     3px camera shake on canvas: translateY(-4px → 4px  │
│     → 0px), duration: 0.15s.                           │
└────────────────────────────────────────────────────────┘
```
