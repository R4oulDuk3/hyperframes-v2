// One-off: extract Act 3 scene markup (cuts 17-23) from index.html,
// rebase scene data-start values to the sub-composition's 0, fix asset paths.
import fs from "node:fs";

const lines = fs.readFileSync("index.html", "utf8").split("\n");
// 1-indexed inclusive range for the Act 3 scene block (cut-17 .. end of cut-23).
let md = lines.slice(4287, 4736).join("\n"); // lines 4288..4736

// Rebase the 7 scene container data-start values (absolute -> sub-comp relative, T0=36.684).
const T0 = 36.684;
const rebase = [
  ["36.684", "0"],
  ["39.800", "3.116"],
  ["43.857", "7.173"],
  ["48.302", "11.618"],
  ["53.931", "17.247"],
  ["57.041", "20.357"],
  ["60.717", "24.033"],
];
for (const [abs, rel] of rebase) {
  md = md.replace(`data-start="${abs}"`, `data-start="${rel}"`);
}

// Asset paths: sub-comp lives in compositions/, assets are at project root.
md = md.replaceAll('src="assets/', 'src="../assets/');

fs.mkdirSync(".tmp", { recursive: true });
fs.writeFileSync(".tmp/act3.markup.html", md);

// Sanity: report remaining absolute data-starts and asset refs.
const stillAbs = [...md.matchAll(/data-start="(\d+\.\d+)"/g)].map((m) => m[1]).filter((v) => +v >= T0);
const assetRefs = [...md.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
console.log("scene data-start values:", [...md.matchAll(/id="cut-\d+"[^>]*data-start="([^"]+)"/g)].map((m) => m[1]));
console.log("any data-start still >= T0 (should be []):", stillAbs);
console.log("asset refs not under ../assets (should be []):", assetRefs.filter((r) => !r.startsWith("../assets/")));
console.log("markup lines:", md.split("\n").length);
