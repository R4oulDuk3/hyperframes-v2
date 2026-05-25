# Storyboard Sheet: Scene 2 — "AMD vs. NVIDIA Bloom Brief"
**Voiceover Source:** `assets/voiceover/amd-vs-nvidia/scene-02.mp3` (24.737s duration, 1.1x speed Jae clone)  
**Timing Alignment Source:** `assets/voiceover/amd-vs-nvidia/scene-02.timing.json`  
**Video Asset Backdrop:** `videos/amd-vs-nvidia/assets/voiceover/jae2.mp4` (starts at global `17.46s`, ends at global `42.20s`)

---

## 1. Visual Beats & Technical Architecture Mapping
The following table outlines the sequential beats for **Scene 2 (Cuts 10–17)**, defining the framework assets and animation patterns for each beat:

| Cut | Global Time | Narration VO Anchor | Visual Beat (At Peak) | Animation Pattern | Source |
|---|---|---|---|---|---|
| **10** | `17.46s – 19.11s` | *"I'm Jae, founder..."* | **Full-Screen Avatar:** Jae2 talking head in full viewport, looking directly at the camera. | Instant jump cut. Jae-overlay video switches source to `jae2.mp4`, fading in smoothly with subtle zoom-down. | `jae2.mp4` (Existing) |
| **11** | `19.11s – 24.47s` | *"We've taught over..."* | **Floating Avatar + Metric Card:** Jae shrinks into an elegant gold-bordered portrait card (`left:60px, top:100px`). A large paper card slides in from the right: **"1,000,000+"** ticker & **"GEN-Z INVESTORS"** label. | Jae scales/borders via GSAP `springSettle` ease. Metric card slides in via `snapIn`. Numeric ticker counts up dynamically with tabular font metrics. | `jae2.mp4` (Existing) + `html-css` + liquid glass filter |
| **12** | `24.47s – 27.20s` | *"Today, one of the..."* | **Editorial Dark Slate:** Deep near-black screen overlay. Heavy typographic title **"LESSON OF 2026"** with a gold accent underline. | Dark slide-up transition overlay. Underline draws in via `strokeDashoffset`. Monospace word-stagger text reveal. | `html-css` + `svg` (underline path) |
| **13** | `27.20s – 31.29s` | *"Year-to-date: NVIDIA..."* | **NVIDIA Stock Card:** S&P-style cream card. NVDA green logo, price ticker, positive performance tag **+18.4%**, green glowing sparkline. | Card scale-up `scale(0.95 -> 1.0)` + opacity `0 -> 1` via `settle` ease. Green sparkline path draws on via `strokeDashoffset`. | `html-css` + `svg` (sparkline) + `NVDA.png` (Existing) |
| **14** | `31.29s – 33.87s` | *"AMD is up..."* | **AMD Performance Card:** SaaS glass card on blue bg with blur blobs. AMD logo, price ticker, giant green performance tag **+115%**. | Card slides up `y(100 -> 0)` + opacity `0 -> 1` via `settle` ease. Red glowing sparkline draws on. Blur blobs drift linearly underneath. | `html-css` + `svg` (sparkline) + `AMD.svg` (Existing) |
| **15** | `33.87s – 36.08s` | *"Palantir? Down..."* | **Palantir Sleek Card:** Dark mode card. PLTR logo, price ticker, red performance tag **-24%**, declining red sparkline. | Card slides from left `x(-100 -> 0)` + opacity `0 -> 1` via `settle`. Red sparkline draws downwards. | `html-css` + `svg` (sparkline) |
| **16** | `36.08s – 39.19s` | *"Same AI narrative..."* | **Divergence Table:** Editorial column matrix comparing NVDA (+18%), AMD (+115%), and PLTR (-24%) side-by-side with tabular columns. | Table mask height expands `0% -> 100%`. Borders paint out from center. Tickers stagger-fade in `stagger: 0.12s`. | `html-css` |
| **17** | `39.19s – 42.20s` | *"So what does AMD..."* | **Full-Screen Climax:** Jae expands back to full screen, addressing the audience with the hook question. | Jae-overlay card resets scale, border, and position back to full-screen in 0.5s via `power2.out`. Captions highlight emphasis words. | `jae2.mp4` (Existing) |

