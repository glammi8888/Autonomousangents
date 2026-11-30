#!/usr/bin/env python3
"""ISSUE11 App Store screenshots v2 (6.9-inch set, 1320 x 2868).

Style source: the live landing page https://issue11.app (Inter Tight, off-white
#F6F6F6 / ink #0C0E0D / magenta #C2207E, "— 01 / LABEL" section markers,
wavy ISSUE11 logo, phones over collage photos in rounded panels).

Each app screen is ONE swappable file in screens/. Replace them with real
TestFlight captures (same file names, any portrait iPhone size) and re-run:
    python3 generate.py
Outputs: 01.png ... 06.png and contact-sheet.png in this folder.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

HERE = Path(__file__).resolve().parent
W, H = 1320, 2868
FONT = HERE / "assets" / "InterTight.ttf"   # variable font, weight axis 100-900

LIGHT, INK, PINK = (246, 246, 246), (12, 14, 13), (194, 32, 126)
GREY_L, GREY_D = (97, 96, 93), (170, 170, 166)

SCREENS = [
    dict(n=1, label="01 / HOME", screen="1-home.jpg", bg="bg-clippings.jpg", dark=False,
         caption="Your vision board, made into your own magazine."),
    dict(n=2, label="02 / YOUR ISSUE", screen="2-issue.jpg", bg="bg-polaroids-covered.jpg", dark=True,
         caption="Make your own personal magazine."),
    dict(n=3, label="03 / FOCUS", screen="3-focus.jpg", bg="bg-pink-torn-paper.jpg", dark=False,
         bg_box=(0.42, 0.22, 1.0, 0.80), caption="Your manifestation journal, one small action a week."),
    dict(n=4, label="04 / JOURNAL", screen="4-journal.jpg", bg="bg-paint-scraps.jpg", dark=False,
         caption="Journal prompts that turn into pages."),
    dict(n=5, label="05 / EXPLORE", screen="5-explore.jpg", bg="bg-clippings-wall.jpg", dark=False,
         bg_box=(0.0, 0.0, 1.0, 0.62),  # leaves out the red magazine headlines
         caption="Save it to your mood board. It fills your Issue."),
    dict(n=6, label="06 / YOUR PRINT", screen="6-print.jpg", bg="bg-black-pink-glow.jpg", dark=True,
         caption="40 pages, like a scrapbook you can hold.",
         note="(Printed Issue sold separately)"),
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


def build(cfg):
    dark = cfg["dark"]
    bg, fg = (INK, (255, 255, 255)) if dark else (LIGHT, INK)
    sub = GREY_D if dark else GREY_L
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

    # Caption: Inter Tight, tight tracking, like the landing headlines,
    # centred in the space between the top row and the phone.
    ph = phone(HERE / "screens" / cfg["screen"], dark)
    py = H - 96 - ph.height
    size = 134
    cf = font(size, 620)
    tr = -0.045 * size
    lines = wrap(d, cfg["caption"], cf, tr, W - 2 * MARGIN)
    lh = round(size * 1.0)
    nf = font(48, 500)
    block = lh * len(lines) + (84 if cfg.get("note") else 0)
    y = 250 + (py - 250 - block) // 2 - 10
    for ln in lines:
        text_tracked(d, (MARGIN, y), ln, cf, fg, tr)
        y += lh
    if cfg.get("note"):
        text_tracked(d, (MARGIN, y + 30), cfg["note"], nf, sub, -0.5)

    # Collage panel (rounded, like the landing cards) + phone over it.
    panel_top = py + 330
    px0, px1 = 64, W - 64
    pw, phh = px1 - px0, H - 64 - panel_top
    photo = Image.open(HERE / "assets" / cfg["bg"]).convert("RGB")
    if cfg.get("bg_box"):   # keep faces out of the visible panel edges
        x0, y0, x1, y1 = cfg["bg_box"]
        photo = photo.crop((round(x0 * photo.width), round(y0 * photo.height),
                            round(x1 * photo.width), round(y1 * photo.height)))
    if cfg.get("bg_flip"):
        photo = ImageOps.mirror(photo)
    photo = cover(photo, (pw, phh))
    im.paste(photo, (px0, panel_top), rounded_mask((pw, phh), 28))

    # Soft shadow under the phone.
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    phx = (W - ph.width) // 2
    ImageDraw.Draw(sh).rounded_rectangle(
        (phx + 10, py + 30, phx + ph.width - 10, py + ph.height + 20), 130, fill=(0, 0, 0, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(36))
    im.paste(sh, (0, 0), sh)
    im.paste(ph, (phx, py), ph)
    return im


def main():
    outs = []
    for cfg in SCREENS:
        im = build(cfg)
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


if __name__ == "__main__":
    main()
