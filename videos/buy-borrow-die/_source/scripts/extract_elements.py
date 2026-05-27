#!/usr/bin/env python3
"""Chroma-key a cyan-background doodle scene and extract each element as its own
transparent PNG, recording bounding boxes (position within the source frame).

Usage:
  python scripts/extract_elements.py <input.png> <out_dir> [--min-area-frac 0.004]

Outputs:
  <out_dir>/<stem>_NN.png   one transparent crop per element (left-to-right)
  <out_dir>/<stem>.layout.json  list of {file,x,y,w,h,cx,cy} in source-frame pixels
  <out_dir>/<stem>_preview.png  all elements recomposited on white (sanity check)
"""
import sys, os, json
import numpy as np
from PIL import Image

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    opts = {a.split("=")[0].lstrip("-"): a.split("=")[1] for a in sys.argv[1:] if a.startswith("--") and "=" in a}
    inp, out_dir = args[0], args[1]
    min_area_frac = float(opts.get("min-area-frac", 0.004))
    dilate = int(opts.get("dilate", 0))  # group nearby pieces (e.g. text glyphs) before labeling
    # Components >= main-area-frac are "mains"; smaller fragments are attached to their
    # nearest main (motion lines -> stamp, question marks -> person, sweat -> face).
    main_area_frac = float(opts["main-area-frac"]) if "main-area-frac" in opts else None
    os.makedirs(out_dir, exist_ok=True)
    stem = os.path.splitext(os.path.basename(inp))[0]

    img = Image.open(inp).convert("RGB")
    arr = np.asarray(img).astype(np.float32)
    H, W = arr.shape[:2]
    R, G, B = arr[..., 0], arr[..., 1], arr[..., 2]

    # Cyan background: high G, high B, low R. Use distance to pure cyan (0,255,255).
    dist_cyan = np.sqrt((R - 0) ** 2 + (G - 255) ** 2 + (B - 255) ** 2)
    is_bg = dist_cyan < 110          # background (transparent)
    fg = ~is_bg                       # foreground (keep)

    # Clean tiny speckles by a light morphological open via scipy if available.
    try:
        from scipy import ndimage
        fg = ndimage.binary_opening(fg, iterations=1)
        fg = ndimage.binary_closing(fg, iterations=2)
        # Dilate a COPY only for grouping/labeling; the alpha key stays precise.
        group = ndimage.binary_dilation(fg, iterations=dilate) if dilate > 0 else fg
        labels, n = ndimage.label(group)
        sizes = np.bincount(labels.ravel())
        min_area = min_area_frac * H * W

        if main_area_frac is not None:
            main_area = main_area_frac * H * W
            mains = [i for i in range(1, n + 1) if sizes[i] >= main_area]
            if mains:
                cmass = ndimage.center_of_mass(group, labels, mains)  # (y,x) per main
                main_c = {m: cmass[k] for k, m in enumerate(mains)}
                remap = np.arange(sizes.size)
                for i in range(1, n + 1):
                    if i in main_c or sizes[i] < min_area:
                        continue
                    cy, cx = ndimage.center_of_mass(group, labels, [i])[0]
                    nearest = min(mains, key=lambda m: (main_c[m][0] - cy) ** 2 + (main_c[m][1] - cx) ** 2)
                    remap[i] = nearest
                labels = remap[labels]
                keep = mains
            else:
                keep = [i for i in range(1, n + 1) if sizes[i] >= min_area]
        else:
            keep = [i for i in range(1, n + 1) if sizes[i] >= min_area]

        comps = []
        for i in keep:
            ys, xs = np.where(labels == i)
            if len(xs) == 0:
                continue
            x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
            comps.append((x0, y0, x1, y1, i))
    except ImportError:
        # Fallback: single bounding box of all foreground
        ys, xs = np.where(fg)
        comps = [(xs.min(), ys.min(), xs.max(), ys.max(), None)]
        labels = fg.astype(int)

    comps.sort(key=lambda c: c[0])  # left-to-right

    # Build RGBA: alpha = 0 where background. Soft edge: scale alpha by distance.
    alpha = np.where(is_bg, 0, 255).astype(np.uint8)
    rgba = np.dstack([np.asarray(img), alpha])

    layout = []
    preview = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    pad = 6
    for idx, (x0, y0, x1, y1, lab) in enumerate(comps, 1):
        x0p, y0p = max(0, x0 - pad), max(0, y0 - pad)
        x1p, y1p = min(W - 1, x1 + pad), min(H - 1, y1 + pad)
        crop = rgba[y0p:y1p + 1, x0p:x1p + 1].copy()
        # If we have per-component labels, zero-out alpha of other components in this crop
        if lab is not None:
            sub_lab = labels[y0p:y1p + 1, x0p:x1p + 1]
            crop[..., 3] = np.where(sub_lab == lab, crop[..., 3], 0)
        ci = Image.fromarray(crop, "RGBA")
        fname = f"{stem}_{idx:02d}.png"
        ci.save(os.path.join(out_dir, fname))
        preview.alpha_composite(ci, (x0p, y0p))
        layout.append({
            "file": fname, "x": int(x0p), "y": int(y0p),
            "w": int(x1p - x0p + 1), "h": int(y1p - y0p + 1),
            "cx": int((x0p + x1p) / 2), "cy": int((y0p + y1p) / 2),
        })

    with open(os.path.join(out_dir, f"{stem}.layout.json"), "w") as f:
        json.dump({"source": inp, "frame": [W, H], "elements": layout}, f, indent=2)
    preview.convert("RGB").save(os.path.join(out_dir, f"{stem}_preview.png"))
    print(f"{stem}: {len(layout)} elements -> {out_dir}")
    for e in layout:
        print(f"  {e['file']}  x={e['x']} y={e['y']} w={e['w']} h={e['h']}")

if __name__ == "__main__":
    main()
