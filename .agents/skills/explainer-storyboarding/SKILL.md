---
name: explainer-storyboarding
description: Premium 9:16 vertical video storyboarding protocol. Formats high-conversion financial/tech explainer reels in the clean, technical, editorial, and device-mockup style of Barebones AI.
---

# Protocol: Premium Editorial & SaaS UI Explainer Storyboarding (Barebones AI Style)

## 1. Protocol Overview
This protocol defines a production-grade vertical storyboarding framework designed to produce high-retention, educational financial/tech reels in the distinct visual style of **Barebones AI**. 

It rejects standard flashy, dark, high-saturation, or generic stock-footage-heavy TikTok edits. Instead, it relies on a **premium light-theme engineering grid canvas** combined with **high-fidelity dark-theme device mockups (SaaS UI)**, strict typographic layouts, personal narrator cutouts, and crisp mechanical sound designs.

---

## 2. Barebones AI Style DNA & House Style (Non-Negotiable)

### 2.1 Pacing & Length
* **Tempo:** Fireship-fast. Average shot duration of **1.5s to 2.5s**. No shot longer than **3.5s** unless driven by an active chart draw-on or numbers ticking.
* **Duration:** Standard target is **60s to 90s** (instead of standard 45s) to allow deep, high-value, educational takeaways.

### 2.2 Color Palette (Washed Pastels & Premium Dark SaaS UI)
Color is semantic, technical, and strictly regulated:
* **The Concept Canvas (Light Theme):**
  * Base Background: Clean White `#FFFFFF` or Warm Bone `#FBFBFA`.
  * Grid Overlay: Subtle technical blueprint gridlines in Light Gray `#F0F4F8` / `#E2E8F0`.
  * Primary Dividers / Borders: Crisp `#E2E8F0` or `#EAEAEA` (`1px` width).
  * Soft Semantic Pastels:
    * *Pale Blue* (Neutral/Informational): Background `#E3F2FD` | Text `#0288D1`.
    * *Pale Red* (Risk/Downside/Alerts): Background `#FFEBEE` | Text `#D32F2F`.
    * *Pale Green* (Upside/Growth): Background `#EDF3EC` | Text `#346538`.
* **The Device Viewport (Dark Theme SaaS UI):**
  * Device Screen Background: Dark Slate `#0D0E12` or Deep Charcoal `#0A0A0B`.
  * Highlight Borders: High-impact **Dotted Yellow** `#FFD54F` or `#FFB84D` to draw focus to numbers.
  * Growth Line / Sparklines: Mint Green `#00C853`.
  * Downside Line / Sparklines: Crimson `#FF3B5C`.

### 2.3 Typography & Copy
* **Hero Figures & Display Headers:** Bold geometric Sans-Serif (e.g., `Outfit`, `Inter Tight`, `SF Pro Display`).
* **Subtitles & Badges:** Small caps with wide tracking (`letter-spacing: 0.05em`), typically styled in pale blue/gray above headers to establish strict hierarchy.
* **Monospace Elements:** Monospace for stock tickers, mathematical equations, and cash stats (e.g., `JetBrains Mono`, `Geist Mono`).
* **Tone:** Highly confident, slightly irreverent, authoritative finance-analyst voice. No introductory fluff like "let's dive in" or "what if I told you." Get straight to the shock-hook.

