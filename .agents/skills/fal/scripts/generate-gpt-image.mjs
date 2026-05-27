#!/usr/bin/env node
// Generate/edit an image using fal.ai's openai/gpt-image-2/edit serverless endpoint.
//
// Usage:
//   node --env-file=.env .agents/skills/fal/scripts/generate-gpt-image.mjs \
//     --prompt "Add futuristic sunglasses to the cat" \
//     --images "assets/cat.png" \
//     --out "assets/fal/sunglasses_cat.png"
//
// Reference images can be comma-separated list of remote HTTP(S) URLs or local file paths.
// If local file paths are provided, they will be automatically uploaded to fal CDN first.

import { fal } from "@fal-ai/client";
import * as fs from "node:fs";
import * as path from "node:path";
import { File } from "node:buffer";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return out;
}

function die(msg) {
  console.error(`\x1b[31mError: ${msg}\x1b[0m`);
  process.exit(1);
}

// 1. Configure and validate API keys
const apiKey = process.env.FAL_API_KEY || process.env.FAL_KEY;
if (!apiKey) {
  die("FAL_API_KEY or FAL_KEY is not set in your environment. Run with: node --env-file=.env <script> ...");
}

// Ensure the SDK has FAL_KEY set
process.env.FAL_KEY = apiKey;

const args = parseArgs(process.argv.slice(2));

if (!args.prompt) {
  die("--prompt <description> is required");
}
if (!args.images) {
  die("--images <paths_or_urls> is required (comma-separated if multiple)");
}

const outPath = args.out || `assets/fal/output_${Date.now()}.png`;

// Helper to determine MIME type of local files
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".webp":
      return "image/webp";
    case ".png":
    default:
      return "image/png";
  }
}

// Helper to resolve an image path or URL
async function resolveImageUrl(inputPathOrUrl) {
  const trimmed = inputPathOrUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    console.log(`Using remote image URL: ${trimmed}`);
    return trimmed;
  }

  // Handle local path
  if (!fs.existsSync(trimmed)) {
    die(`Local reference image file does not exist: ${trimmed}`);
  }

  console.log(`Local file detected: ${trimmed}. Uploading to fal CDN...`);
  try {
    const fileBuffer = fs.readFileSync(trimmed);
    const fileName = path.basename(trimmed);
    const mimeType = getMimeType(trimmed);

    // Create a File object (supported globally in Node 20+)
    const localFile = new File([fileBuffer], fileName, { type: mimeType });
    const uploadedUrl = await fal.storage.upload(localFile);
    console.log(`  Uploaded successfully -> ${uploadedUrl}`);
    return uploadedUrl;
  } catch (error) {
    die(`Failed to upload local image "${trimmed}": ${error.message}`);
  }
}

async function main() {
  // 2. Resolve image URLs
  const inputImages = args.images.split(",");
  const imageUrls = [];

  for (const img of inputImages) {
    const url = await resolveImageUrl(img);
    if (url) imageUrls.push(url);
  }

  if (imageUrls.length === 0) {
    die("No valid reference images resolved.");
  }

  // 3. Resolve mask URL (optional)
  let maskUrl = null;
  if (args.mask) {
    maskUrl = await resolveImageUrl(args.mask);
  }

  // 4. Submit inference request via subscription (polling)
  console.log(`Submitting image editing task to openai/gpt-image-2/edit...`);
  console.log(`Prompt: "${args.prompt}"`);

  // image_size accepts a named enum (e.g. "portrait_16_9") OR a {width,height}
  // object (each edge a multiple of 16). A "WxH" string is converted to the object form.
  let imageSize = args.size || "auto";
  const wxh = typeof imageSize === "string" && imageSize.match(/^(\d+)x(\d+)$/);
  if (wxh) {
    imageSize = { width: Number(wxh[1]), height: Number(wxh[2]) };
  }

  try {
    const result = await fal.subscribe("openai/gpt-image-2/edit", {
      input: {
        prompt: args.prompt,
        image_urls: imageUrls,
        image_size: imageSize,
        quality: args.quality || "medium",
        output_format: args.format || "png",
        mask_url: maskUrl || undefined,
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS" && update.logs) {
          update.logs.forEach((log) => {
            console.log(`  [Fal logs]: ${log.message}`);
          });
        }
      },
    });

    // 5. Process outputs
    const images = result.images || result.data?.images;
    if (!images || images.length === 0) {
      die(`Generation completed but no output images returned: ${JSON.stringify(result)}`);
    }

    const outUrl = images[0].url;
    console.log(`\n\x1b[32mSuccess!\x1b[0m Generated image URL: ${outUrl}`);

    // 6. Download the file locally
    console.log(`Downloading output to: ${outPath}...`);
    const downloadRes = await fetch(outUrl);
    if (!downloadRes.ok) {
      die(`Failed to download result image from CDN: HTTP ${downloadRes.status}`);
    }

    const buffer = Buffer.from(await downloadRes.arrayBuffer());
    await fs.promises.mkdir(path.dirname(outPath), { recursive: true });
    await fs.promises.writeFile(outPath, buffer);

    console.log(`\x1b[32mSaved successfully -> ${outPath}\x1b[0m\n`);
  } catch (error) {
    die(`Model inference failed: ${error.message}`);
  }
}

main().catch((e) => die(e.message));
