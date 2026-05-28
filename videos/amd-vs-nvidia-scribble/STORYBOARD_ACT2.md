# Storyboard: Act 2 — "The Wall Street Checklist"
**Voiceover Script Segment:**
*"On Wall Street, a stock only rips when three things line up: the numbers beat expectations, the forecast gets bigger, and the story changes. AMD just hit all three in one earnings call."*

**Timing Segment:** `24.20s – 42.20s` (Duration: `18.00s`)
**Audio Source:** `assets/voiceover/amd-vs-nvidia/scene-02.mp3`
**Brand Aesthetic:** Bloom Editorial (Cream paper ground `#F5F1EC`, warm ink `#0e0905`, signature Bloom blue `#1658FF` accents, gold `#f0c14b` highlight accents, Kalam/Caveat handwriting, absolute font floor 32px).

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

---

## Cut-by-Cut Storyboard Sheets (Cuts 12–16)

### SCENE 12 / THE CHECKLIST / 24.20s – 27.50s (3.30s)
* **VO Narration:** *"On Wall Street, a stock only rips when three things line up:"*
* **Cadence Type:** **MIXED** (Typography + Legal-pad Checklist Grid)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: INTRO] (t = 24.20s)                              │
│ Clean cream legal pad paper slide-up from bottom.      │
│ A bold red vertical margin line appears on the left.   │
│ The mono eyebrow "THE WALL STREET CHECKLIST" staggers  │
│ in. Jae's portrait card shrinks to the top-right.      │
│                                                        │
│ [02: THE LIST] (t = 25.10s)                            │
│ Three checklist rows fade and rise up sequentially:    │
│ [ ] 1. THE NUMBERS                                     │
│ [ ] 2. THE FORECAST                                    │
│ [ ] 3. THE STORY                                       │
│ The font is Inter Tight 700 with Kalam handwriting.    │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Background Surface (`legal-pad-ground`):              │
│   Warm cream newsprint texture (#F5F1EC) with subtle   │
│   ruled horizontal lines (#0e0905 at 0.05 opacity)     │
│   and a bold red vertical margin line (#C8261E) at     │
│   left: 90px.                                          │
│                                                        │
│ • Floating Jae Avatar (`jae-portrait-card`):           │
│   Positioned at top-right (left: 740px, top: 100px,    │
│   width: 260px, height: 330px, border-radius: 24px)    │
│   showing jae2.mp4 stream. Double-border styled in     │
│   gold (#f0c14b).                                      │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. TRANSITION WIPE:                                   │
│     Legal-pad canvas slides up from bottom:            │
│     translateY(1920px → 0px), duration: 0.5s,          │
│     ease: "snapIn".                                    │
│                                                        │
│ 02. FLOATING PORTRAIT REPOSITION:                      │
│     Jae portrait moves: left: 60px → 740px,            │
│     scale: 1.0 → 0.9, duration: 0.5s, ease: "snapIn".  │
│                                                        │
│ 03. EYEBROW REVEAL (t = 24.60s):                       │
│     "THE WALL STREET CHECKLIST" staggers:              │
│     mono caps, 32px, opacity: 0 → 0.55,                │
│     stagger: 0.03s, ease: "snapIn".                    │
│                                                        │
│ 04. LIST STAGGER REVEAL (t = 25.10s):                  │
│     Checklist divs rise: y(40px → 0px), opacity: 0 → 1,│
│     stagger: 0.18s, duration: 0.45s, ease: "snapIn".   │
│     Type: Inter Tight 700 (40px) + Kalam Bold (48px).  │
│                                                        │
│ 05. CAMERA DRIFT:                                      │
│     Linear scale drift (1.00 → 1.03) over full 3.30s.  │
└────────────────────────────────────────────────────────┘
```

---

### SCENE 13 / THE NUMBERS / 27.50s – 31.00s (3.50s)
* **VO Narration:** *"...the numbers beat expectations,"*
* **Cadence Type:** **MIXED** (Interactive Checklist + SVG Bar Comparison)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: ROW HIGHLIGHT] (t = 27.50s)                       │
│ Checklist row 1 "1. THE NUMBERS" gets highlighted in   │
│ bold Bloom blue. A thick hand-drawn green underline    │
│ draws beneath the words.                               │
│                                                        │
│ [02: CHECK & CHART] (t = 28.20s)                       │
│ A hand-drawn green checkmark (✓) sketch-draws into     │
│ the checkbox [x]. Simultaneously, a mini-card slides   │
│ up next to it containing a 2-bar SVG comparison chart: │
│ - "EXPECTED" (Muted Ink, 6.4B)                         │
│ - "ACTUAL" (Bloom Blue, 10.25B)                        │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Hand-drawn Check SVG (`check-green.svg`):            │
│   Vector checkmark drawing path, stroke-width: 6px,    │
│   color: #0c8a3b, stroke-linecap: round.               │
│                                                        │
│ • SVG Comparison Bar Chart Component (`numbers-bar`): │
│   frosted glass card containing:                       │
│   - Y-Axis gridlines (dashed, low-alpha #0e0905)       │
│   - Left Bar: Expected label, size 36px, height: 180px │
│   - Right Bar: Actual label, size 36px, height: 280px  │
│   - Hero stat "+38% BEAT" positioned inside right bar. │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. HIGHLIGHT ROW (t = 27.50s):                        │
│     Row 1 changes color: #0e0905 → #1658FF,            │
│     duration: 0.25s, ease: "snapIn".                   │
│                                                        │
│ 02. GREEN UNDERLINE DRAW (t = 27.60s):                 │
│     Checklist row underline path draws on:             │
│     strokeDashoffset(100% → 0%), duration: 0.4s,       │
│     ease: "snapIn".                                    │
│                                                        │
│ 03. CHECKMARK DRAW (t = 28.20s):                       │
│     Green checkmark path draws in:                     │
│     strokeDashoffset(100% → 0%), duration: 0.35s,      │
│     ease: "snapIn".                                    │
│                                                        │
│ 04. BAR CHART SLIDE (t = 28.30s):                      │
│     Expected/Actual bar card slides up:                │
│     y(80px → 0px), opacity: 0 → 1, duration: 0.5s,     │
│     ease: "settle".                                    │
│                                                        │
│ 05. BAR HEIGHTS GROW (t = 28.60s):                     │
│     Expected bar scaleY: 0 → 1, actual bar scaleY: 0 →1│
│     synchronized beat, duration: 0.6s, ease: "settle". │
│     Text labels (Expected: 6.4B, Actual: 10.25B) fade  │
│     in at peak. Text size: 36px tabular-nums.          │
└────────────────────────────────────────────────────────┘
```

---

### SCENE 14 / THE FORECAST / 31.00s – 34.50s (3.50s)
* **VO Narration:** *"...the forecast gets bigger,"*
* **Cadence Type:** **MIXED** (Interactive Checklist + Breakout Target Line Chart)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: TARGET CIRCLE] (t = 31.00s)                       │
│ Checklist row 1 dims back to dark ink.                 │
│ Checklist row 2 "2. THE FORECAST" gets highlighted in   │
│ gold. A thick, hand-drawn gold highlighter lasso (#f0c14b)│
│ circles the entire row.                                │
│                                                        │
│ [02: CHECK & FORECAST BREAKOUT] (t = 31.80s)           │
│ A second green checkmark (✓) draws into the checkbox.   │
│ A line chart slides in showing the 2030 projection.    │
│ The chart line climbs up to 18%, halts, then a dotted  │
│ golden line bends sharply upwards, breaking through the│
│ upper border to point to a giant gold "+35% CAGR".     │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Hand-drawn Gold Circle SVG (`lasso-gold.svg`):       │
│   Double-loop hand-drawn oval highlighter lasso path,   │
│   stroke-width: 5px, color: #f0c14b.                   │
│                                                        │
│ • SVG Breakout Chart Component (`forecast-chart`):     │
│   Frosted paper card (rgba(255,255,255,0.7)) containing:│
│   - Gridlines (#0e0905 at 0.05 opacity)                │
│   - Standard trendline path (dark ink, up to 18% marker)│
│   - Breakout trendline path (dotted gold, up to 35% marker)│
│   - High-fidelity callout text: "+35% CAGR (DOUBLED)"  │
│     styled in Playfair Italic 48px.                    │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. PIVOT FOCUS (t = 31.00s):                          │
│     Row 1 dims (#1658FF → #6B6B68), checkmark remains.  │
│     Row 2 highlights (#0e0905 → #f0c14b),              │
│     duration: 0.2s, ease: "snapIn".                    │
│                                                        │
│ 02. LASSO REVEAL (t = 31.10s):                         │
│     Gold highlighter lasso draws on:                   │
│     strokeDashoffset(100% → 0%), duration: 0.45s,      │
│     ease: "snapIn".                                    │
│                                                        │
│ 03. CHECKMARK DRAW (t = 31.80s):                       │
│     Green checkmark path draws in checkbox 2:          │
│     strokeDashoffset(100% → 0%), duration: 0.35s,      │
│     ease: "snapIn".                                    │
│                                                        │
│ 04. CHART LINE SLIDE & DRAW (t = 31.90s):              │
│     Forecast chart card slides up: y(80px → 0),        │
│     duration: 0.4s, ease: "settle".                    │
│     Ink standard trendline draws: duration: 0.5s.      │
│                                                        │
│ 05. BREAKOUT EXPANSION (t = 32.40s):                   │
│     Dotted golden breakout line shoots upwards:        │
│     strokeDashoffset(100% → 0%), duration: 0.6s,       │
│     ease: "settle".                                    │
│     Giant "+35%" gold label scale-pops in:             │
│     scale(0.5 → 1.0) + opacity(0 → 1), ease: "settle". │
└────────────────────────────────────────────────────────┘
```

---

### SCENE 15 / THE STORY / 34.50s – 38.20s (3.70s)
* **VO Narration:** *"...and the story changes."*
* **Cadence Type:** **MIXED** (Interactive Checklist + Card Morph Transition)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: STORY PIVOT] (t = 34.50s)                         │
│ Row 2 dims. Row 3 "3. THE STORY" highlights in Bloom    │
│ blue. A hand-drawn checkmark draws in.                 │
│                                                        │
│ [02: THE MORPH] (t = 35.20s)                           │
│ A split card comparison appears in the center.         │
│ - Left: A distressed cardboard tag labeled "DISCOUNT   │
│   OPTION" (NVIDIA's cheaper alternative).              │
│ - Right: A beautiful glassmorphic card labeled "AI     │
│   ENGINE #2" in Bloom blue glows.                      │
│ A thick, hand-drawn red marker strikethrough slams    │
│ across the "DISCOUNT OPTION" card.                     │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Hand-drawn Strikethrough SVG (`red-strike.svg`):     │
│   Aggressive red marker strike-through path,           │
│   stroke-width: 8px, color: #C8261E.                   │
│                                                        │
│ • Story Card Morph Elements (`discount-tag`, `ai-glass`):│
│   - Distressed gray paper badge, label: "DISCOUNT      │
│     OPTION" in JetBrains Mono 36px.                    │
│   - Frosted liquid glass card, label: "AI ENGINE #2"   │
│     in Inter Tight 700 (48px) with a glowing Bloom blue │
│     edge shadow.                                       │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. HIGHLIGHT STORY (t = 34.50s):                      │
│     Row 2 dims to gray, Row 3 highlights to blue,      │
│     checkmark 3 draws: strokeDashoffset(100% → 0%),    │
│     duration: 0.35s, ease: "snapIn".                   │
│                                                        │
│ 02. MORPH CARDS ENTRANCE (t = 35.10s):                 │
│     "DISCOUNT OPTION" card slides in from left:        │
│     x(-300px → 0px), duration: 0.4s, ease: "snapIn".   │
│     "AI ENGINE #2" card slides in from right:          │
│     x(300px → 0px), duration: 0.4s, ease: "snapIn".    │
│                                                        │
│ 03. RED STRIKE-THROUGH STAMP (t = 35.80s):             │
│     Red strikethrough draws across the discount card:  │
│     strokeDashoffset(100% → 0%), duration: 0.3s,       │
│     ease: "snapIn".                                    │
│                                                        │
│ 04. ENGINE GLOW PULSE (t = 36.10s):                    │
│     Bloom blue glowing outline on the right card       │
│     pulses: box-shadow opacity(0.3 → 0.9 → 0.6),       │
│     duration: 0.5s, ease: "settle".                    │
└────────────────────────────────────────────────────────┘
```

---

### SCENE 16 / AMD HITS ALL THREE / 38.20s – 42.20s (4.00s)
* **VO Narration:** *"AMD just hit all three in one earnings call."*
* **Cadence Type:** **MIXED** (Climax Checklist Stamp + Giant Typography)

```carousel
┌────────────────────────────────────────────────────────┐
│ PANEL 1: MOTION SEQUENCE (Vertical 9:16 Thumbnails)   │
├────────────────────────────────────────────────────────┤
│ [01: ALL HIGHLIGHTED] (t = 38.20s)                     │
│ All three rows and checks light up simultaneously.     │
│ The whole legal pad glows with a subtle green wash.    │
│                                                        │
│ [02: APPROVED STAMP & HERO PLAYFAIR] (t = 39.00s)      │
│ A large, distressed ink stamp labeled "APPROVED" with  │
│ a double border slams diagonally onto the paper:       │
│ mix-blend-mode: multiply stains the paper green.       │
│ Giant Playfair Display bold italic text "AMD HITS      │
│ ALL THREE" (120px) reveals word-by-word at the bottom. │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 2: PRODUCTION ASSETS REQUIRED                    │
├────────────────────────────────────────────────────────┤
│ • Distressed Ink Approved Stamp SVG (`stamp-approved`): │
│   Oversized rectangular stamp path with text "APPROVED"│
│   in JetBrains Mono bold, border: 4px double,          │
│   color: #0c8a3b, texture: grunge noise mask.           │
│                                                        │
│ • Lisa Su Keynote Background Portrait (`lisa-su-bg`):  │
│   Real photographed/rendered Lisa Su portrait on black  │
│   fading out behind the legal pad to anchor authority. │
│   (Sourced locally from assets/lisa-su.png).            │
└────────────────────────────────────────────────────────┘
<!-- slide -->
┌────────────────────────────────────────────────────────┐
│ PANEL 3: ANIMATION BRIEF & SPECS                       │
├────────────────────────────────────────────────────────┤
│ 01. ALL CHECKS FLASH (t = 38.20s):                     │
│     All rows and checks change color to bold green     │
│     (#0c8a3b), duration: 0.15s.                        │
│                                                        │
│ 02. APPROVED STAMP IMPACT (t = 39.00s):                │
│     "APPROVED" stamp slams down diagonally:            │
│     scale(1.7 → 1.0), opacity(0 → 0.95),               │
│     rotation(-15deg), duration: 0.25s, ease: "snapIn". │
│     Mix-blend-mode: multiply.                          │
│                                                        │
│ 03. IMPACT SHAKE (t = 39.25s):                         │
│     Subtle 3px camera impact shake on the whole canvas │
│     to simulate heavy physical stamp:                  │
│     y(-3px → 3px → 0px), duration: 0.15s.              │
│                                                        │
│ 04. HERO PLAYFAIR REVEAL (t = 39.40s):                 │
│     "AMD HITS ALL THREE" staggers:                     │
│     Playfair Display Italic 120px, #1658FF (blue),     │
│     stagger: 0.12s, duration: 0.5s, ease: "settle".    │
│                                                        │
│ 05. BOOKEND TRANSITION READY:                          │
│     Full composition zooms out slowly:                 │
│     scale(1.00 → 1.04), duration: 4.00s, ease: "smooth"│
│     to prepare for Act 3 (Lisa Su's keynote).          │
└────────────────────────────────────────────────────────┘
```