### 2.4 Motion & Audio Architecture
* **Motion Easing:** Snappy with tiny overshoots (`cubic-bezier(0.22, 1, 0.36, 1)` / Out-Expo feel). 
* **Transitions:** No fading. Cards scale-in with overshoot, lists stagger-cascade (`calc(var(--index) * 80ms)`), and line charts draw on as SVG path strokes.
* **Camera / Device Framing:** High-fidelity iPhone frames rotating, scaling, or sliding in. Dotted yellow box outlines flash onto stats to direct eyes.
* **Credibility Inset (The Jae Inset Rule):** Just like in Barebones AI, the founder "Jae" appears on-screen for certain parts of the video for a short time, ALWAYS during the initial hook (the first 0–5 seconds). He can be displayed either full-screen (talking directly to the camera with the light blueprint grid background slightly faded behind him) or inside a large, high-fidelity circular webcam frame that dominates the early frames to build instant credibility. For the remainder of the video, he transitions into a smaller floating webcam cutout in the corner or disappears completely to allow the technical grid layout and device screens to dominate the space.
* **Audio Cues:** Crisp, mechanical sound effects. 
  * `(analog click)`: For card reveals or menu selections.
  * `(paper rustle)`: For financial statement or tax document transitions.
  * `(digital beep)` or `(mouse click)`: For high-tech, digital callouts.
  * `(music swell)`: For key pivot points.

### 2.5 Safe Zones
* **Safe Zone Rule:** Keep all critical text, badges, and charts **&ge;150px from top** and **&ge;260px from bottom** to prevent collision with platform UI overlaps (caption, profile overlays).

---

## 3. The 4-Pass Storyboard Process

When generating a storyboard, execute the following four passes in complete, exhaustive detail:

### Pass 1: Editorial Spine
Define the core hooks and structure:
* **Hook (0-3s):** One sentence that stops the scroll. A high-shock claim, a staggering number, or a logical contradiction. **Never a question.**
* **Thesis:** The single main takeaway in &le;12 words.
* **Beat Sheet:** 6 to 10 distinct logical beats from the hook to the payoff. The final beat must cleanly close the loop opened by the hook.

### Pass 2: Shot List
A chronological list of frames. Total time must hit the target duration &plusmn;2 seconds. Every field must be completed in full (no blanks, no "TBD"):

```
SHOT 0X | 00:00–00:00 | Duration: 0.0s
PURPOSE: [One line explaining what this shot does for the argument]
CANVAS LAYOUT: [Whether it is 'Light Blueprint Grid' or 'Dark Device Mockup UI', color schemes used]
FRAME VISUALS: [Detailed description of what is visible: cards, icons, charts, highlighting, webcam insets, etc. Present tense, max 40 words]
ON-SCREEN TEXT: ["Exact text in quotes" | Position: upper-third / center / lower-third]
NARRATION (VO): "Exact words spoken by the narrator."
SFX: [analog click / paper rustle / digital beep / cash register / none]
MOTION: [The exact motion: card-scale-in, list-stagger, chart-draw, yellow-box-flash, iPhone-push-in, etc.]
```

### Pass 3: After Effects & HyperFrames Build Notes
Add detailed instructions for the precomp or HyperFrames build structure (using GSAP timelines or CSS animations) so the composition can be compiled immediately without guessing:

```
AE & HYPERFRAMES BUILD NOTES — Shot 0X
- Composition: 1080×1920 (9:16), 30fps, duration matches shot.
- Layout Class/Structure: [e.g., .technical-grid-bg / .card-stack / .device-viewport]
- Key DOM / Layer Assets: [e.g., SVG path for chart line, webcam rounded crop, custom yellow border]
- Timing / Timeline Animation:
  - [Element / Layer]: [Property] from [Start Value] to [End Value] between [Start Time] and [End Time] using [Easing Curve / GSAP Easing]
- Custom Expressions / Scripts: [e.g., posterizeTime(24) on cash counters, scale overshoot expressions, SVG draw-on triggers]
- Reusable Snippets / Templates: [e.g., template_grid.html, template_iphone.html, sparkline_template.json]
```

### Pass 4: Production Package
Compile the final assets:
* **Clean Narration Script:** A continuous read with breath/pause marks denoted as `[/]`.
* **On-Screen Text Dump:** Chronological copy list for quick copy-pasting.
* **SFX Cue Sheet:** Timestamped listing of all audio triggers.
* **Music Brief:** Style, BPM, energy curve, drop points.
* **Instagram/Social Caption:** Caption within 220 characters &plusmn; 5-8 relevant hashtags.
* **A/B Hook Variants:** 3 alternative scroll-stopping hooks for thumbnail A/B testing.

