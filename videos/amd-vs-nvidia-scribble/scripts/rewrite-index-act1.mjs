// One-off: remove Act 1 from index.html and wire in the sub-composition. CRLF-aware, strict anchors.
// After this, index.html is a thin orchestrator: 3 sub-composition refs + global audio + captions.
import fs from "node:fs";

const EOL = "\r\n";
const toCRLF = (s) => s.replace(/\r?\n/g, EOL);

let html = fs.readFileSync("index.html", "utf8");
const newCss = toCRLF(fs.readFileSync(".tmp/index-without-act1.css", "utf8"));

function replaceOnce(label, str, startAnchor, endAnchorInclusive, replacement) {
  const i = str.indexOf(startAnchor);
  if (i === -1) throw new Error(`[${label}] start anchor not found`);
  if (str.indexOf(startAnchor, i + 1) !== -1) throw new Error(`[${label}] start anchor not unique`);
  const j = str.indexOf(endAnchorInclusive, i);
  if (j === -1) throw new Error(`[${label}] end anchor not found after start`);
  return str.slice(0, i) + replacement + str.slice(j + endAnchorInclusive.length);
}

// 1) CSS
html = replaceOnce("css", html, "<style>", "</style>", "<style>" + EOL + newCss + EOL + "  </style>");

// 2) Markup: cut-0a .. (stale ACT2 banner comments) -> act1 composition reference.
const act2Comment = '    <!-- ACT 2 — "The Wall Street Checklist" (cuts 12-16) extracted';
const compDiv = toCRLF(
`    <!-- ACT 1 — "The Hook" (cuts 0a-11 + Jae overlay + grid transition) extracted to compositions/act1-hook.html -->
    <div id="act1-comp" data-composition-id="act1-hook" data-composition-src="compositions/act1-hook.html" data-start="0" data-duration="24.190" data-width="1080" data-height="1920" data-track-index="1"></div>

`);
html = replaceOnce("markup", html, '    <div id="cut-0a" class="scene bg-blue clip"', act2Comment, compDiv + act2Comment);

// 3) Remove the Jae overlay wrapper div (keep #jae-audio which follows).
html = replaceOnce("jae-overlay", html,
  "    <!-- Jae Talking Head Overlay", '    <audio id="jae-audio"', '    <audio id="jae-audio"');

// 4) Remove the grid pixelate overlay div (keep #caption-stage which follows).
html = replaceOnce("grid-overlay", html,
  "    <!-- Grid Pixelate Wipe Transition Overlay -->", '    <div id="caption-stage">', '    <div id="caption-stage">');

// 5) Slim the setup IIFE down to just the caption-stage overflow allowance.
const newIife = toCRLF(
`    // Allow caption stage overflow to satisfy the linter's layout inspector
    (function () {
      var captionStage = document.getElementById("caption-stage");
      if (captionStage) {
        captionStage.setAttribute("data-layout-allow-overflow", "true");
      }
    })();`);
html = replaceOnce("iife", html,
  "    // Initialize Grid Pixelate Wipe Cells programmatically",
  "    })();", newIife);

// 6) Remove Act 1 path-length setup (vars + lengths + starting states).
html = replaceOnce("act1-paths", html,
  "    // Dynamically compute exact path lengths" + EOL,
  '    gsap.set("#c5-saas-spark", { strokeDasharray: c5SaasSparkLength, strokeDashoffset: c5SaasSparkLength });' + EOL, "");

// 7) Remove the cut visibility/drift loop + hand-off (no root cuts remain).
html = replaceOnce("vis-loop", html,
  "    // Acts 2 & 3 live in sub-compositions",
  "      { display: \"none\", opacity: 0 }, 24.19);" + EOL, "");

// 8) Remove the Act 1 tween block (Jae morph, grid wipe, cuts 1-11) — keep the caption-stage init above it.
html = replaceOnce("act1-tweens", html,
  "    // Jae talking head video entrance" + EOL,
  "      23.25" + EOL + "    );" + EOL, "");

fs.writeFileSync("index.html", html);
console.log("index.html rewritten:", html.split("\n").length, "lines");
const checks = {
  "no #cut-0a markup": !html.includes('id="cut-0a"'),
  "no jae-overlay-wrapper": !html.includes('id="jae-overlay-wrapper"'),
  "no grid-pixelate-overlay div": !html.includes('id="grid-pixelate-overlay"'),
  "no jae morph tween": !html.includes("#jae-overlay-wrapper"),
  "no nvda path setup": !html.includes("nvdaSparkLength"),
  "no visibility loop": !html.includes("EXTRACTED_IDS"),
  "act1 composition wired": html.includes('data-composition-src="compositions/act1-hook.html"'),
  "act2 still wired": html.includes('data-composition-src="compositions/act2-checklist.html"'),
  "act3 still wired": html.includes('data-composition-src="compositions/act3-shift.html"'),
  "jae-audio kept": html.includes('id="jae-audio"'),
  "caption-stage kept": html.includes('id="caption-stage"'),
  "caption-stage init kept": html.includes('tl.set("#caption-stage", { display: "flex"'),
  "grain kept": html.includes('id="grain"'),
  "CUTS table kept": html.includes('id: "#cut-0a"') && html.includes('id: "#cut-23"'),
  "WORDS kept": html.includes("var WORDS = ["),
};
for (const [k, v] of Object.entries(checks)) console.log((v ? "  ok  " : "  FAIL") + " " + k);
