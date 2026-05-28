// One-off: relocate Act 2 & Act 3 SFX from their sub-compositions into the root index.html
// with ABSOLUTE data-start times (sub-comp audio plays at its raw local time, so SFX with
// non-zero act offsets were firing early). Act 1 SFX stay put (its offset is 0 = already correct).
import fs from "node:fs";

const SUBS = [
  { file: "compositions/act2-checklist.html", offset: 24.19, label: "Act 2" },
  { file: "compositions/act3-shift.html", offset: 36.684, label: "Act 3" },
];

const round3 = (n) => Math.round(n * 1000) / 1000;
const audioRe = /^[ \t]*<audio\b[^>]*><\/audio>[ \t]*\r?\n?/gm;

let rootBlock = "";

for (const { file, offset, label } of SUBS) {
  let html = fs.readFileSync(file, "utf8");
  const matches = html.match(audioRe) || [];
  if (!matches.length) { console.log(`${file}: no <audio> found`); continue; }

  const moved = matches.map((line) => {
    let s = line.trim();
    // shift data-start by the act offset
    s = s.replace(/data-start="([\d.]+)"/, (_, v) => `data-start="${round3(parseFloat(v) + offset)}"`);
    // sub-comp paths (../assets/) -> root paths (assets/)
    s = s.replace(/src="\.\.\/assets\//, 'src="assets/');
    return "    " + s;
  });

  rootBlock += `\r\n    <!-- ${label} SFX (relocated from ${file} with absolute times) -->\r\n` + moved.join("\r\n") + "\r\n";

  // Remove the <audio> lines from the sub-comp.
  html = html.replace(audioRe, "");
  fs.writeFileSync(file, html);
  console.log(`${file}: moved ${matches.length} SFX (+${offset}s), removed from sub-comp`);
}

// Insert the consolidated SFX block into root, right after the last VO track (scene-05-vo).
let root = fs.readFileSync("index.html", "utf8");
const anchor = '<audio id="scene-05-vo"';
const ai = root.indexOf(anchor);
if (ai === -1) throw new Error("scene-05-vo anchor not found in index.html");
const lineEnd = root.indexOf("\n", ai) + 1;
root = root.slice(0, lineEnd) + rootBlock + root.slice(lineEnd);
fs.writeFileSync("index.html", root);
console.log("Inserted SFX block into index.html");
