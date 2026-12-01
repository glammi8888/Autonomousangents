#!/usr/bin/env python3
"""ISSUE11 App Store screenshots v4 (6.9-inch set, 1320 x 2868), optimized for conversion.

v4 (Dec 1, Megan: "I asked to optimize them for conversions"):
- Screen 1 = strongest hook, biggest type: "You. On the cover." (the Issue cover
  IS her own photo: first photo of her first page, editable title).
- One small honest pill on screen 1 only: "1 week free" (yearly plan trial).
- Shorter, punchier, benefit-first captions; screen 1 visibly the largest.
- Same look as v3 / the landing page; same panorama across screens 1-3.

--- v3 notes below ---

Same style source as v2: the live landing page https://issue11.app
(Inter Tight, off-white #F6F6F6 / ink #0C0E0D / magenta #C2207E,
"— 01 / LABEL" markers, wavy ISSUE11 logo, phones over collage photos).

New in v3 (framework Megan approved Nov 30):
- Story order: cover (hook) -> save, write, one small action (how) -> 40 pages (payoff).
- Short benefit-first captions (3-6 words), sized to read at ~230 px wide.
- Screens 1-3 share ONE collage panorama that runs across the three frames,
  so in search results they read as one poster. Photo seams sit at the frame
  centres (hidden behind the phones), never at a frame edge, so every frame
  edge cuts through the middle of a face-free photo.

Each app screen is ONE swappable file in screens/. Replace them with real
TestFlight captures (same file names, any portrait iPhone size) and re-run:
    python3 generate.py
Outputs: 01.png ... 06.png, contact-sheet.png, search-preview.png.
"""
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

HERE = Path(__file__).resolve().parent
W, H = 1320, 2868
FONT = HERE / "assets" / "InterTight.ttf"   # variable font, weight axis 100-900

LIGHT, INK, PINK = (246, 246, 246), (12, 14, 13), (194, 32, 126)
GREY_L, GREY_D = (97, 96, 93), (170, 170, 166)

SCREENS = [
    dict(n=1, label="01 / YOUR ISSUE", screen="2-issue.jpg", pano=0,
         caption="You. On the cover.", lines=["You.", "On the cover."], size=None,
         note="Your own 40-page magazine.", pill="1 week free on Yearly"),
    dict(n=2, label="02 / SAVE", screen="5-explore.jpg", pano=1,
         caption="Your vision board, as a magazine.",
         note="Save images. They become your pages."),
    dict(n=3, label="03 / WRITE", screen="4-journal.jpg", pano=2,
         caption="Journal prompts that become pages.",
         note="Write. Tap \u201cAdd to my issue.\u201d"),
    dict(n=4, label="04 / FOCUS", screen="3-focus.jpg", bg="bg-pink-torn-paper.jpg", dark=False,
         bg_box=(0.42, 0.22, 1.0, 0.80), caption="One small action. Your pace.",
         note="Your Editor suggests. You choose."),
    dict(n=5, label="05 / LAYOUT", screen="5-layout.jpg", bg="bg-clippings-wall.jpg", dark=False,
         bg_box=(0.0, 0.0, 1.0, 0.62),  # leaves out the red magazine headlines
         caption="Lay it out like a magazine.",
         note="Pick a layout. It prints like this."),  # Megan Dec 1: no audio at launch
    dict(n=6, label="06 / YOUR PRINT", screen="6-print-magazine.jpg", bg="bg-polaroids-covered.jpg", dark=True,
         bg_box=(0.36, 0.0, 0.92, 0.62),  # polaroid wall; keeps edge faces out
         caption="40 pages. Print it. Hold it.",
         note="Make one for you, or as a gift.\n(Printed Issue sold separately)"),
]
CAPTION_SIZE = 150      # screens 2-6
HERO_MAX = 290          # screen 1: largest size that fits the width, capped here

# Panorama behind screens 1-3: (photo, crop box as fractions, x0, x1 in panorama px).
# Seams at 660 / 1980 / 3300 = frame centres, behind the phones.
PANO = [
    ("bg-pink-torn-paper.jpg", (0.62, 0.20, 1.00, 0.78), 0, 660),
    ("bg-clippings.jpg",       (0.00, 0.20, 1.00, 1.00), 660, 1980),  # starts below the red magazine face
    ("bg-paint-scraps.jpg",    (0.00, 0.00, 1.00, 1.00), 1980, 3300),
    ("bg-pink-torn-paper.jpg", (0.42, 0.18, 0.80, 0.70), 3300, 3960),
]

