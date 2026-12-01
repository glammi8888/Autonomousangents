"""ISSUE11 App Store preview (draft): the website's Home + Explore scroll
(design/site-screens/v1, Megan Dec 1: "we created a video parallax of the home
screen" + "and the explore page too"), then Issue, Journal and Print.
886 x 1920 portrait, 30 fps, ~25 s, full screen (no device frame)."""
import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = Path(__file__).resolve().parents[3]
S = R / "design/site-screens/v1"; V4 = R / "design/app-store/screenshots-v4/screens"
import os
# Megan Dec 1, word for word: "It's like Pinterest meets a habit tracker, except your
# progress becomes a personalized magazine." Social cut uses it as is; the App Store
# cut drops the other brand name (Apple rejects other companies' names in metadata).
APPSTORE = os.environ.get("CUT", "appstore") == "appstore"
END_LINE = ("ISSUE11 turns your vision board into a personal magazine, with one small step at your own pace." if APPSTORE
            else "It\u2019s like Pinterest meets a habit tracker, except your progress becomes a personalized magazine.")
OUT = Path(__file__).resolve().parent / ("issue11-preview-886x1920.mp4" if APPSTORE else "issue11-social-886x1920.mp4")
W, H, FPS = 886, 1920, 30
SW, SH = 585, 1266
def ease(t): return 0.5 - 0.5 * math.cos(math.pi * min(max(t, 0), 1))
def scroll_clip(content, overlay, secs, hold=0.8, max_y=None):
    c = Image.open(content).convert("RGB"); o = Image.open(overlay).convert("RGBA")
    span = min(c.height - SH, max_y or 10**9); n = round(secs * FPS)
    for i in range(n):
        t = i / FPS
        y = round(span * ease((t - hold) / (secs - 2 * hold)))
        f = c.crop((0, y, SW, y + SH)).convert("RGBA"); f.alpha_composite(o)
        yield f.convert("RGB")
def still_clip(path, secs, z0=1.0, z1=1.04):
    im = Image.open(path).convert("RGB"); n = round(secs * FPS)
    for i in range(n):
        z = z0 + (z1 - z0) * ease(i / n)
        w, h = SW / z, SH / z; x0, y0 = (SW - w) / 2, (SH - h) / 2
        yield im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h))).resize((SW, SH), Image.LANCZOS)
def xfade(a_last, b_gen, frames=8):
    first = next(b_gen)
    for i in range(frames):
        yield Image.blend(a_last, first, (i + 1) / frames)
    yield first
    yield from b_gen
FONT = R / "design/app-store/screenshots-v4/assets/InterTight.ttf"
def cfont(size):
    f = ImageFont.truetype(str(FONT), size); f.set_variation_by_axes([720]); return f
PAPER, INK = (246, 246, 246), (12, 14, 13)
def captioned(gen, text, y=None, sub=None):
    """Megan Dec 1: no black pill, no text over the app. Same look as the
    screenshots she approved: paper band, big ink Inter Tight headline with
    tight tracking, the app screen below on the paper."""
    fo = cfont(92); tr = -0.045 * 92; x0 = 64; maxw = W - 2 * x0
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    def tl(t): return probe.textlength(t, font=fo) + tr * (len(t) - 1)
    lines = []
    for part in text.split("\n"):   # "\n" forces a break (no orphan words)
        cur = ""
        for w_ in part.split():
            t = (cur + " " + w_).strip()
            if tl(t) <= maxw: cur = t
            else: lines.append(cur); cur = w_
        lines.append(cur)
    base = Image.new("RGB", (W, H), PAPER); bd = ImageDraw.Draw(base)
    ty = 150 if (len(lines) == 2 or sub) else 190
    if sub: ty = 130
    for k, ln in enumerate(lines):   # one call per line: the font's kerning stays intact
        bd.text((x0, ty + k * 92), ln, font=fo, fill=INK)
    if sub:
        sf = ImageFont.truetype(str(FONT), 56); sf.set_variation_by_axes([620])
        bd.text((x0 + 2, ty + len(lines) * 92 + 22), sub, font=sf, fill=(52, 52, 50))
    sh_, top = 1440, 420
    sw_ = round(sh_ * SW / SH); sx = (W - sw_) // 2
    m = Image.new("L", (sw_, sh_), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, sw_ - 1, sh_ - 1), 56, fill=255)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((sx + 10, top + 24, sx + sw_ - 10, top + sh_ + 14), 60, fill=(0, 0, 0, 70))
    shadow = shadow.filter(ImageFilter.GaussianBlur(30))
    base = base.convert("RGBA"); base.alpha_composite(shadow); base = base.convert("RGB")
    head = base.crop((0, 0, W, top - 10))
    blank = Image.new("RGB", head.size, PAPER)
    for idx, f in enumerate(gen):
        out = base.copy()
        if idx < 5 and text != "You. On the cover.":   # first frame = poster, fully visible   # TikTok-style pop: headline slides up into place
            k = (idx + 1) / 5
            out.paste(blank, (0, 0))
            out.paste(Image.blend(blank, head, k).crop((0, 0, W, head.height - round(36 * (1 - k)))), (0, round(36 * (1 - k))))
        out.paste(f.resize((sw_, sh_), Image.LANCZOS), (sx, top), m)
        yield out

