// One-off helper: partition index.html's <style> block into per-act buckets.
// Classifies each top-level CSS rule by the cut/component tokens in its selector.
// Usage: node scripts/split-act-css.mjs <act>   (act = 1 | 2 | 3)
// Prints a classification report. With --emit, writes:
//   .tmp/act<act>.css        (shared + this-act + mixed-containing-this-act)
//   .tmp/index-without-act<act>.css  (everything except this-act-only)

import fs from "node:fs";

const act = process.argv[2];
const emit = process.argv.includes("--emit");
if (!["1", "2", "3"].includes(act)) {
  console.error("act must be 1, 2, or 3");
  process.exit(1);
}

const html = fs.readFileSync("index.html", "utf8");
const styleStart = html.indexOf("<style>") + "<style>".length;
const styleEnd = html.indexOf("</style>");
const css = html.slice(styleStart, styleEnd);

// Tokenize into top-level rules via brace-depth scan.
const rules = [];
let depth = 0, buf = "";
for (let i = 0; i < css.length; i++) {
  const ch = css[i];
  buf += ch;
  if (ch === "{") depth++;
  else if (ch === "}") {
    depth--;
    if (depth === 0) {
      rules.push(buf.trim());
      buf = "";
    }
  }
}
if (buf.trim()) rules.push(buf.trim()); // trailing (comments/whitespace)

// Cut-number ranges per act.
const ACT_CUTS = {
  1: new Set(["0a", "0b", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "10b", "11"]),
  2: new Set(["12", "13", "14", "15", "16"]),
  3: new Set(["17", "18", "19", "20", "21", "22", "23", "24", "25"]),
};
// Component (cNN-) prefixes per act.
const ACT_COMP = {
  1: new Set(["1", "5", "6", "11"]),
  2: new Set(["12", "13", "14", "15", "16"]),
  3: new Set(["17", "18", "19", "20", "21", "22", "23", "24", "25"]),
};
const ACT3_EXTRA = ["eyebrow-fractional", "eyebrow-learning", "eyebrow-wealth"];

function cutToActSet(prelude) {
  const acts = new Set();
  // #cut-NN  and  #cut-NN... selectors
  for (const m of prelude.matchAll(/#cut-(\d+[ab]?)/g)) {
    for (const a of ["1", "2", "3"]) if (ACT_CUTS[a].has(m[1])) acts.add(a);
  }
  // #cNN-...  and  .cNN-...  component classes/ids
  for (const m of prelude.matchAll(/[.#]c(\d+)-/g)) {
    for (const a of ["1", "2", "3"]) if (ACT_COMP[a].has(m[1])) acts.add(a);
  }
  // @keyframes cNN-...
  for (const m of prelude.matchAll(/@keyframes\s+c(\d+)-/g)) {
    for (const a of ["1", "2", "3"]) if (ACT_COMP[a].has(m[1])) acts.add(a);
  }
  if (ACT3_EXTRA.some((t) => prelude.includes(t))) acts.add("3");
  return acts;
}

const buckets = { shared: [], act1: [], act2: [], act3: [], mixed: [] };
const preludeOf = (rule) => rule.slice(0, rule.indexOf("{")).trim() || rule;

for (const rule of rules) {
  if (!rule.includes("{")) { buckets.shared.push(rule); continue; } // stray comment
  const acts = cutToActSet(preludeOf(rule));
  if (acts.size === 0) buckets.shared.push(rule);
  else if (acts.size === 1) buckets["act" + [...acts][0]].push(rule);
  else buckets.mixed.push(rule);
}

const report = (name, arr) => `${name}: ${arr.length} rules`;
console.log("=== CSS partition report ===");
for (const k of ["shared", "act1", "act2", "act3", "mixed"]) console.log("  " + report(k, buckets[k]));
console.log("  (total rules: " + rules.length + ")");

// Show mixed preludes so they can be audited.
if (buckets.mixed.length) {
  console.log("\n=== MIXED-act rules (kept in index AND copied to any act they touch) ===");
  for (const r of buckets.mixed) console.log("  · " + preludeOf(r).replace(/\s+/g, " ").slice(0, 100));
}

// Scope a single rule's selector list under the composition attribute.
// Leaves @keyframes / @font-face / @media at-rules untouched (keyframe names are unique).
function scopeRule(rule, cid) {
  const braceIdx = rule.indexOf("{");
  let prelude = rule.slice(0, braceIdx);
  const body = rule.slice(braceIdx);
  // Peel any leading comment blocks off the prelude (keep them in front, unscoped).
  let lead = "";
  let rest = prelude;
  const cm = rest.match(/^(\s*\/\*[\s\S]*?\*\/\s*)+/);
  if (cm) { lead = cm[0]; rest = rest.slice(cm[0].length); }
  const sel = rest.trim();
  if (sel.startsWith("@")) return rule; // at-rule: leave whole rule as-is
  const scoped = sel
    .split(",")
    .map((s) => `[data-composition-id="${cid}"] ${s.trim()}`)
    .join(",\n");
  return lead + scoped + " " + body;
}

if (emit) {
  fs.mkdirSync(".tmp", { recursive: true });
  const cid = { "1": "act1-hook", "2": "act2-checklist", "3": "act3-shift" }[act];
  const thisAct = "act" + act;
  const mixedTouchingAct = buckets.mixed.filter((r) => cutToActSet(preludeOf(r)).has(act));
  const forSub = [...buckets.shared, ...buckets[thisAct], ...mixedTouchingAct];
  const forIndex = rules.filter((r) => !buckets[thisAct].includes(r));
  // Repath CSS url(assets/...) -> url(../assets/...) since the sub-comp lives in compositions/.
  const repathUrls = (s) => s.replace(/url\((['"]?)assets\//g, "url($1../assets/");
  const scopedSub = forSub.map((r) => repathUrls(r.includes("{") ? scopeRule(r, cid) : r));
  fs.writeFileSync(`.tmp/act${act}.scoped.css`, scopedSub.join("\n\n"));
  fs.writeFileSync(`.tmp/index-without-act${act}.css`, forIndex.join("\n\n"));
  console.log(`\nWrote .tmp/act${act}.scoped.css (${forSub.length} rules, scoped under [data-composition-id="${cid}"])`);
  console.log(`Wrote .tmp/index-without-act${act}.css (${forIndex.length} rules)`);
}