MARGIN = 96


def font(size, weight):
    f = ImageFont.truetype(str(FONT), size)
    f.set_variation_by_axes([weight])
    return f


def text_tracked(draw, xy, s, f, fill, tracking):
    """Draw text with letter-spacing (tracking in px), keeping kerning."""
    x0, y = xy
    for i, ch in enumerate(s):
        x = x0 + draw.textlength(s[:i], font=f) + tracking * i
        draw.text((x, y), ch, font=f, fill=fill)
    return draw.textlength(s, font=f) + tracking * (len(s) - 1)


def tracked_len(draw, s, f, tracking):
    return draw.textlength(s, font=f) + tracking * (len(s) - 1)


def wrap(draw, text, f, tracking, maxw):
    lines, cur = [], ""
    for word in text.split():
        t = (cur + " " + word).strip()
        if tracked_len(draw, t, f, tracking) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    # Balance the lines (no one-word last line), same line count.
    import itertools
    words, n = text.split(), len(lines)
    best, bestw = lines, max(tracked_len(draw, l, f, tracking) for l in lines)
    for cuts in itertools.combinations(range(1, len(words)), n - 1):
        b = (0,) + cuts + (len(words),)
        cand = [" ".join(words[b[i]:b[i + 1]]) for i in range(n)]
        widths = [tracked_len(draw, l, f, tracking) for l in cand]
        if max(widths) <= maxw and (max(widths) - min(widths)) < (bestw - min(tracked_len(draw, l, f, tracking) for l in best)):
            best, bestw = cand, max(widths)
    return best


def logo(height, color):
    src = Image.open(HERE / "assets" / "logo.png").convert("L")
    mask = ImageOps.invert(src)                      # black logo on white -> alpha
    mask = mask.crop(mask.point(lambda v: 255 if v > 40 else 0).getbbox())
    w = round(mask.width * height / mask.height)
    mask = mask.resize((w, height), Image.LANCZOS)
    out = Image.new("RGBA", mask.size, color + (255,))
    out.putalpha(mask)
    return out


def cover(img, size):
    return ImageOps.fit(img, size, Image.LANCZOS, centering=(0.5, 0.5))


def rounded_mask(size, r):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), r, fill=255)
    return m


def phone(screen_path, dark_bg):
    sw = 800
    scr = Image.open(screen_path).convert("RGB")
    sh = round(sw * 1266 / 585)                     # iPhone portrait ratio
    # Long scroll captures: keep the top screen only.
    ratio = scr.height / scr.width
    if ratio > 1266 / 585 + 0.02:
        scr = scr.crop((0, 0, scr.width, round(scr.width * 1266 / 585)))
    scr = scr.resize((sw, sh), Image.LANCZOS)
    bez = 22
    pw, ph = sw + 2 * bez, sh + 2 * bez
    body = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    d = ImageDraw.Draw(body)
    edge = (70, 70, 72) if dark_bg else (40, 40, 42)
    d.rounded_rectangle((0, 0, pw - 1, ph - 1), 128, fill=edge)
    d.rounded_rectangle((4, 4, pw - 5, ph - 5), 124, fill=(10, 10, 10))
    body.paste(scr, (bez, bez), rounded_mask((sw, sh), 106))
    return body


PHONE_BOTTOM = 96


def phone_y(ph):
    return H - PHONE_BOTTOM - ph.height


def band_top(ph):
    return phone_y(ph) + 330


def crop_frac(photo, box):
    x0, y0, x1, y1 = box
    return photo.crop((round(x0 * photo.width), round(y0 * photo.height),
                       round(x1 * photo.width), round(y1 * photo.height)))


def ragged_mask(size, overlap, seed):
    """Opaque mask with a torn left edge inside the first `overlap` px."""
    w, h = size
    rnd = random.Random(seed)
    m = Image.new("L", size, 0)
    pts, y, x = [], 0, overlap // 2
    while y < h:
        x = max(4, min(overlap - 4, x + rnd.randint(-9, 9)))
        pts.append((x, y))
        y += rnd.randint(14, 30)
    pts.append((x, h))
    ImageDraw.Draw(m).polygon(pts + [(w, h), (w, 0)], fill=255)
    return m