---

## 2. Page Assembly & CSS Design Tokens
To guarantee complete visual continuity with Act 1, Scene 2 is coded strictly within the existing **Bloom Editorial Baseline**:

```css
:root {
  --accent:       #1658FF;   /* Bloom signature blue */
  --accent-dk:    #0F47CC;   /* Muted dark blue */
  --ink:          #0e0905;   /* Warm ink near-black */
  --ink-mute:     #6B6B68;   /* Slate editorial grey */
  --bg-dark:      #0e0905;   /* Deep near-black background ground */
  --paper:        #F5F1EC;   /* Warm newsprint off-white ground */
  --gold:         #f0c14b;   /* Highlighter accent gold */
  
  /* Brand Trajectories */
  --nvda-green:   #76B900;
  --amd-red:      #ED1C24;
  --palantir-red: #C8261E;   /* Reserved red for negative outcomes */
}

/* Tabular Numerics on all stats, sparklines, and prices to prevent layout jitter */
.price-value, .ticker-perf, .table-cell-val {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

/* Absolute Typography Floors for phone readability */
.cap-word.n { font-size: 54px; }  /* Absolute text floor */
.cap-word.e { font-size: 130px; } /* Giant italic Playfair Display emphasis */
```

---

## 3. Scene-by-Scene Production Sheets (Cuts 10–17)

### Cut 10 — "I'm Jae, founder of Bloom."
* **Global Time:** `17.46s – 19.11s` (Duration: `1.65s`)
* **Local VO Offset:** `0.00s – 1.65s`
* **Narration Word Anchors:** 
  * *"I'm"* (at `17.46s` / local `0.00s`)
  * *"Jae,"* (at `17.70s` / local `0.24s`)
  * *"founder"* (at `18.14s` / local `0.68s`)
  * *"of"* (at `18.447s` / local `0.987s`)
  * *"Bloom."* (at `18.568s` / local `1.108s`)
* **Visual Description:** Instant jump cut. The `#jae-overlay` video stream switches source to `jae2.mp4` (which the user placed inside `assets/voiceover/jae2.mp4`). Jae is shown centered in a full-screen portrait view, talking dynamically to the camera. Word-level editorial captions appear on screen.
* **Layout Design:** 
  * Full-screen 9:16 layout, no borders.
  * Subtle `mix-blend-mode: soft-light` paper grain overlay at 0.14 opacity.
* **Web-Native GSAP Brief:**
  * **Incoming video stream reveal:** 
    * `tl.set("#jae-overlay", { src: "assets/voiceover/jae2.mp4", left: 0, top: 0, width: 1080, height: 1920, borderRadius: 0, borderWidth: 0 }, 17.46);`
    * `tl.fromTo("#jae-overlay", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.0, duration: 0.35, ease: "snapIn" }, 17.46);`
  * **Caption orchestration:**
    * Words are injected into `#caption-stage`. Words reveal sequentially matching their exact timestamps (e.g., *"Jae"* reveals at `17.70s`, *"founder"* at `18.14s`, *"Bloom"* at `18.568s`).
    * Emphasis word *"Bloom"* is styled as `class="cap-word e"` (Playfair Display italic 130px, gold color `#f0c14b`).

---

