# Handoff — AMD vs NVIDIA · Bloom Investing Brief

A Barebone-style news/explainer short for Bloom, narrated by "Jae" (founder persona), built end-to-end in HyperFrames. Acts 1–4 are fully wired, styled, and verified. The next step is a complete storyboard and script rework of the final Act 4 (Outro) to replace the current weak single-cut ending.

---

## 1. Project Current Status

* **Total Composition Duration:** `76.807s`
* **Total Cuts Implemented:** **23 cuts** (Act 1: cuts 0a–9; Act 1.5: cuts 10–11; Act 2: cuts 12–13; Act 3: cuts 17–22; Act 4: cut 23)
* **Linter Status:** **0 errors**, 68 styling/asset warnings. (Run `npx hyperframes lint videos/amd-vs-nvidia` to verify).
* **Render Constraint:** **STRICT NO-RENDER DIRECTIVE**. Do not run `npx hyperframes render` unless explicitly commanded by the user.

---

## 2. File Map

| Path | Purpose |
|---|---|
| `videos/amd-vs-nvidia/index.html` | Main composition (Acts 1-4) |
| `videos/amd-vs-nvidia/SCRIPT.md` | Beat-by-beat voiceover script |
| `videos/amd-vs-nvidia/HANDOFF.md` | This handoff file |
| `videos/amd-vs-nvidia/assets/` | Local composition assets folder |
| `videos/amd-vs-nvidia/assets/voiceover/` | Voiceover MP3s (`scene-01` to `scene-05`) & exact timing JSONs |
| `videos/amd-vs-nvidia/assets/bloom-logo-with-name-white.svg` | Custom high-contrast white logo for dark theme backgrounds |
| `scripts/amd-vs-nvidia.json` | Outro narration text for `generate-vo.mts` |
| `videos/amd-vs-nvidia/snapshots/` | Local verification frame snapshots |

---

## 3. The Barebone Formula (Decoded)

Every video follows this tight short-form vertical template:
1. **Hook (5-10s):** Contrarian or anti-consensus claim (e.g. "NVIDIA was the wrong trade").
2. **Authority Anchor:** Jae, founder of Bloom (replaces the Wall Street ego anchor with a younger trusted-elder tone).
3. **Pacing Grammar:** Average cut duration of **2.5s** (ranging from 0.8s to 3.5s). Punctuation cuts are tied to breath pauses or word emphasis.
4. **Visual Minimalist:** Exactly ONE high-fidelity central visual artifact per cut (mobile UI profile, annotated chart, comparison card) + letter-spaced uppercase eyebrow label.
5. **Burned-In Caption Track:** Centered Playfair Display italic on emphasis words, Inter for normal words, per-word reveal synced from timing JSON.

---

## 4. Current 23-Cut Timeline Mapping (Acts 1-4)

The following table documents the exact current state of the vertical timeline:

| Cut ID | Global Interval | Spoken VO Snippet | Visual Layout & Styling |
|---|---|---|---|
| **0a** | `0.00s – 2.25s` | *"Everyone and their mom..."* | Full-screen Jae overlay video (`jae-muted.mp4`) with synced text captions. |
| **0b** | `2.26s – 3.49s` | *"is buying NVIDIA. But..."* | Full-screen Jae overlay video. captions highlight emphasis words. |
| **1** | `3.50s – 5.71s` | *"NVIDIA is up 18% this year —"* | S&P-style cream paper card with green NVDA pill, price ticker, and glowing sparkline. |
| **2** | `5.72s – 6.73s` | *"a decent result,"* | Giant bold "DECENT" stamp overlaying the NVDA card. |
| **3** | `6.74s – 7.77s` | *"but not the best one."* | "NOT THE BEST" red strike-through stamp. |
| **4** | `7.78s – 10.93s` | *"The best AI trade... is AMD."* | Photorealistic portrait of Lisa Su with gold "CEO · AMD" tag-pill and liquid-glass overlay. |
| **5** | `10.94s – 12.77s` | *"Up 115%."* | Liquid-glass cards containing Q1 Earnings details with bold +115% price metrics. |
| **6** | `12.78s – 14.39s` | *"Six times more than NVIDIA."* | Comparison card showcasing "6× Performance Factor" ticker metrics. |
| **7** | `14.40s – 15.39s` | *"Same AI boom."* | High-fidelity NYSE trading floor backdrop with bold serif overlay. |
| **8** | `15.40s – 16.35s` | *"Wall Street missed it."* | "Analyst Regret" photo with liquid-glass Bloomberg corner pill. |
| **9** | `16.36s – 17.46s` | *"Here's why."* | Lesson 01 tier-badge card, sliding dynamically into viewport center. |
| **10** | `17.46s – 18.14s` | *"I'm Jae, founder..."* | Full-screen Jae talking head overlay (`jae2.mp4` switch). |
| **10b** | `18.14s – 19.17s` | *"...of Bloom."* | Jae talking head, settling into a portrait card at the bottom-right. |
| **11** | `19.17s – 24.19s` | *"We've taught over 1M teens..."* | Floating gold-bordered Jae portrait. Large cream card counts up: **1,000,000+** Gen-Z Investors. |
| **12** | `24.19s – 27.82s` | *"Today, one of the biggest..."* | High-fidelity NVDA stock card with glow-green sparkline over dark ground. |
| **13** | `27.83s – 36.68s` | *"AMD is up 115%... PLTR down..."* | AMD stock card, PLTR stock card, and side-by-side Divergence column comparison table. |
| **17** | `36.68s – 39.80s` | *"On Wall Street, a stock rips..."* | Widescreen Lisa Su keynote backdrop with three-flip checklist framework. |
| **18** | `39.80s – 43.85s` | *"...numbers beat expectations,"* | Flip 1: Q1 Revenue $10.25B (up 38%) + Data Center (up 57%) tabular tickers. |
| **19** | `43.86s – 48.30s` | *"...the forecast gets bigger,"* | Flip 2: CEO Lisa Su doubles 2030 target (from 18% to 35%) with callout lines. |
| **20** | `48.30s – 53.93s` | *"...and the story changes."* | Flip 3: "Second engine of the AI boom" headline overlay. |
| **21** | `53.93s – 57.04s` | *"Wall Street isn't just buying..."* | "Under the Hood" card detailing training vs. inference market split. |
| **22** | `57.04s – 60.71s` | *"That is where AMD's..."* | Lisa Su photo overlay + giant mechanical WINNER stamp on AMD MI300X. |
| **23** | `60.71s – 76.80s` | *"On Bloom, you can own a slice..."* | **Current Ending:** Single long, 16.09s dark brand card with the white logo and subtitles. |

