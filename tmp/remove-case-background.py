#!/usr/bin/env python3
"""Cut the studio gray behind a Ghost wholesale case shot."""

from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter


SRC = Path("/Users/lyonx/Projects/yard-stack/output/imagegen/tropical-mango-case.png")
OUT_PNG = Path("/Users/lyonx/Projects/yard-stack/output/imagegen/tropical-mango-case-cutout.png")
OUT_WEBP = Path("/Users/lyonx/Projects/yard-stack/public/images/ecommerce-products/tropical-mango-case.webp")


def chroma(r: int, g: int, b: int) -> int:
    return max(r, g, b) - min(r, g, b)


def is_studio_gray(r: int, g: int, b: int) -> bool:
    if chroma(r, g, b) > 14:
        return False
    avg = (r + g + b) / 3
    return 190 <= avg <= 245


def flood_background(rgb: Image.Image) -> Image.Image:
    w, h = rgb.size
    px = rgb.load()
    seen = bytearray(w * h)
    queue: deque[tuple[int, int]] = deque()

    def push(x: int, y: int) -> None:
        i = y * w + x
        if seen[i]:
            return
        r, g, b = px[x, y]
        if not is_studio_gray(r, g, b):
            return
        seen[i] = 1
        queue.append((x, y))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)

    while queue:
        x, y = queue.popleft()
        if x > 0:
            push(x - 1, y)
        if x + 1 < w:
            push(x + 1, y)
        if y > 0:
            push(x, y - 1)
        if y + 1 < h:
            push(x, y + 1)

    mask = Image.new("L", (w, h), 255)
    mp = mask.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            if seen[row + x]:
                mp[x, y] = 0
    return mask


def chroma_keep_mask(rgb: Image.Image) -> Image.Image:
    w, h = rgb.size
    px = rgb.load()
    mask = Image.new("L", (w, h), 0)
    mp = mask.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            c = chroma(r, g, b)
            avg = (r + g + b) / 3
            brown = r > g >= b - 8 and 70 <= avg <= 175 and c >= 12
            if c >= 22 or brown:
                mp[x, y] = 255
    return mask.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(9))


def main() -> None:
    rgb = Image.open(SRC).convert("RGB")
    keep = ImageChops.lighter(flood_background(rgb), chroma_keep_mask(rgb))
    keep = keep.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(radius=0.8))
    rgba = rgb.convert("RGBA")
    rgba.putalpha(keep)
    OUT_PNG.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(OUT_PNG, "PNG")
    rgba.save(OUT_WEBP, "WEBP", lossless=True, method=6)
    print(f"wrote {OUT_PNG}")
    print(f"wrote {OUT_WEBP}")


if __name__ == "__main__":
    main()