---

## 4. Absolute Hard Rules
1. **Never Silent:** Every frame must contain either voiceover (Narration) or a distinct, high-impact sound cue. No awkward silent voids.
2. **Deterministic & Animateable:** Numbers must never be static. They must count up (`linear` or `expoOut` easing), and charts must draw on using path stroke transitions.
3. **Strict Citation:** Every empirical claim with a number must have a source cited in a footer notation of the storyboard: `Source: [Entity, Date]`.
4. **No defamation:** Never use actual corporate tickers in a defamatory framing.
5. **No Placeholders:** All copy, numbers, and stats must be fully researched and finalized.

---

## 5. Reference Storyboard Example
Below is an example of an elite storyboard generated under this protocol:

### Topic Line
**The Dividend Illusion: Why High-Dividend Portfolios Are a Secret Tax Trap.**

### Pass 1 — Editorial Spine
* **Hook (0-3s):** Dividend stocks are a legal tax trap designed to slowly drain your net worth under the guise of free passive income.
* **Thesis:** Dividends are forced capital liquidations that trigger mandatory tax drags.
* **Beat Sheet:**
  1. *Hook:* High-dividend stocks are a tax trap.
  2. *Concept:* Beginners think dividends are free interest on top of stock value.
  3. *Mechanism:* On the ex-dividend date, the stock exchange cuts the share price down by the exact dividend amount.
  4. *Example:* A $100 stock paying $5 becomes a $95 stock + $5 cash.
  5. *Tax Trap:* You are forced to pay immediate capital gains taxes on that $5 cash.
  6. *Drag:* Manually selling 5% of your shares is identical, except you get hit with taxes you didn't choose.
  7. *Resolution:* Growth companies reinvesting cash grow faster and defer taxes infinitely.
  8. *CTA:* Barebones AI scans cashflow and tax drag to build optimized portfolios.

---

### Pass 2 & 3 — Shot List & Build Notes

#### SHOT 01 | 00:00–00:03 | Duration: 3.0s
* **PURPOSE:** Hook the viewer by attacking passive income myths.
* **CANVAS LAYOUT:** Light Blueprint Grid.
* **FRAME VISUALS:** Minimalist grid lines in light gray. A central white card labeled "DIVIDEND STOCKS" with a soft blue badge above it reading "INVESTING TRAPS". A bold red diagonal stamp reads "TAX TRAP". Floating circular narrator webcam in top left.
* **ON-SCREEN TEXT:** "DIVIDEND STOCKS ARE A TAX TRAP" | Position: Center
* **NARRATION (VO):** "Most retail investors are completely blind to the fact that dividend stocks are a legal tax trap."
* **SFX:** (analog click) on the red stamp appearance.
* **MOTION:** Central card scales up with a tiny overshoot (`0.9` to `1.0` scale). The red stamp slams down `0.5s` later. Webcam has a subtle hover sway.

```
AE & HYPERFRAMES BUILD NOTES — Shot 01
- Composition: 1080×1920, 30fps, 3s duration.
- Layout Class/Structure: .technical-grid-bg with centered .callout-card
- Key DOM / Layer Assets: SVG path for red stamp outline, webcam circular container
- Timing / Timeline Animation:
  - .callout-card: transform: scale from 0 to 1, frames 0-15, ease: cubic-bezier(0.22, 1, 0.36, 1)
  - .red-stamp: opacity from 0 to 1, transform: scale from 2 to 1, frames 15-25, ease: cubic-bezier(0.25, 0.46, 0.45, 0.94)
- Custom Expressions / Scripts:
  - wiggler(2, 5) on webcam crop container to add micro-movements.
```

---