### Cut 11 — "We've taught over one million Gen-Z investors..."
* **Global Time:** `19.11s – 24.47s` (Duration: `5.36s`)
* **Local VO Offset:** `1.65s – 7.01s`
* **Narration Word Anchors:**
  * *"We've"* (at `19.17s` / local `1.71s`)
  * *"taught"* (at `19.406s` / local `1.946s`)
  * *"over"* (at `19.608s` / local `2.148s`)
  * *"one"* (at `19.904s` / local `2.444s`)
  * *"million"* (at `20.074s` / local `2.614s` — metric anchor!)
  * *"Gen-Z"* (at `20.484s` / local `3.024s`)
  * *"investors"* (at `20.88s` / local `3.42s`)
  * *"without"* (at `22.717s` / local `5.257s`)
  * *"paying"* (at `23.113s` / local `5.653s`)
  * *"for Wall Street."* (at `23.581s` to `24.191s` / local `6.121s` to `6.731s`)
* **Visual Description:** Jae smoothly shrinks from full screen down to an elegant floating portrait card positioned in the upper-left (`left:60px, top:100px, width:260px, height:330px`) with a double gold border. The background transitions to a warm editorial cream paper (`#F5F1EC`). In the center of the screen, a large, beautiful white-paper card with liquid glass specular reflections slides in from the right, displaying a giant bold metric **"1,000,000+"** ticker and a **"GEN-Z INVESTORS"** label. Soft blue and gold glowing blobs drift slowly in the background.
* **Layout Design:** 
  * **Ground:** `#F5F1EC` (warm newsprint cream paper).
  * **Jae Portrait Card:** `left: 60px; top: 100px; width: 260px; height: 330px; border-radius: 24px; border: 3px double #f0c14b; box-shadow: 0 20px 50px rgba(0,0,0,0.18)`.
  * **Metric Card:** Padded container centered vertically: `left: 80px; right: 80px; top: 480px; height: 720px; background: rgba(255,255,255,0.72); border: 2px solid rgba(14,9,5,0.08); border-radius: 40px; box-shadow: 0 45px 100px rgba(14,9,5,0.06); filter: url(#liquid-glass)`.
* **Web-Native GSAP Brief:**
  * **Transition ground and shrink Jae:**
    * `tl.set("#cut-11", { backgroundColor: "#F5F1EC" }, 19.11);`
    * `tl.to("#jae-overlay", { left: 60, top: 100, width: 260, height: 330, borderRadius: 24, borderWidth: 3, borderColor: "#f0c14b", duration: 0.65, ease: "springSettle" }, 19.11);`
  * **Metric Card Entrance:**
    * `tl.from("#cut-11 .metric-card", { x: 900, scale: 0.9, opacity: 0, duration: 0.7, ease: "springSettle" }, 19.30);`
  * **Dynamic Metric Counting:**
    * Triggered precisely when the voice says *"million"* (at global `20.074s`):
    * `tl.fromTo("#cut-11 .ticker-val", { textContent: "0" }, { textContent: "1,000,000", duration: 1.2, snap: { textContent: 1 }, ease: "settle" }, 20.074);`
    * The plus sign `"+"` fades in immediately after the count completes: `tl.fromTo("#cut-11 .ticker-plus", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.0, duration: 0.3, ease: "springSettle" }, 21.27);`
  * **Label and Particles Drift:**
    * Label `GEN-Z INVESTORS` slides up: `tl.from("#cut-11 .metric-label", { y: 30, opacity: 0, duration: 0.5, ease: "softSettle" }, 20.20);`
    * Soft background blur blobs slide slowly: `tl.fromTo("#cut-11 .b-blob-1", { x: -50, y: -50 }, { x: 50, y: 50, duration: 5.36, ease: "none" }, 19.11);`

---

### Cut 12 — "Today, one of the biggest lessons of 2026."
* **Global Time:** `24.47s – 27.20s` (Duration: `2.73s`)
* **Local VO Offset:** `7.01s – 9.74s`
* **Narration Word Anchors:**
  * *"Today,"* (at `24.244s` / local `6.784s`)
  * *"one"* (at `24.769s` / local `7.309s`)
  * *"biggest"* (at `25.178s` / local `7.718s`)
  * *"lessons"* (at `25.438s` / local `7.978s`)
  * *"of 2026."* (at `25.841s` to `26.027s` / local `8.381s` to `8.567s` — payoff word!)