LOGO = R / "design/app-store/screenshots-v4/assets/logo.png"
def end_card(secs, line):
    """Closing card: Megan's approved short description (Nov 21, word for word)."""
    from PIL import ImageOps
    im = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(im)
    src = Image.open(LOGO).convert("L"); lw = 640
    lg = src.resize((lw, round(lw * src.height / src.width)), Image.LANCZOS)
    im.paste(Image.new("RGB", lg.size, INK), ((W - lw) // 2, 520), ImageOps.invert(lg))
    fo = cfont(66); words, lines, cur = line.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if d.textlength(t, font=fo) <= W - 150: cur = t
        else: lines.append(cur); cur = w_
    lines.append(cur)
    y = 520 + lg.height + 100
    # Megan Dec 1: write it as "Long story short:" then the line.
    d.text((W // 2, y), "Long story short:", font=cfont(50), fill=(194, 32, 126), anchor="mt"); y += 96
    for ln in lines:
        d.text((W // 2, y), ln, font=fo, fill=INK, anchor="mt"); y += 80
    for _ in range(round(secs * FPS)):
        yield im
# Megan Dec 1: "edited like a TikTok" + "a bit more fast paced": hard cuts,
# 1.3-2.5 s beats, headline pops in on every cut. No zooms. Only screens
# without the old "gym" sample text.
C5 = S / "c5-new-page-layout.jpg"; C2 = S / "c2-explore-saved.jpg"; X3 = S / "x3-listen.jpg"
clips = [
    lambda: captioned(still_clip(V4 / "2-issue.jpg", 1.8, 1.0, 1.0), "You. On the cover.", sub="Your own 40-page magazine."),
    lambda: captioned(still_clip(C5, 1.4, 1.0, 1.0), "Laid out like a magazine."),
    lambda: captioned(scroll_clip(S / "EX1Images-content.jpg", S / "EX1Images-overlay.png", 2.4, 0.15), "Save what\nyou love."),
    lambda: captioned(still_clip(C2, 1.4, 1.0, 1.0), "Sorted into boards for you."),
    lambda: captioned(still_clip(V4 / "4-journal.jpg", 1.6, 1.0, 1.0), "Prompts that become pages."),
    lambda: captioned(still_clip(X3, 1.5, 1.0, 1.0), "Listen. Rehearse your next step."),
    lambda: captioned(scroll_clip(S / "MH2Home-content.jpg", S / "MH2Home-overlay.png", 2.2, 0.15, max_y=700), "One small action.\nYour pace."),
    lambda: captioned(still_clip(V4 / "6-print-magazine.jpg", 2.4, 1.0, 1.0), "40 pages. Print it. Hold it."),
    lambda: end_card(2.2, END_LINE),
]
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
    "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
    "-shortest", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p", "-b:v", "11M", "-maxrate", "12M", "-bufsize", "24M",
    "-c:a", "aac", "-b:a", "128k", str(OUT)], stdin=subprocess.PIPE)
last, count = None, 0
for mk in clips:
    gen = mk()   # hard cuts
    for f in gen:
        last = f
        p.stdin.write(f.tobytes()); count += 1
p.stdin.close(); p.wait()
print(OUT.name, count / FPS, "s")
