// One-off: remove Act 2 from index.html and wire in the sub-composition. CRLF-aware, strict anchors.
import fs from "node:fs";

const EOL = "\r\n";
const toCRLF = (s) => s.replace(/\r?\n/g, EOL);

let html = fs.readFileSync("index.html", "utf8");
const newCss = toCRLF(fs.readFileSync(".tmp/index-without-act2.css", "utf8"));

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

// 2) Markup -> composition reference (preserve the trailing Act 3 comment).
const act3Comment = '    <!-- ACT 3 — "The Structural Shift" (cuts 17-23) extracted';
const compDiv = toCRLF(
`    <!-- ACT 2 — "The Wall Street Checklist" (cuts 12-16) extracted to compositions/act2-checklist.html -->
    <div id="act2-comp" data-composition-id="act2-checklist" data-composition-src="compositions/act2-checklist.html" data-start="24.19" data-duration="12.494" data-width="1080" data-height="1920" data-track-index="1"></div>

`);
html = replaceOnce("markup", html, '    <div id="cut-12" class="scene bg-paper clip"', act3Comment, compDiv + act3Comment);

// 3) Remove Act 2 path-length var block.
html = replaceOnce("act2-vars", html,
  "    // Act 2 elements" + EOL,
  '    var c13LassoUnified = document.getElementById("c13-lasso-unified");' + EOL, "");

// 4) Remove Act 2 length computations.
html = replaceOnce("act2-lengths", html,
  "    var c12Check1Len = c12Check1.getTotalLength();" + EOL,
  "    var c13LassoUnifiedLen = c13LassoUnified.getTotalLength();" + EOL, "");

// 5) Remove Act 2 starting states.
html = replaceOnce("act2-init", html,
  "    // Act 2 starting states" + EOL,
  '    gsap.set("#c13-lasso-unified", { strokeDasharray: c13LassoUnifiedLen, strokeDashoffset: c13LassoUnifiedLen });' + EOL, "");

// 6) Remove Act 2 tween block.
html = replaceOnce("act2-tweens", html,
  "    // ===== ACT 2 Checklists & Cards (Cuts 12-16) =====",
  '    tl.set("#c16-shake-container", { x: 0 }, 34.20);' + EOL, "");

fs.writeFileSync("index.html", html);
console.log("index.html rewritten:", html.split("\n").length, "lines");
const checks = {
  "no #cut-12 markup": !html.includes('id="cut-12"'),
  "no c16-stamp tween": !html.includes("#c16-stamp"),
  "no c13Check1Len var": !html.includes("c13Check1Len ="),
  "act2 composition wired": html.includes('data-composition-src="compositions/act2-checklist.html"'),
  "act3 composition still wired": html.includes('data-composition-src="compositions/act3-shift.html"'),
  "CUTS still has cut-12 (captions)": html.includes('id: "#cut-12"'),
  "act1 cut-11 still present": html.includes('id="cut-11"'),
  "act1 nvdaSparkLength still present": html.includes("nvdaSparkLength"),
};
for (const [k, v] of Object.entries(checks)) console.log((v ? "  ok  " : "  FAIL") + " " + k);