def panorama(height):
    """One continuous collage strip, 3 frames wide."""
    pano = Image.new("RGB", (3 * W, height), LIGHT)
    ov = 46
    for i, (name, box, x0, x1) in enumerate(PANO):
        photo = crop_frac(Image.open(HERE / "assets" / name).convert("RGB"), box)
        left = x0 - (ov if i else 0)
        tile = cover(photo, (x1 - left, height))
        if i == 0:
            pano.paste(tile, (left, 0))
            continue
        mask = ragged_mask(tile.size, ov, seed=i)
        # paper shadow along the torn edge
        sh = Image.new("L", pano.size, 0)
        sh.paste(mask, (left - 6, 0))
        sh = sh.filter(ImageFilter.GaussianBlur(10)).point(lambda v: v * 0.45)
        pano.paste((0, 0, 0), (0, 0), sh)
        pano.paste(tile, (left, 0), mask)
    return pano


def build(cfg, pano=None):
    dark = cfg.get("dark", False)
    bg, fg = (INK, (255, 255, 255)) if dark else (LIGHT, INK)
    sub = (205, 205, 200) if dark else (52, 52, 50)   # darker sub-lines: readable at 230px (ASO review Dec 1)
    im = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(im)

    # Top row: logo left, section marker right (landing nav + "— 01 / LABEL").
    lg = logo(108, fg)
    im.paste(lg, (MARGIN, 120), lg)
    lf = font(34, 600)
    lw = tracked_len(d, cfg["label"], lf, 3.5)
    lx = W - MARGIN - lw
    d.rectangle((lx - 78, 120 + 54 - 2, lx - 30, 120 + 54 + 1), fill=PINK)
    text_tracked(d, (lx, 120 + 54 - 22), cfg["label"], lf, fg, 3.5)

    ph = phone(HERE / "screens" / cfg["screen"], dark)
    py = phone_y(ph)

    # Caption: big and short so it reads at thumbnail size (~230 px wide).
    maxw = W - 2 * MARGIN
    if cfg.get("lines"):
        # Hero (screen 1): "You." set huge, the rest fitted to the full width,
        # so it is visibly the largest type in the set even at 230 px.
        sizes = [HERO_MAX]
        for l in cfg["lines"][1:]:
            sz = HERO_MAX
            sz = min(sz, 188)
            while tracked_len(d, l, font(sz, 700), -0.045 * sz) > maxw:
                sz -= 2
            sizes.append(sz)
        rows = list(zip(cfg["lines"], sizes))
        weight = 700
    else:
        cf = font(CAPTION_SIZE, 660)
        rows = [(l, CAPTION_SIZE) for l in
                wrap(d, cfg["caption"], cf, -0.045 * CAPTION_SIZE, maxw)]
        weight = 660
    nf = font(58, 560)
    pf = font(52, 640)
    extra = (96 * len(cfg["note"].split("\n")) + (20 if cfg.get("lines") else 0)) if cfg.get("note") else 0
    extra += 140 if cfg.get("pill") else 0
    block = sum(round(sz * 0.98) for _, sz in rows) + extra
    y = 250 + (py - 250 - block) // 2 - 10
    for ln, sz in rows:
        # Megan, Dec 1: the "o" and "u" in the huge "You." sat too close, so the
        # hero word gets looser tracking than the other lines.
        if cfg.get("lines") and ln == cfg["lines"][0]:
            # Hero word: the font's own kerning with light, even tracking
            # (Megan, Dec 1: tight "ou", then uneven pairs looked weird).
            # One draw call so the font's own kerning applies to every pair
            # (per-letter drawing put the "o" unkerned next to a kerned "u").
            d.text((MARGIN - round(sz * 0.02), y), ln, font=font(sz, weight), fill=fg)
        else:
            text_tracked(d, (MARGIN - round(sz * 0.02), y), ln, font(sz, weight), fg, -0.045 * sz)
        y += round(sz * 0.98)
    print(cfg["n"], "caption sizes", [sz for _, sz in rows])
    if cfg.get("note"):
        for i, nl in enumerate(cfg["note"].split("\n")):
            hero = bool(cfg.get("lines"))   # screen 1: the line that explains the app, set big
            text_tracked(d, (MARGIN, y + 34 + i * (96 if hero else 72)), nl,
                         font(84, 700) if hero else nf, fg if hero else sub, -0.03 * 84 if hero else -0.5)
    if cfg.get("pill"):
        # Small honest offer pill (magenta, landing-page accent).
        tw_ = tracked_len(d, cfg["pill"], pf, 0)
        bx0, by0 = MARGIN + 6, y + 60 + ((len(cfg["note"].split("\n")) * (96 if cfg.get("lines") else 72) + 20) if cfg.get("note") else 0)
        bx1, by1 = bx0 + tw_ + 2 * 40, by0 + 88
        d.rounded_rectangle((bx0, by0, bx1, by1), 44, fill=PINK)
        d.text((bx0 + 40, (by0 + by1) // 2), cfg["pill"], font=pf, fill=(255, 255, 255), anchor="lm")

    # Collage band: full bleed to the sides and bottom, like one strip of paper.
    top = band_top(ph)
    if pano is not None:
        x = cfg["pano"] * W
        im.paste(pano.crop((x, 0, x + W, H - top)), (0, top))
    else:
        photo = Image.open(HERE / "assets" / cfg["bg"]).convert("RGB")
        if cfg.get("bg_box"):   # keep faces and headlines out of the band
            photo = crop_frac(photo, cfg["bg_box"])
        im.paste(cover(photo, (W, H - top)), (0, top))

    phx = (W - ph.width) // 2
    if cfg.get("print_img"):
        # Screen 6: the printed magazine is the hero; a smaller phone sits
        # bottom-right, overlapping the corner of the spread.
        spread = Image.open(HERE / "assets" / cfg["print_img"]).convert("RGB")
        sw_ = 1500   # bleeds off both sides, like a magazine on a table
        spread = spread.resize((sw_, round(sw_ * spread.height / spread.width)), Image.LANCZOS)
        sx, sy = (W - sw_) // 2, 900
        ssh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(ssh).rectangle((0, sy + 30, W, sy + spread.height + 24), fill=(0, 0, 0, 150))
        ssh = ssh.filter(ImageFilter.GaussianBlur(30))
        im.paste(ssh, (0, 0), ssh)
        im.paste(spread, (sx, sy))
        k = 0.74
        ph = ph.resize((round(ph.width * k), round(ph.height * k)), Image.LANCZOS)
        phx, py = (W - ph.width) // 2 + 150, H - PHONE_BOTTOM - ph.height
    # Soft shadow under the phone.
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle(
        (phx + 10, py + 30, phx + ph.width - 10, py + ph.height + 20), 130, fill=(0, 0, 0, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(36))
    im.paste(sh, (0, 0), sh)
    im.paste(ph, (phx, py), ph)
    return im


def main():
    ph = phone(HERE / "screens" / SCREENS[0]["screen"], False)
    pano = panorama(H - band_top(ph))
    outs = []
    for cfg in SCREENS:
        im = build(cfg, pano if "pano" in cfg else None)
        p = HERE / f"{cfg['n']:02d}.png"
        im.save(p, optimize=True)
        outs.append(im)
        print("wrote", p.name, im.size)

    # Contact sheet: all 6 side by side at 1/4 size.
    s = 4
    tw, th, gap = W // s, H // s, 24
    sheet = Image.new("RGB", (gap + 6 * (tw + gap), th + 2 * gap), (225, 223, 218))
    for i, im in enumerate(outs):
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (gap + i * (tw + gap), gap))
    sheet.save(HERE / "contact-sheet.png", optimize=True)
    print("wrote contact-sheet.png", sheet.size)

    # Search results preview: screens 1-3 at App Store thumbnail size (~230 px wide).
    tw = 230
    th = round(H * tw / W)
    gap, pad = 12, 24
    prev = Image.new("RGB", (2 * pad + 3 * tw + 2 * gap, th + 2 * pad), (255, 255, 255))
    corner = rounded_mask((tw, th), 18)
    for i, im in enumerate(outs[:3]):
        t = im.resize((tw, th), Image.LANCZOS)
        prev.paste((210, 210, 210), (pad + i * (tw + gap) - 1, pad - 1, pad + i * (tw + gap) + tw + 1, pad + th + 1),
                   rounded_mask((tw + 2, th + 2), 19))
        prev.paste(t, (pad + i * (tw + gap), pad), corner)
    prev.save(HERE / "search-preview.png", optimize=True)
    print("wrote search-preview.png", prev.size)


if __name__ == "__main__":
    main()