* **Visual Description:** A bold editorial screen transition. A deep near-black backdrop overlay slides up rapidly to cover the screen. Large, elegant typographic layout is revealed: **"LESSON OF 2026"**. A thick hand-drawn golden highlighter underline draws in under the year "2026" precisely as it is spoken. Jae's floating portrait card remains active, but slides slightly to the top-right to balance the new text block.
* **Layout Design:**
  * **Ground:** `#0e0905` (warm near-black ink).
  * **Typography:** 
    * Eyebrow: `TODAY'S INTRODUCTORY BRIEF` (JetBrains Mono caps, ~32px, `letter-spacing: 0.22em`, opacity: 0.45).
    * Main Text: `LESSON OF` (Inter Tight 700, ~80px).
    * Payoff Number: `2026` (Playfair Display bold italic, ~220px, `#f0c14b`).
  * **Underline SVG:** A curved highlight path `M 10 30 Q 150 45 290 10` positioned directly under `2026`.
* **Web-Native GSAP Brief:**
  * **Transition Screen Wipe:**
    * Warm dark backdrop overlay slides in: `tl.fromTo("#cut-12", { y: 1920 }, { y: 0, duration: 0.5, ease: "snapIn" }, 24.47);`
    * Portrait card moves: `tl.to("#jae-overlay", { left: 740, top: 100, scale: 0.9, duration: 0.5, ease: "snapIn" }, 24.47);`
  * **Typographic Reveal:**
    * Eyebrow and "LESSON OF" stagger-reveal when the voice says *"biggest"* (at `25.178s`):
    * `tl.from("#cut-12 .title-top", { y: 30, opacity: 0, duration: 0.4, ease: "snapIn" }, 25.18);`
    * Giant year *"2026"* slams in precisely on the spoken word (at global `26.027s`):
    * `tl.fromTo("#cut-12 .payoff-year", { scale: 1.4, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.45, ease: "springSettle" }, 26.027);`
  * **SVG Underline Path Drawing:**
    * Draw-on synchronized with the year reveal:
    * `tl.to("#cut-12 #underline-path", { strokeDashoffset: 0, duration: 0.5, ease: "softSettle" }, 26.08);`

---

### Cut 13 — "Year-to-date 2026: NVIDIA is up eighteen percent."
* **Global Time:** `27.20s – 31.29s` (Duration: `4.09s`)
* **Local VO Offset:** `9.74s – 13.83s`
* **Narration Word Anchors:**
  * *"Year-to-date"* (at `27.196s` / local `9.736s`)
  * *"2026:"* (at `27.947s` / local `10.487s`)
  * *"NVIDIA"* (at `29.285s` / local `11.825s` — NVDA card reveal!)
  * *"is up"* (at `29.707s` to `29.92s` / local `12.247s` to `12.46s`)
  * *"eighteen percent."* (at `30.07s` to `30.482s` / local `12.61s` to `13.022s` — ticker stat reveal!)
* **Visual Description:** Instant visual shift back to cream paper background ground. An elegant, Bloomberg-style **NVIDIA stock card** emerges in the center of the frame. The card contains a glowing green NVDA logo badge, the stock price ticker, a positive performance indicator tag **+18.4%** in green, and a realistic green performance line chart that draws across the card. Jae's portrait card moves to the upper-right corner. A small, clean liquid-glass source pill labeled "CNBC · S&P BASELINE" sits at the bottom of the card to establish editorial authority.
* **Layout Design:**
  * **Ground:** `#F5F1EC` (cream paper).
  * **Jae Card:** Positioned at `left: 760px; top: 100px; width: 260px; height: 330px`.
  * **NVIDIA Stock Card:** Center-anchored container: `left: 80px; right: 80px; top: 480px; height: 960px; background: rgba(255,255,255,0.72); border: 2px solid rgba(14,9,5,0.12); border-radius: 40px; padding: 50px; box-shadow: 0 45px 100px rgba(14,9,5,0.08)`.
  * **Logo Badge:** `width: 80px; height: 80px; border-radius: 16px; border: 2px solid rgba(118,185,0,0.3)`.
  * **Stock Price:** Inter 700, ~80px (`font-variant-numeric: tabular-nums`).
  * **Performance Tag:** `+18.4%` (Inter 700 caps, `#76B900` green).
  * **Sparkline Path:** SVG line `<path d="M 50 380 Q 200 320 350 360 T 700 290" />` drawing in `#76B900` green.
