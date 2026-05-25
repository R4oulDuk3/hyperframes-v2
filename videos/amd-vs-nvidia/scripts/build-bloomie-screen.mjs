// One-off: rebuild cut-11 stage-2 as a full-bleed dark "Bloomie" chat screen matching the mockup.
// Operates line-by-line (EOL-safe). Replaces: (1) the #c11-stage2 CSS block, (2) the #c11-stage2
// markup (moved out of .c11-screen-body to be a direct child of .c11-screen), and (3) adds
// position:relative to .c11-screen. Animations are updated separately.
import fs from "node:fs";

const F = "compositions/act1-hook.html";
let raw = fs.readFileSync(F, "utf8");
const EOL = raw.includes("\r\n") ? "\r\n" : "\n";
let lines = raw.split(/\r?\n/);

const findExact = (txt) => {
  const i = lines.findIndex((l) => l.trim() === txt);
  if (i === -1) throw new Error("anchor not found: " + txt);
  return i;
};
const findFrom = (txt, from) => {
  for (let i = from; i < lines.length; i++) if (lines[i].trim() === txt) return i;
  throw new Error("anchor not found from " + from + ": " + txt);
};

// ---------- (1) CSS ----------
const C = '[data-composition-id="act1-hook"] #cut-11 ';
const cssStart = lines.findIndex((l) => l.trim() === C + "#c11-stage2 {");
const cssEnd = lines.findIndex((l) => l.trim() === '[data-composition-id="act1-hook"] #cut-5 .c5-spotlight {');
if (cssStart === -1 || cssEnd === -1 || cssEnd < cssStart) throw new Error("css anchors bad: " + cssStart + "/" + cssEnd);

