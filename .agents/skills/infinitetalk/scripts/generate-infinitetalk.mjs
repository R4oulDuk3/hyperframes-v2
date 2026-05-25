#!/usr/bin/env node
// Generate a lip-synced talking video via RunPod's InfiniteTalk public endpoint.
//
// Usage (run from the project root so .env and assets/ resolve):
//   node --env-file=.env .agents/skills/infinitetalk/scripts/generate-infinitetalk.mjs \
//     --image  https://example.com/portrait.jpg \
//     --audio  https://example.com/speech.wav \
//     --prompt "a person talking naturally" \
//     --resolution 480p \
//     --out    assets/infinitetalk/intro.mp4
//
// image and audio MUST be public HTTP(S) URLs — the public endpoint fetches them
// itself and cannot read local files. Host them somewhere reachable first.
//
// Cost is fixed per render: $0.25 for 480p, $0.50 for 720p — billed even on a
// FAILED render once a worker picks it up. Renders are slow (~2-3 min for short
// clips) and clips beyond ~30-40s often FAIL, so prefer shorter audio.

const API = "https://api.runpod.ai/v2/infinitetalk";
const POLL_INTERVAL_MS = 6000;
const POLL_TIMEOUT_MS = 15 * 60 * 1000; // 15 min hard cap

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--no-safety") out.enable_safety_checker = false;
    else if (a.startsWith("--")) out[a.slice(2)] = argv[++i];
  }
  return out;
}

function die(msg) {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));
const apiKey = process.env.RUNPOD_API_KEY;

if (!apiKey) die("RUNPOD_API_KEY not set. Run with: node --env-file=.env <script> ...");
if (!args.image) die("--image <public URL> is required");
if (!args.audio) die("--audio <public URL> is required");

const resolution = args.resolution || "480p";
if (resolution !== "480p" && resolution !== "720p")
  die(`--resolution must be 480p or 720p (got "${resolution}")`);

const input = {
  prompt: args.prompt || "a person talking naturally",
  image: args.image,
  audio: args.audio,
  resolution,
  enable_safety_checker: args.enable_safety_checker !== false,
};

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${apiKey}`,
};

const cost = resolution === "720p" ? 0.5 : 0.25;
console.log(`Submitting InfiniteTalk job (${resolution}, ~$${cost.toFixed(2)})...`);

async function main() {
  // Submit (async). /run and /runsync both return a job handle that we poll.
  const runRes = await fetch(`${API}/run`, {
    method: "POST",
    headers,
    body: JSON.stringify({ input }),
  });
  const run = await runRes.json();
  if (!run.id) die(`Submit failed: ${JSON.stringify(run)}`);
  console.log(`Job ${run.id} queued. Polling status...`);

  // Poll until terminal state.
  const deadline = Date.now() + POLL_TIMEOUT_MS;
  let final;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    const sres = await fetch(`${API}/status/${run.id}`, { headers });
    const status = await sres.json();
    process.stdout.write(`  ${status.status}\n`);
    if (status.status === "COMPLETED" || status.status === "FAILED") {
      final = status;
      break;
    }
  }

  if (!final) die(`Timed out after ${POLL_TIMEOUT_MS / 60000} min. Job ${run.id} may still be running — check /status manually.`);
  if (final.status === "FAILED")
    die(`Render FAILED (you may still be billed). Detail: ${JSON.stringify(final.output || final.error || final)}`);

  const url = final.output?.result;
  if (!url) die(`COMPLETED but no result URL: ${JSON.stringify(final.output)}`);

  const billed = final.output?.cost;
  console.log(`Done. Billed $${billed ?? cost}. Result (URL expires in ~7 days):\n  ${url}`);

  // Download to --out (default assets/infinitetalk/<jobid>.mp4).
  const { writeFile, mkdir } = await import("node:fs/promises");
  const { dirname } = await import("node:path");
  const outPath = args.out || `assets/infinitetalk/${run.id}.mp4`;
  await mkdir(dirname(outPath), { recursive: true });
  const vid = await fetch(url);
  if (!vid.ok) die(`Download failed: HTTP ${vid.status}`);
  await writeFile(outPath, Buffer.from(await vid.arrayBuffer()));
  console.log(`Saved -> ${outPath}`);
}

main().catch((e) => die(e.message));