* **Web-Native GSAP Brief:**
  * **Scene cut transition:**
    * Cream backdrop fades in, dark screen slides out: `tl.set("#cut-13", { backgroundColor: "#F5F1EC" }, 27.20);`
    * Jae portrait repositions smoothly: `tl.to("#jae-overlay", { left: 760, top: 100, scale: 1.0, duration: 0.4, ease: "softSettle" }, 27.20);`
  * **Stock Card Scale Entrance:**
    * Revealed precisely when the word *"NVIDIA"* is spoken (at global `29.285s`):
    * `tl.fromTo("#cut-13 .stock-card", { scale: 0.95, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.5, ease: "springSettle" }, 29.285);`
  * **Sparkline Drawing:**
    * Starts immediately as the card settles:
    * `tl.to("#cut-13 #nvda-spark-path", { strokeDashoffset: 0, duration: 0.8, ease: "softSettle" }, 29.60);`
    * Glowing end dot pops: `tl.fromTo("#cut-13 .nvda-spark-dot", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "springSettle" }, 30.30);`
  * **Stat Ticker Animation:**
    * Price and percentage ticker slide up together as the voice says *"percent"* (at `30.482s`):
    * `tl.from("#cut-13 .price-row", { y: 20, opacity: 0, duration: 0.4, ease: "softSettle" }, 30.482);`
    * CNBC source pill reveals: `tl.from("#cut-13 .source-pill", { x: -30, opacity: 0, duration: 0.4, ease: "softSettle" }, 29.80);`

---

### Cut 14 — "AMD is up one hundred and fifteen percent."
* **Global Time:** `31.29s – 33.87s` (Duration: `2.58s`)
* **Local VO Offset:** `13.83s – 16.41s`
* **Narration Word Anchors:**
  * *"AMD"* (at `31.202s` / local `13.742s` — AMD card reveal!)
  * *"is up"* (at `31.675s` to `31.834s` / local `14.215s` to `14.374s`)
  * *"one hundred"* (at `32.00s` to `32.22s` / local `14.54s` to `14.76s`)
  * *"and fifteen"* (at `32.58s` to `32.86s` / local `15.12s` to `15.40s`)
  * *"percent."* (at `33.20s` to `33.86s` / local `15.74s` to `16.40s` — ticker stat reveal!)
* **Visual Description:** A massive visual shift to a rich, high-retention **AMD SaaS-style glass card** floating on a deep blue ground. Ambient glowing blue, gold, and red blobs drift slowly behind the frosted glass card. The card features an AMD brand badge, stock price metrics, and a giant growth percentage badge **+115%** in bright positive green. A soaring, energetic red performance line chart draws across the card. Jae's portrait remains locked in the upper-right corner.
* **Layout Design:**
  * **Ground:** `#1658FF` (Bloom signature blue) with large blur blobs underneath.
  * **Jae Card:** Double gold border, matching the blue background.
  * **AMD SaaS Glass Card:** Center-anchored card: `left: 80px; right: 80px; top: 480px; height: 960px; background: rgba(255,255,255,0.12); border: 2px solid rgba(255,255,255,0.35); border-radius: 40px; padding: 50px; box-shadow: 0 40px 90px rgba(14,9,5,0.35); filter: url(#liquid-glass)`.
  * **Brand Badge:** Black circle containing the official white AMD arrow logo: `width: 96px; height: 96px; border-radius: 50%`.
  * **Percentage Badge:** `+115.0%` (Inter 700, `#b4ff8a` light green on blue bg ground).
  * **Soaring Sparkline:** SVG line `<path d="M 20 400 L 180 340 L 340 370 L 500 200 L 740 30" />` drawing in `#ED1C24` red.