#### SHOT 02 | 00:03–00:06 | Duration: 3.0s
* **PURPOSE:** Illustrate the ex-dividend date pricing shift.
* **CANVAS LAYOUT:** Dark Device Mockup UI (iPhone Screen).
* **FRAME VISUALS:** iPhone frame sliding in from bottom. On screen, a clean stock chart of a mock ticker "DIVD". The price line is at $100, then splits at a vertical dashed yellow line labeled "EX-DIVIDEND". The chart line drops to $95, and a green highlight box shows "+$5 CASH".
* **ON-SCREEN TEXT:** "EX-DIVIDEND DATE ADJUSTMENT" | Position: Upper-third
* **NARRATION (VO):** "Everyone loves seeing that free dividend cash hit their account, but they have no idea that the stock exchange literally steals that exact amount from their stock price."
* **SFX:** (analog click) when the iPhone slides in; (digital beep) when the yellow dashed line flashes.
* **MOTION:** iPhone slides in from bottom (`translateY(100%)` to `0`). Line chart draws on from left to right. Yellow dashed line flashes.

```
AE & HYPERFRAMES BUILD NOTES — Shot 02
- Composition: 1080×1920, 30fps, 3s duration.
- Layout Class/Structure: .device-viewport with nested .stock-chart-svg
- Key DOM / Layer Assets: SVG chart stroke path, dashed yellow separator line
- Timing / Timeline Animation:
  - .device-viewport: translateY from 1920px to 0, frames 0-20, ease: Out-Expo
  - .stock-chart-stroke: stroke-dashoffset from length to 0, frames 20-75, ease: linear
  - .yellow-dashed-line: stroke-dashoffset animate, frames 45-60, ease: cubic-bezier(0.22, 1, 0.36, 1)
```

---

### Pass 4 — Production Package

#### Narration Script (Clean)
Most retail investors are completely blind to the fact that dividend stocks are a legal tax trap. [/] Everyone loves seeing that free dividend cash hit their account, but they have no idea that the stock exchange literally steals that exact amount from their stock price. [/] On the ex-dividend date, a hundred dollar stock instantly cuts to ninety-five dollars, while handing you a five-dollar taxable payout. [/] Mathematically, this is identical to selling five percent of your stock, except you didn't choose to sell, you just got hit with a forced tax drag. [/] Stop chasing fake passive income. [/] Barebones AI scans cash flows and eliminates hidden tax drags in under sixty seconds. [/] Comment "TRAP" to test it for free.

#### On-screen Text Dump
* INVESTING TRAPS
* DIVIDEND STOCKS ARE A TAX TRAP
* EX-DIVIDEND DATE ADJUSTMENT
* $100 SHARE PRICE
* $95 SHARE PRICE + $5 FORCED CASH
* MANDATORY TAX DRAG (15%-20%)
* STOP CHASING FAKE PASSIVE INCOME
* BAREBONES AI PORTFOLIO OPTIMIZER
* COMMENT "TRAP" TO ACCESS

#### SFX Cue Sheet
* `00:00.5` - (analog click) - Stamp slam down.
* `00:03.2` - (analog click) - iPhone slide entrance.
* `00:04.8` - (digital beep) - Yellow line flash.
* `00:07.5` - (paper rustle) - Shift to text math statement.
* `00:10.8` - (music swell) - CTA transition.

#### Music Brief
Upbeat, retro synthwave track. Fast-paced, driving kick drum at 122 BPM. Begins low and swells at 00:10.8 during the main product resolution CTA.

#### Caption
Dividends aren't free money—they are forced liquidations with a tax penalty. 💸 Stop letting hidden tax drag eat your compounding gains. We built an AI to audit your portfolio in 60s.

#investingtricks #dividendinvesting #financialliteracy #portfoliomanagement #passiveincomeexposed #barebonesai

#### Hook Variants
1. "Dividends are a legal scam designed to trigger taxes you never agreed to."
2. "Your favorite dividend stocks are secretly stealing five percent of your equity every quarter."
3. "Stop buying high-dividend yields. Wall Street is using them as a tax drag shell game."

#### Sources / Disclaimers
* *Source:* SEC Investor Bulletin on Dividends and Ex-dates (December 2024).
* *Disclaimer:* Not financial advice. Illustrative calculations assume standard 15% qualified dividend tax rate.
