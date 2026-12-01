"""ISSUE11 App Store preview (draft): the website's Home + Explore scroll
(design/site-screens/v1, Megan Dec 1: "we created a video parallax of the home
screen" + "and the explore page too"), then Issue, Journal and Print.
886 x 1920 portrait, 30 fps, ~25 s, full screen (no device frame)."""
import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = Path(__file__).resolve().parents[3]
S = R / "design/site-screens/v1"; V4 = R / "design/app-store/screenshots-v4/screens"
OUT = Path(__file__).resolve().parent / "issue11-preview-886x1920.mp4"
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
def captioned(gen, text, y=None):
    """Megan Dec 1: no black pill, no text over the app. Same look as the
    screenshots she approved: paper band, big ink Inter Tight headline with
    tight tracking, the app screen below on the paper."""
    fo = cfont(92); tr = -0.045 * 92; x0 = 64; maxw = W - 2 * x0
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    def tl(t): return probe.textlength(t, font=fo) + tr * (len(t) - 1)
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if tl(t) <= maxw: cur = t
        else: lines.append(cur); cur = w_
    lines.append(cur)
    base = Image.new("RGB", (W, H), PAPER); bd = ImageDraw.Draw(base)
    ty = 150 if len(lines) == 2 else 190
    for k, ln in enumerate(lines):
        x = x0
        for n in range(len(ln)):   # tracked, kerning kept via prefix widths
            bd.text((x0 + probe.textlength(ln[:n], font=fo) + tr * n, ty + k * 92), ln[n], font=fo, fill=INK)
    sh_, top = 1440, 420
    sw_ = round(sh_ * SW / SH); sx = (W - sw_) // 2
    m = Image.new("L", (sw_, sh_), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, sw_ - 1, sh_ - 1), 56, fill=255)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((sx + 10, top + 24, sx + sw_ - 10, top + sh_ + 14), 60, fill=(0, 0, 0, 70))
    shadow = shadow.filter(ImageFilter.GaussianBlur(30))
    base = base.convert("RGBA"); base.alpha_composite(shadow); base = base.convert("RGB")
    for f in gen:
        out = base.copy()
        out.paste(f.resize((sw_, sh_), Image.LANCZOS), (sx, top), m)
        yield out
# Order from the ASO review: hook first (cover), Print last, 3-5 s per shot.
clips = [
    lambda: captioned(still_clip(V4 / "2-issue.jpg", 3.5, 1.0, 1.0), "You. On the cover.", 300),
    lambda: captioned(still_clip(V4 / "4-journal.jpg", 3.2, 1.0, 1.0), "Prompts that become pages.", 170),
    lambda: captioned(scroll_clip(S / "EX1Images-content.jpg", S / "EX1Images-overlay.png", 5.0, 0.4), "Your vision board, as a magazine.", 1250),
    lambda: captioned(scroll_clip(S / "MH2Home-content.jpg", S / "MH2Home-overlay.png", 4.0, 0.3, max_y=700), "Listen. Rehearse your next step.", 330),
    lambda: captioned(still_clip(V4 / "6-print-magazine.jpg", 4.0, 1.0, 1.0), "40 pages. Print it. Hold it.", 1050),
]
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
    "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
    "-shortest", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p", "-b:v", "11M", "-maxrate", "12M", "-bufsize", "24M",
    "-c:a", "aac", "-b:a", "128k", str(OUT)], stdin=subprocess.PIPE)
last, count = None, 0
for mk in clips:
    gen = mk() if last is None else xfade(last, mk())
    for f in gen:
        last = f
        p.stdin.write(f.tobytes()); count += 1
p.stdin.close(); p.wait()
print(OUT.name, count / FPS, "s")