* **Web-Native GSAP Brief:**
  * **Scene pivot transition:**
    * Deep blue background ground fades in, warm cream ground fades out: `tl.set("#cut-14", { backgroundColor: "#1658FF" }, 31.29);`
  * **AMD Glass Card Entrance:**
    * Slides up rapidly on the spoken word *"AMD"* (at `31.202s`):
    * `tl.fromTo("#cut-14 .amd-glass-card", { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "springSettle" }, 31.202);`
  * **Background Blur Blob Drift:**
    * Linear drift of underlying color blobs: `tl.fromTo("#cut-14 .bg-blob-1", { x: -100, y: 100 }, { x: 100, y: -100, duration: 2.58, ease: "none" }, 31.29);`
  * **Soaring Sparkline Drawing:**
    * Draws in rapidly: `tl.to("#cut-14 #amd-spark-path", { strokeDashoffset: 0, duration: 0.75, ease: "softSettle" }, 31.50);`
    * End dot glow expands: `tl.fromTo("#cut-14 .amd-dot-glow", { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.7, duration: 0.4, ease: "springSettle" }, 32.15);`
  * **Percentage Badge Reveal:**
    * Slides in on the spoken word *"fifteen"* (at `32.86s`):
    * `tl.from("#cut-14 .growth-badge", { x: 50, opacity: 0, duration: 0.4, ease: "springSettle" }, 32.86);`

---

### Cut 15 — "Palantir? Down twenty-four."
* **Global Time:** `33.87s – 36.08s` (Duration: `2.21s`)
* **Local VO Offset:** `16.41s – 18.62s`
* **Narration Word Anchors:**
  * *"Palantir?"* (at `33.90s` / local `16.44s` — PLTR card reveal!)
  * *"Down"* (at `34.788s` / local `17.328s`)
  * *"twenty-four."* (at `35.014s` to `35.818s` / local `17.554s` to `18.358s` — negative price drop reveal!)
* **Visual Description:** Instant scene pivot to a sleek, dark editorial layout. In the center, a modern **Palantir card** slides in from the left. The card features the minimalist PLTR logo, a stock price ticker, and a negative performance indicator tag **-24%** styled in an urgent, non-glowing editorial red (`#C8261E`). A declining red performance line chart drops sharply across the card and bleeds slightly off the bottom-right border. Jae's portrait remains locked in the upper-right.
* **Layout Design:**
  * **Ground:** `#0e0905` (warm near-black ground).
  * **Palantir Card:** Center card: `left: 80px; right: 80px; top: 480px; height: 960px; background: rgba(20,17,13,0.72); border: 2px solid rgba(200,38,30,0.15); border-radius: 40px; padding: 50px; box-shadow: 0 45px 100px rgba(0,0,0,0.4)`.
  * **Logo Badge:** Minimalist white Palantir orbit logo on dark disc.
  * **Stock Price:** Inter 700, ~80px (`font-variant-numeric: tabular-nums`).
  * **Performance Tag:** `-24.0%` (Inter 700 caps, `#C8261E` red).
  * **Declining Sparkline:** SVG line `<path d="M 50 200 L 250 240 L 450 180 L 700 420" />` drawing downwards.
