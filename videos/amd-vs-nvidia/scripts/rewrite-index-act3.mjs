// One-off: remove Act 3 from index.html and wire in the sub-composition.
// Strict: every anchor must match exactly once or the script aborts (no silent corruption).
import fs from "node:fs";

const EOL = "\r\n"; // index.html uses CRLF
const toCRLF = (s) => s.replace(/\r?\n/g, EOL);

let html = fs.readFileSync("index.html", "utf8");
const newCss = toCRLF(fs.readFileSync(".tmp/index-without-act3.css", "utf8"));

function replaceOnce(label, str, startAnchor, endAnchorInclusive, replacement) {
  const i = str.indexOf(startAnchor);
  if (i === -1) throw new Error(`[${label}] start anchor not found`);
  if (str.indexOf(startAnchor, i + 1) !== -1) throw new Error(`[${label}] start anchor not unique`);
  const j = str.indexOf(endAnchorInclusive, i);
  if (j === -1) throw new Error(`[${label}] end anchor not found after start`);
  const end = j + endAnchorInclusive.length;
  return str.slice(0, i) + replacement + str.slice(end);
}

// 1) Swap the entire <style> body for the act3-stripped CSS.
html = replaceOnce("css", html, "<style>", "</style>",
  "<style>" + EOL + newCss + EOL + "  </style>");

// 2) Replace Act 3 scene markup (cut-17 .. end of cut-23) with the composition reference.
const compDiv = toCRLF(
`    <!-- ACT 3 — "The Structural Shift" (cuts 17-23) extracted to compositions/act3-shift.html -->
    <div id="act3-comp" data-composition-id="act3-shift" data-composition-src="compositions/act3-shift.html" data-start="36.684" data-duration="40.123" data-width="1080" data-height="1920" data-track-index="1"></div>

    `);
html = replaceOnce("markup", html,
  '    <div id="cut-17" class="scene bg-dark clip"',
  '    <!-- Jae Talking Head Overlay',
  compDiv + '<!-- Jae Talking Head Overlay');

// 3) Remove Act 3 path-length var block.
html = replaceOnce("act3-vars", html,
  "    // Act 3 elements" + EOL,
  "    var c19UnderlineLen = c19Underline.getTotalLength();" + EOL,
  "");

// 4) Remove Act 3 starting-states block.
html = replaceOnce("act3-init", html,
  "    // Act 3 starting states" + EOL,
  '    gsap.set(".c24-check-path", { strokeDasharray: 30, strokeDashoffset: 30 });' + EOL,
  "");

// 5) Remove the Act 3 + outro tween block (banner .. last CTA pulse tween).
html = replaceOnce("act3-tweens", html,
  "    // ============================================================" + EOL + "    // ACT 3",
  '    tl.to("#c25-cta .c25-cta-button", { scale: 1.05, duration: 0.8, repeat: 3, yoyo: true, ease: "sine.inOut" }, 74.20);' + EOL,
  "");

fs.writeFileSync("index.html", html);
console.log("index.html rewritten:", html.split("\n").length, "lines (was 5752)");
// Quick assertions on what should/shouldn't remain.
const checks = {
  "no #cut-17 markup": !html.includes('id="cut-17"'),
  "no c22-winner tween": !html.includes("#c22-winner-card"),
  "no c18 var setup": !html.includes("c18ShiftArrow"),
  "composition wired": html.includes('data-composition-src="compositions/act3-shift.html"'),
  "CUTS still has cut-23 (for captions)": html.includes('id: "#cut-23"'),
  "captions WORDS still present": html.includes("var WORDS = ["),
  "act2 cut-13 still present": html.includes('id="cut-13"'),
};
for (const [k, v] of Object.entries(checks)) console.log((v ? "  ok  " : "  FAIL") + " " + k);
