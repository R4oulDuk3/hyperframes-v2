// Generic: assemble compositions/<file>.html as a data-composition-src sub-composition
// (<template> wrapper). Usage: node scripts/assemble-act.mjs <act>
import fs from "node:fs";

const act = process.argv[2];
const CFG = {
  "1": { cid: "act1-hook", file: "act1-hook", dur: (24.19 - 0).toFixed(3) },
  "2": { cid: "act2-checklist", file: "act2-checklist", dur: (36.684 - 24.19).toFixed(3) },
  "3": { cid: "act3-shift", file: "act3-shift", dur: (76.807 - 36.684).toFixed(3) },
}[act];
if (!CFG) { console.error("act must be 1, 2, 3"); process.exit(1); }

const css = fs.readFileSync(`.tmp/act${act}.scoped.css`, "utf8");
const markup = fs.readFileSync(`.tmp/act${act}.markup.html`, "utf8");
const script = fs.readFileSync(`.tmp/act${act}.script.js`, "utf8");

const html = `<template id="${CFG.cid}-template">
  <div data-composition-id="${CFG.cid}" data-width="1080" data-height="1920" data-duration="${CFG.dur}">
    <style>
${css}
    </style>
${markup}
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/CustomEase.min.js"></script>
    <script>
${script}
    </script>
  </div>
</template>
`;

fs.writeFileSync(`compositions/${CFG.file}.html`, html);
console.log(`Wrote compositions/${CFG.file}.html:`, html.split("\n").length, "lines; duration", CFG.dur);