* **Web-Native GSAP Brief:**
  * **Scene transition:**
    * Dark background ground fades in: `tl.set("#cut-15", { backgroundColor: "#0e0905" }, 33.87);`
  * **Palantir Card Slide Entrance:**
    * Slides in from the left on the spoken word *"Palantir?"* (at `33.90s`):
    * `tl.fromTo("#cut-15 .pltr-card", { x: -150, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "springSettle" }, 33.90);`
  * **Declining Sparkline Drawing:**
    * Draws downwards: `tl.to("#cut-15 #pltr-spark-path", { strokeDashoffset: 0, duration: 0.7, ease: "softSettle" }, 34.20);`
  * **Negative Price Drop Reveal:**
    * Slides in on the spoken word *"twenty-four"* (at `35.014s`):
    * `tl.from("#cut-15 .price-row", { y: -20, opacity: 0, duration: 0.4, ease: "softSettle" }, 35.014);`

---

### Cut 16 — "Same AI narrative, three completely different outcomes."
* **Global Time:** `36.08s – 39.19s` (Duration: `3.11s`)
* **Local VO Offset:** `18.62s – 21.73s`
* **Narration Word Anchors:**
  * *"Same"* (at `35.874s` / local `18.414s`)
  * *"AI"* (at `36.205s` / local `18.745s`)
  * *"narrative,"* (at `36.475s` / local `19.015s`)
  * *"three"* (at `37.179s` / local `19.719s` — table reveal!)
  * *"completely"* (at `37.43s` / local `19.970s`)
  * *"different"* (at `37.972s` / local `20.512s`)
  * *"outcomes."* (at `38.322s` to `39.058s` / local `20.862s` to `21.598s` — row accent highlight!)
* **Visual Description:** A powerful comparison table layout on a warm near-black background (`#0e0905`). A high-fidelity Bloomberg-style **Divergence Comparison Table** expands vertically on the screen. It displays NVDA (+18%), AMD (+115%), and PLTR (-24%) side-by-side. The table features clean white-alpha horizontal border lines and color-coded performance cells to emphasize the massive divergence under the heading "SAME AI NARRATIVE".
* **Layout Design:**
  * **Ground:** `#0e0905` (warm near-black ground).
  * **Table Card:** Center-anchored card: `left: 60px; right: 60px; top: 480px; height: 960px; background: rgba(20,17,13,0.6); border: 2px solid rgba(255,255,255,0.08); border-radius: 40px; padding: 50px`.
  * **Header:** `SAME NARRATIVE · Trajectory Divergence` (JetBrains Mono caps, ~32px, opacity: 0.45).
  * **Columns:** Tabular rows with `font-variant-numeric: tabular-nums`.
    * NVDA row: `+18%` (green text, NVDA logo).
    * AMD row: `+115%` (glowing green/gold text, AMD logo).
    * PLTR row: `-24%` (editorial red text, PLTR logo).
* **Web-Native GSAP Brief:**
  * **Table Container Expansion:**
    * Container reveals on the spoken word *"three"* (at `37.179s`):
    * `tl.fromTo("#cut-16 .table-card", { scale: 0.95, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.5, ease: "springSettle" }, 37.179);`
  * **Borders Painting Animation:**
    * Horizontal gridlines paint out from center: `tl.from("#cut-16 .table-gridline", { scaleX: 0, transformOrigin: "center", duration: 0.6, ease: "softSettle" }, 37.30);`
  * **Ticker Rows Stagger Reveal:**
    * Rows slide up with a stagger:
    * `tl.from("#cut-16 .table-row", { y: 30, opacity: 0, duration: 0.5, stagger: 0.12, ease: "softSettle" }, 37.45);`
  * **AMD Divergence Row Highlight:**
    * A subtle glowing border highlights the AMD row when the word *"outcomes"* is spoken (at `38.322s`):
    * `tl.fromTo("#cut-16 .amd-row-highlight", { opacity: 0, scaleY: 0.9 }, { opacity: 1, scaleY: 1.0, duration: 0.4, ease: "springSettle" }, 38.322);`

---

