// One-off: assemble compositions/act3-shift.html as a data-composition-src sub-composition.
// Per the hyperframes skill, src-loaded sub-comps use a <template> wrapper (NOT a full
// standalone HTML doc): <template> > <div data-composition-id> > style + markup + scripts.
import fs from "node:fs";

const css = fs.readFileSync(".tmp/act3.scoped.css", "utf8");
const markup = fs.readFileSync(".tmp/act3.markup.html", "utf8");
const script = fs.readFileSync(".tmp/act3.script.js", "utf8");

const DURATION = (60.717 + 16.09 - 36.684).toFixed(3); // 40.123

const html = `<template id="act3-shift-template">
  <div data-composition-id="act3-shift" data-width="1080" data-height="1920" data-duration="${DURATION}">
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

fs.writeFileSync("compositions/act3-shift.html", html);
console.log("Wrote compositions/act3-shift.html:", html.split("\n").length, "lines; duration", DURATION);