const css = `    ${C}#c11-stage2 {
      position: absolute;
      inset: 0;
      margin: -64px -40px -44px -40px;   /* break out of .c11-screen padding to full-bleed */
      border-radius: 64px;
      overflow: hidden;
      background: #0b0c10;
      display: flex;
      flex-direction: column;
      opacity: 0;
      z-index: 10;
    }
    ${C}.bl-glow {
      position: absolute; top: 0; left: 0; right: 0; height: 360px;
      background:
        radial-gradient(120% 80% at 18% 0%, rgba(124,77,255,0.55) 0%, rgba(124,77,255,0) 60%),
        radial-gradient(120% 80% at 55% 0%, rgba(0,180,120,0.45) 0%, rgba(0,180,120,0) 55%),
        radial-gradient(120% 80% at 92% 0%, rgba(255,70,90,0.45) 0%, rgba(255,70,90,0) 60%);
      filter: blur(24px); opacity: 0.85; pointer-events: none;
    }
    ${C}.bl-statusbar {
      position: relative; z-index: 2;
      display: flex; align-items: center; justify-content: space-between;
      padding: 70px 46px 0;
      font-family: "Inter", system-ui, sans-serif; font-weight: 600; font-size: 24px; color: #fff;
    }
    ${C}.bl-status-icons { display: flex; align-items: center; gap: 9px; }
    ${C}.bl-status-icons svg { display: block; }
    ${C}.bl-header {
      position: relative; z-index: 2;
      display: flex; align-items: center; justify-content: center;
      padding: 26px 24px 18px; min-height: 60px;
    }
    ${C}.bl-back {
      position: absolute; left: 30px; top: 50%; transform: translateY(-50%);
      width: 58px; height: 58px; border-radius: 50%;
      background: #1658FF; color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-size: 34px; font-weight: 700; line-height: 1; padding-bottom: 4px;
    }
    ${C}.bl-title {
      font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 30px; color: #fff;
      letter-spacing: -0.01em;
    }
    ${C}.bl-body {
      position: relative; z-index: 2; flex: 1;
      padding: 4px 30px 0; display: flex; flex-direction: column; gap: 22px; overflow: hidden;
    }
    ${C}.bl-userbubble {
      align-self: flex-end; max-width: 80%;
      background: #1e7d3c; color: #fff;
      font-family: "Inter", sans-serif; font-weight: 500; font-size: 22px; line-height: 1.4;
      padding: 16px 22px; border-radius: 24px; border-bottom-right-radius: 7px;
      box-shadow: 0 8px 22px rgba(30,125,60,0.3);
    }
    ${C}.bl-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 26px; padding: 24px 22px 20px;
      display: flex; flex-direction: column; gap: 14px;
    }
    ${C}.bl-card-title {
      font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 26px; color: #F5F1EC;
    }
    ${C}.bl-chart { width: 100%; }
    ${C}.bl-chart svg { width: 100%; height: auto; display: block; overflow: visible; }
    ${C}.bl-chart-path { fill: none; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    ${C}.bl-legend {
      display: flex; gap: 26px; flex-wrap: wrap;
      font-family: "Inter", sans-serif; font-size: 17px; color: rgba(245,241,236,0.65);
    }
    ${C}.bl-leg { display: flex; align-items: center; gap: 8px; }
    ${C}.bl-leg i { width: 11px; height: 11px; border-radius: 3px; flex-shrink: 0; }
    ${C}.bl-leg b { font-weight: 700; color: #35d07f; }
    ${C}.bl-stocks { display: flex; flex-direction: column; }
    ${C}.bl-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 4px; border-top: 1px solid rgba(255,255,255,0.07);
    }
    ${C}.bl-row:first-child { border-top: none; }
    ${C}.bl-row-l { display: flex; align-items: center; gap: 16px; }
    ${C}.bl-logo {
      width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0;
      background: #fff; display: flex; align-items: center; justify-content: center; overflow: hidden;
    }
    ${C}.bl-logo img { width: 38px; height: 38px; object-fit: contain; }
    ${C}.bl-tick { display: flex; flex-direction: column; gap: 3px; }
    ${C}.bl-tick-sym { font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 24px; color: #fff; }
    ${C}.bl-tick-perf { font-family: "Inter", sans-serif; font-weight: 500; font-size: 16px; color: #35d07f; }
    ${C}.bl-row-r { display: flex; align-items: center; gap: 14px; }
    ${C}.bl-alloc { font-family: "Inter Tight", sans-serif; font-weight: 600; font-size: 20px; color: rgba(245,241,236,0.85); }
    ${C}.bl-ring { width: 40px; height: 40px; transform: rotate(-90deg); }
    ${C}.bl-ring-bg { fill: none; stroke: rgba(255,255,255,0.12); stroke-width: 3.4; }
    ${C}.bl-ring-fill { fill: none; stroke-width: 3.4; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 100; }
    ${C}.bl-inputbar {
      position: relative; z-index: 2; margin: 14px 30px 30px;
      display: flex; align-items: center; gap: 12px;
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.10);
      border-radius: 999px; padding: 20px 26px;
      font-family: "Inter", sans-serif; font-size: 21px; color: rgba(245,241,236,0.5);
    }
    ${C}.bl-inputbar .bl-spark { color: #7c4dff; font-size: 22px; }
`;

lines.splice(cssStart, cssEnd - cssStart, ...css.split("\n"));
// recompute after splice
raw = lines.join(EOL);
lines = raw.split(/\r?\n/);

// ---------- (3) .c11-screen position:relative ----------
const screenRule = lines.findIndex((l) => l.trim() === C + ".c11-screen {");
if (screenRule === -1) throw new Error("c11-screen rule not found");
lines.splice(screenRule + 1, 0, "      position: relative;");
raw = lines.join(EOL);
lines = raw.split(/\r?\n/);

// ---------- (2) Markup ----------
const stocks = [
  { sym: "MSFT", perf: "137.79", img: "MSFT.png", color: "#4f8ef7" },
  { sym: "GOOG", perf: "229.97", img: "GOOGL.png", color: "#34a853" },
  { sym: "AAPL", perf: "369.37", img: "AAPL.png", color: "#c9ccce" },
  { sym: "AMZN", perf: "40.67", img: "AMZN.png", color: "#ff9900" },
];
const rowMarkup = stocks.map((s, i) => `                  <div class="bl-row">
                    <div class="bl-row-l">
                      <div class="bl-logo"><img src="../assets/${s.img}" alt="${s.sym}"></div>
                      <div class="bl-tick">
                        <span class="bl-tick-sym">${s.sym}</span>
                        <span class="bl-tick-perf">&#8593; ${s.perf}% past 5Y</span>
                      </div>
                    </div>
                    <div class="bl-row-r">
                      <span class="bl-alloc">20%</span>
                      <svg class="bl-ring" viewBox="0 0 36 36">
                        <path class="bl-ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path class="bl-ring-fill" id="c11-ring-${i + 1}" style="stroke:${s.color}" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                    </div>
                  </div>`).join("\n");

