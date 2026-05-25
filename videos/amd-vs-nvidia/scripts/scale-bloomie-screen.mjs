// One-off: scale up the Bloomie cut-11 screen — bigger type/sizes, fix status-bar clipping,
// and make the stock list fill the vertical space (remove the void above the input bar).
import fs from "node:fs";

const F = "compositions/act1-hook.html";
let raw = fs.readFileSync(F, "utf8");
const EOL = raw.includes("\r\n") ? "\r\n" : "\n";
let lines = raw.split(/\r?\n/);

const C = '[data-composition-id="act1-hook"] #cut-11 ';
const startIdx = lines.findIndex((l) => l.trim() === C + "#c11-stage2 {");
const endIdx = lines.findIndex((l) => l.trim() === '[data-composition-id="act1-hook"] #cut-5 .c5-spotlight {');
if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) throw new Error("anchors bad: " + startIdx + "/" + endIdx);

const css = `    ${C}#c11-stage2 {
      position: absolute;
      inset: 0;
      margin: -64px -40px -44px -40px;
      border-radius: 64px;
      overflow: hidden;
      background: #0b0c10;
      display: flex;
      flex-direction: column;
      opacity: 0;
      z-index: 10;
    }
    ${C}.bl-glow {
      position: absolute; top: 0; left: 0; right: 0; height: 440px;
      background:
        radial-gradient(120% 80% at 18% 0%, rgba(124,77,255,0.6) 0%, rgba(124,77,255,0) 60%),
        radial-gradient(120% 80% at 55% 0%, rgba(0,190,130,0.5) 0%, rgba(0,190,130,0) 55%),
        radial-gradient(120% 80% at 92% 0%, rgba(255,70,90,0.5) 0%, rgba(255,70,90,0) 60%);
      filter: blur(26px); opacity: 0.9; pointer-events: none;
    }
    ${C}.bl-statusbar {
      position: relative; z-index: 2;
      display: flex; align-items: center; justify-content: space-between;
      padding: 92px 72px 0;
      font-family: "Inter", system-ui, sans-serif; font-weight: 600; font-size: 32px; color: #fff;
    }
    ${C}.bl-status-icons { display: flex; align-items: center; gap: 12px; }
    ${C}.bl-status-icons svg { display: block; transform: scale(1.25); transform-origin: center; }
    ${C}.bl-header {
      position: relative; z-index: 2;
      display: flex; align-items: center; justify-content: center;
      padding: 30px 24px 24px; min-height: 76px;
    }
    ${C}.bl-back {
      position: absolute; left: 40px; top: 50%; transform: translateY(-50%);
      width: 72px; height: 72px; border-radius: 50%;
      background: #1658FF; color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-size: 46px; font-weight: 700; line-height: 1; padding-bottom: 6px;
    }
    ${C}.bl-title {
      font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 44px; color: #fff;
      letter-spacing: -0.01em;
    }
    ${C}.bl-body {
      position: relative; z-index: 2; flex: 1;
      padding: 12px 38px 0; display: flex; flex-direction: column; gap: 30px; overflow: hidden;
    }
    ${C}.bl-userbubble {
      align-self: flex-end; max-width: 82%;
      background: #1e7d3c; color: #fff;
      font-family: "Inter", sans-serif; font-weight: 500; font-size: 30px; line-height: 1.4;
      padding: 22px 30px; border-radius: 30px; border-bottom-right-radius: 9px;
      box-shadow: 0 10px 26px rgba(30,125,60,0.32);
    }
    ${C}.bl-card {
      background: rgba(255,255,255,0.045);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 32px; padding: 32px 30px 28px;
      display: flex; flex-direction: column; gap: 22px;
    }
    ${C}.bl-card-title {
      font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 38px; color: #F5F1EC;
    }
    ${C}.bl-chart { width: 100%; }
    ${C}.bl-chart svg { width: 100%; height: 280px; display: block; overflow: visible; }
    ${C}.bl-chart-path { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    ${C}.bl-legend {
      display: flex; gap: 34px; flex-wrap: wrap;
      font-family: "Inter", sans-serif; font-size: 23px; color: rgba(245,241,236,0.7);
    }
    ${C}.bl-leg { display: flex; align-items: center; gap: 10px; }
    ${C}.bl-leg i { width: 15px; height: 15px; border-radius: 4px; flex-shrink: 0; }
    ${C}.bl-leg b { font-weight: 700; color: #35d07f; }
    ${C}.bl-stocks { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; }
    ${C}.bl-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 6px; border-top: 1px solid rgba(255,255,255,0.08);
    }
    ${C}.bl-row:first-child { border-top: none; }
    ${C}.bl-row-l { display: flex; align-items: center; gap: 20px; }
    ${C}.bl-logo {
      width: 80px; height: 80px; border-radius: 50%; flex-shrink: 0;
      background: #fff; display: flex; align-items: center; justify-content: center; overflow: hidden;
    }
    ${C}.bl-logo img { width: 54px; height: 54px; object-fit: contain; }
    ${C}.bl-tick { display: flex; flex-direction: column; gap: 5px; }
    ${C}.bl-tick-sym { font-family: "Inter Tight", sans-serif; font-weight: 700; font-size: 36px; color: #fff; }
    ${C}.bl-tick-perf { font-family: "Inter", sans-serif; font-weight: 500; font-size: 25px; color: #35d07f; }
    ${C}.bl-row-r { display: flex; align-items: center; gap: 18px; }
    ${C}.bl-alloc { font-family: "Inter Tight", sans-serif; font-weight: 600; font-size: 30px; color: rgba(245,241,236,0.9); }
    ${C}.bl-ring { width: 58px; height: 58px; transform: rotate(-90deg); }
    ${C}.bl-ring-bg { fill: none; stroke: rgba(255,255,255,0.14); stroke-width: 3.2; }
    ${C}.bl-ring-fill { fill: none; stroke-width: 3.2; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 100; }
    ${C}.bl-inputbar {
      position: relative; z-index: 2; margin: 16px 38px 44px;
      display: flex; align-items: center; gap: 14px;
      background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
      border-radius: 999px; padding: 28px 34px;
      font-family: "Inter", sans-serif; font-size: 28px; color: rgba(245,241,236,0.55);
    }
    ${C}.bl-inputbar .bl-spark { color: #7c4dff; font-size: 28px; }
`;

lines.splice(startIdx, endIdx - startIdx, ...css.split("\n"));
fs.writeFileSync(F, lines.join(EOL));
console.log("Scaled Bloomie CSS rewritten (" + css.split("\n").length + " lines).");
