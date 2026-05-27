---
name: fal
description: Generate and edit images using fal.ai REST and Client SDKs. Specializes in calling 'openai/gpt-image-2/edit' for fine-grained image editing, automatically uploading local reference images, and managing queue/status polling. Triggers on phrases like "generate image using fal", "edit image with fal", "gpt-image-2", "fal.ai", "modify this image using fal".
---

# Fal.ai Image Generation & Editing Skill

`fal` provides high-performance serverless endpoints for elite image generation and editing models. This skill is optimized to run **`openai/gpt-image-2/edit`**, OpenAI's latest image-to-image editing model capable of making fine-grained, detailed changes to existing images.

---

## 1. Environment & Setup

To use the `fal` skill, you need a Fal API Key. This should be configured in your `.env` file at the project root:

```env
FAL_API_KEY=your-api-key-here
```

The CLI script and helper libraries automatically read this key.

---

## 2. Model: `openai/gpt-image-2/edit`

This is an **image-to-image** model. It takes one or more reference images, an optional mask, and a prompt describing the changes to apply.

### Request Schema

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `prompt` | `string` | **Yes** | — | Description of the generation/editing to perform. |
| `image_urls` | `array<string>` | **Yes** | — | List of public URLs of reference images to edit. |
| `image_size` | `string` | No | `"auto"` | Output size. Use `"auto"` to infer from input images. |
| `quality` | `string` | No | `"medium"` | Image quality. Options: `"low"`, `"medium"`, `"high"`, `"auto"`. |
| `num_images` | `integer` | No | `1` | Number of images to generate (1 to 4). |
| `output_format` | `string` | No | `"png"` | Output format. Options: `"png"`, `"jpeg"`, `"webp"`. |
| `mask_url` | `string` | No | — | Optional public URL of a black-and-white mask indicating what part of the image to edit. |

### Output Schema

The API returns a JSON response containing an array of generated image objects:

```json
{
  "images": [
    {
      "file_name": "result.png",
      "height": 1024,
      "width": 1024,
      "content_type": "image/png",
      "url": "https://v3b.fal.media/files/b/..."
    }
  ]
}
```

---

## 3. CLI Script: `generate-gpt-image.mjs`

To run image generation from the terminal, use the bundled script. It automatically detects local files, uploads them to the fal CDN, submits the job to the queue, and downloads the final output.

### CLI Command Format

```bash
node --env-file=.env .agents/skills/fal/scripts/generate-gpt-image.mjs \
  --prompt "<prompt>" \
  --images "<image1_path_or_url>,<image2_path_or_url>" \
  --out "<output_path>"
```

### Options and Parameters

- `--prompt`: Detailed description of the edit. (e.g. `"Make the background look like a neon cyberpunk city street at night"`)
- `--images`: A comma-separated list of reference images. These can be remote HTTP(S) URLs **or** local file paths (e.g. `assets/character.png`).
- `--mask`: (Optional) Path or URL to a black-and-white mask image.
- `--size`: (Optional) Target size. Default is `"auto"`.
- `--quality`: (Optional) Quality level. Default is `"medium"`. Use `"high"` for finals.
- `--out`: (Optional) Output file path. Defaults to `assets/fal/output_<request_id>.png`.

### Command Example

```bash
node --env-file=.env .agents/skills/fal/scripts/generate-gpt-image.mjs \
  --prompt "Change the t-shirt color to deep crimson and add a gold metallic emblem on the chest" \
  --images "assets/source_photo.png" \
  --out "assets/fal/crimson_edit.png"
```

---

## 4. Node.js API Usage Reference (JS Client)

If you are writing code in standard JavaScript/TypeScript files, you can use the `@fal-ai/client` library directly:

```javascript
import { fal } from "@fal-ai/client";
import { File } from "node:buffer";
import * as fs from "node:fs";

// 1. Uploading a local file to fal CDN (Node 20+)
const fileBuffer = fs.readFileSync("assets/local_image.png");
const localFile = new File([fileBuffer], "local_image.png", { type: "image/png" });
const publicUrl = await fal.storage.upload(localFile);

// 2. Calling the model queue
const result = await fal.subscribe("openai/gpt-image-2/edit", {
  input: {
    prompt: "Add neon graffiti to the brick wall in the background",
    image_urls: [publicUrl]
  },
  logs: true,
  onQueueUpdate: (update) => {
    if (update.status === "IN_PROGRESS") {
      update.logs.map(log => log.message).forEach(console.log);
    }
  }
});

console.log("Generated Image URL:", result.data.images[0].url);
```