const markup = `              </div>

              <!-- Stage 2: Bloomie AI chat (full-bleed dark Bloomie screen) -->
              <div id="c11-stage2">
                <div class="bl-glow"></div>
                <div class="bl-statusbar">
                  <span>9:47</span>
                  <span class="bl-status-icons">
                    <svg width="26" height="16" viewBox="0 0 26 16"><rect x="0" y="9" width="4" height="7" rx="1" fill="#fff"/><rect x="6" y="6" width="4" height="10" rx="1" fill="#fff"/><rect x="12" y="3" width="4" height="13" rx="1" fill="#fff"/><rect x="18" y="0" width="4" height="16" rx="1" fill="#fff"/></svg>
                    <svg width="22" height="16" viewBox="0 0 22 16"><path d="M11 3.5c3 0 5.7 1.1 7.7 3l-2 2c-1.5-1.4-3.5-2.2-5.7-2.2S6.8 7.1 5.3 8.5l-2-2C5.3 4.6 8 3.5 11 3.5z" fill="#fff"/><circle cx="11" cy="12.5" r="2.4" fill="#fff"/></svg>
                    <svg width="30" height="16" viewBox="0 0 30 16"><rect x="0.5" y="1.5" width="25" height="13" rx="3.5" fill="none" stroke="#fff" stroke-opacity="0.6"/><rect x="2.5" y="3.5" width="19" height="9" rx="1.5" fill="#fff"/><rect x="27" y="5" width="2.5" height="6" rx="1.2" fill="#fff" fill-opacity="0.6"/></svg>
                  </span>
                </div>
                <div class="bl-header">
                  <div class="bl-back">&#8249;</div>
                  <div class="bl-title">Bloomie</div>
                </div>
                <div class="bl-body">
                  <div class="bl-userbubble" id="c11-user-bubble">Build me a beginner-friendly tech portfolio</div>
                  <div class="bl-card" id="c11-card">
                    <div class="bl-card-title">Chill Tech Starter Pack</div>
                    <div class="bl-chart">
                      <svg viewBox="0 0 460 180" fill="none">
                        <path class="bl-chart-path" id="c11-chart-sp" d="M 12 162 C 110 156, 220 148, 330 130 S 410 110, 448 96" stroke="#3b82f6" />
                        <path class="bl-chart-path" id="c11-chart-cc" d="M 12 158 C 90 150, 150 128, 210 118 S 330 76, 448 22" stroke="#8b5cf6" />
                      </svg>
                    </div>
                    <div class="bl-legend">
                      <span class="bl-leg"><i style="background:#8b5cf6"></i>CC Playlist (5Y) <b>+238.42%</b></span>
                      <span class="bl-leg"><i style="background:#3b82f6"></i>S&amp;P 500 (5Y) <b>+96.18%</b></span>
                    </div>
                  </div>
                  <div class="bl-stocks" id="c11-stocks">
${rowMarkup}
                  </div>
                </div>
                <div class="bl-inputbar"><span class="bl-spark">&#10022;</span><span>Ask Bloomie anything&#8230;</span></div>
              </div>`;

const idxStageComment = findExact("<!-- Stage 2: AI chat (hidden until transition) -->");
const idxFreePill = findExact('<div class="c11-free-pill" id="c11FreePill">FREE FOREVER</div>');
const idxStage2Close = idxFreePill + 1; // the </div> closing #c11-stage2
const idxBodyClose = findFrom("</div>", idxStage2Close + 1); // .c11-screen-body close
lines.splice(idxStageComment, idxBodyClose - idxStageComment + 1, ...markup.split("\n"));

fs.writeFileSync(F, lines.join(EOL));
console.log("Rebuilt cut-11 stage-2. CSS rule replaced, markup moved out of screen-body, screen set relative.");
console.log("New animation ids: #c11-user-bubble, #c11-card, #c11-chart-sp, #c11-chart-cc, #c11-ring-1..4, .bl-row, .bl-inputbar");
