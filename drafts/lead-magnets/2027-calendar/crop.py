#!/usr/bin/env python3.12
"""Photo crops for the 2027 Calendar (focal point per photo). Run with python3.12 (has Pillow)."""
from PIL import Image, ImageEnhance
R = "../../issue11-gift/rebrand-kit/img/"; D = "../../pinterest/color-test/drive/"
# out name: (source, aspect w/h, focal x 0-1, focal y 0-1)
CROPS = {
    "cover": (R + "n17.jpg", 816 / 470, 0.5, 0.0),
    "jan": (D + "d32-blue.jpg", 0.8, 0.5, 0.4),
    "mar": (D + "d45-suit.jpg", 0.8, 0.5, 0.5),
    "apr": (R + "e21.jpg", 0.8, 0.5, 0.5),
    "aug": (D + "d49-redhair.jpg", 0.8, 0.5, 0.4),
    "sep": (R + "e27.jpg", 0.8, 0.6, 0.5),
    "nov": (R + "n14.jpg", 0.8, 0.45, 0.5),
    "dec": (R + "n18.jpg", 0.8, 0.5, 0.3),
}
for name, (src, asp, fx, fy) in CROPS.items():
    im = Image.open(src).convert("RGB"); w, h = im.size
    if w / h > asp: cw, ch = int(h * asp), h
    else: cw, ch = w, int(w / asp)
    x = int((w - cw) * fx); y = int((h - ch) * fy)
    im = im.crop((x, y, x + cw, y + ch))
    im = ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.04)).enhance(0.95)
    im.save(f"assets/{name}.jpg", quality=84)
    print(name, im.size)