---

## 5. Platform Research: The Bloom Identity (https://bloomapp.com/)

To align the new outro with Bloom's actual value proposition, we researched the live platform:
* **Target Audience:** Teens, families, young adults, and beginners (aged 13+) learning safely.
* **Core Offerings:**
  * **Fractional Trading:** Zero-commission investing in real stocks, ETFs, and crypto starting at **$1**.
  * **Portfolio Mirroring:** Automatically follow and mirror the portfolios of Wall Street giants and politicians.
  * **Pocket Wealth Manager:** "Bloomie", the 24/7 AI investing buddy that translates complex jargon into simple, everyday lessons.
  * **Bite-Sized Learning:** 300+ interactive modules and over 5,000 gamified lessons updated weekly.
  * **Rewards & Gamification:** Risk-free market practice using "Oinks" (in-app coins) to enter tournaments, climb leaderboards, and unlock real stock rewards inside lootboxes.
  * **Safety & Security:** SIPC insured up to **$500K** with built-in parent control layers.

---

## 6. Proposed Outro Storyboard Rework (Next Session Goal)

The current 16-second single cut is slow and fatiguing for a vertical short. We will break it into a **3-cut dynamic sequence** tied to the same total audio length:

### Cut 23 (60.717s – 66.914s): The Fractional Asset Card
* **VO Script:** *"On Bloom, you can own a slice of AMD, NVIDIA, or any of the Magnificent Seven starting at one dollar—"*
* **Visuals:** Warm dark ink ground (`#0e0905`). A high-fidelity simulated mobile brokerage card slides up dynamically showing custom AMD and NVIDIA stock slices. A prominent top-corner pill reads: `"START WITH $1"`.
* **GSAP Animation:** `snapIn` slide-up of the mobile app layout with standard spring-settled ease.

### Cut 24 (66.914s – 71.702s): "Bloomie" AI Translation
* **VO Script:** *"—and we'll teach you the same earnings framework Wall Street uses, in five-minute lessons."*
* **Visuals:** Floating cards with notebook lines. "Bloomie" (the friendly mascot) appears in a clean gold-rimmed chat bubble. Next to it, a modular checklist counts down `300+ LESSONS` and `EARNINGS FRAMEWORK`.
* **GSAP Animation:** Dialog bubble pops in via scale bounce, followed by modular checklist rows fading in sequentially.

### Cut 25 (71.702s – 76.807s): Play, Earn, and Action CTA
* **VO Script:** *"Comment AMD and I'll send you the full earnings playbook. Get the app."*
* **Visuals:** A treasure chest or lootbox flips open with an in-app "Oinks" coin explosion. A giant centered blue button reveals: `COMMENT "AMD"` or `GET THE APP` with a glowing border.
* **GSAP Animation:** Particle physics for Oinks coins, followed by a dramatic spring-settled bounce for the final button card.

---

## 7. Action Checklist for Next Session

1. **Voiceover Segmentation:**
   * Review the continuous voiceover or timings inside `scripts/amd-vs-nvidia.json`.
   * (If needed, re-generate voiceover tracks if script words are tweaked, but otherwise preserve the continuous `scene-05.mp3`).
2. **HTML Restructuring:**
   * Open [index.html](file:///c:/Users/User/git/bloom-hyperframes/videos/amd-vs-nvidia/index.html).
   * Shorten `#cut-23` to end at `66.914s`.
   * Create two new division containers: `<div id="cut-24">` (`66.914s – 71.702s`) and `<div id="cut-25">` (`71.702s – 76.807s`).
3. **CSS Card & Animation Implementation:**
   * Style the mobile brokerage mockup (fractional shares UI).
   * Style "Bloomie" chat bubbles and Oinks coin assets.
   * Add GSAP timeline tweens for the new elements inside the Act 4 script block.
4. **Validation:**
   * Run the linter: `npx hyperframes lint videos/amd-vs-nvidia`.
   * Generate static frame checks to verify the layout: `npx hyperframes snapshot --at 63.5,69.0,74.0 videos/amd-vs-nvidia`.