### Cut 17 — "So what does AMD actually have..."
* **Global Time:** `39.19s – 42.20s` (Duration: `3.01s`)
* **Local VO Offset:** `21.73s – 24.74s`
* **Narration Word Anchors:**
  * *"So"* (at `39.085s` / local `21.625s`)
  * *"what"* (at `39.171s` / local `21.711s` — avatar expansion!)
  * *"does"* (at `39.347s` / local `21.887s`)
  * *"AMD"* (at `39.639s` / local `22.179s` — word emphasis!)
  * *"actually"* (at `39.983s` / local `22.523s`)
  * *"have"* (at `40.415s` / local `22.955s`)
  * *"that the others don't?"* (at `40.767s` to `41.697s` / local `23.307s` to `23.877s`)
* **Visual Description:** A dramatic, high-retention climax. Jae's portrait card expands back to full screen overlay (`#jae-overlay`), resetting borders, background, and scale. Jae looks directly at the camera, addressing the audience with the key hook question. Captions display at the bottom of the screen, with a giant Playfair italic emphasis on the word **"AMD"**. Soft atmospheric risers and bells fade out, preparing the viewer for Act 2's Wall Street Checklist.
* **Layout Design:**
  * Full-screen 9:16 layout, no borders.
  * Captions centered at the bottom of the screen.
* **Web-Native GSAP Brief:**
  * **Jae Avatar Expansion:**
    * Triggered precisely on the word *"what"* (at `39.171s`):
    * `tl.to("#jae-overlay", { left: 0, top: 0, width: 1080, height: 1920, borderRadius: 0, borderWidth: 0, duration: 0.5, ease: "power2.out" }, 39.171);`
  * **Caption orchestration:**
    * Words are injected into `#caption-stage`.
    * The emphasis word *"AMD"* is styled as `class="cap-word e"` (Playfair Display italic 130px, gold color `#f0c14b`), revealing precisely at global `39.639s` (local `22.179s`).
  * **Background Audio and SFX Fade-out:**
    * Subdrops and bells fade out slowly: `tl.to("#bg-music", { volume: 0.12, duration: 1.0 }, 41.20);`

---

## 4. Production Assets & Reusability Summary

Before starting composition scripting, the production team must assemble or code the following reusable elements:

### Existing Assets (Sourced on Disk)
1. **Talking Head Video (`jae2.mp4`):** Sourced at `videos/amd-vs-nvidia/assets/voiceover/jae2.mp4` (verified size: `3,563,113` bytes).
2. **NVIDIA Logo (`NVDA.png`):** Sourced at `videos/amd-vs-nvidia/assets/NVDA.png`.
3. **AMD Vector Logo (`AMD.svg`):** Sourced at `videos/amd-vs-nvidia/assets/AMD.svg`.

### Framework and Code-Generated Components
1. **Liquid Glass SVG Filter (`#liquid-glass`):** The existing, highly tuned specular displacement filter wired in `index.html` Defs. Used for floating cards.
2. **Tabular Numerics Style Class (`.num`):** Enforces equal character widths on all stock ticks and percentage values to prevent visual jitter on GSAP tween updates.
3. **Word-Level Captions Engine (`chars()` helper):** Reusable GSAP SplitText orchestration script that animates whole words with an asymmetric snap-in ease, fully synced to `scene-02.timing.json`.

---

## 5. Verification & Linting Plan
To guarantee a flawless, production-ready build, the implementation must be validated against the following:

1. **Linter Compliance:** Run `npx hyperframes lint videos/amd-vs-nvidia` after composition code edits to ensure absolutely **0 errors**.
2. **Frame Snapshots:** Generate visual checkpoints at key timestamps to verify pixel-perfect positioning and transition states:
   ```bash
   npx hyperframes snapshot --at 18.0,21.5,25.8,30.0,32.5,35.0,38.0,41.0 videos/amd-vs-nvidia
   ```
3. **Deterministic Timelines:** Ensure all visual reveals, SVG sparkline drawings, and camera drifts are bound strictly to `window.__timelines` and do not utilize non-deterministic logic (e.g., `Date.now()`, `Math.random()`).
