#!/usr/bin/env python3
"""Remove studio-black background without eating hair, glasses, or mehndi."""
from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parents[1] / "public" / "images"
SOURCES = {
    "groom.png": ROOT / "Gemini_Generated_Image.png",
    "bride.png": ROOT / "Gemini_Generated_Image (1).png",
}


def is_background(r: int, g: int, b: int, threshold: int = 38) -> bool:
    return max(r, g, b) <= threshold


def flood_remove_bg(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def push(x: int, y: int) -> None:
        if x < 0 or y < 0 or x >= w or y >= h:
            return
        i = y * w + x
        if visited[i]:
            return
        r, g, b, _ = px[x, y]
        if not is_background(r, g, b):
            return
        visited[i] = 1
        q.append((x, y))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)

    while q:
        x, y = q.popleft()
        r, g, b, _ = px[x, y]
        px[x, y] = (r, g, b, 0)
        push(x + 1, y)
        push(x - 1, y)
        push(x, y + 1)
        push(x, y - 1)

    # Single-pixel edge soften on boundary only
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            neighbors = [px[x + dx, y + dy][3] for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1))]
            if any(n == 0 for n in neighbors) and max(r, g, b) < 55:
                px[x, y] = (r, g, b, 200)

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    return im


def process(src: Path, dest: Path) -> None:
    out = flood_remove_bg(Image.open(src))
    out.save(dest, optimize=True)
    print(f"Wrote {dest} ({out.size[0]}×{out.size[1]})")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, src in SOURCES.items():
        process(src, OUT / name)