"""ISSUE11 App Store preview (draft): the website's Home + Explore scroll
(design/site-screens/v1, Megan Dec 1: "we created a video parallax of the home
screen" + "and the explore page too"), then Issue, Journal and Print.
886 x 1920 portrait, 30 fps, ~25 s, full screen (no device frame)."""
import subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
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
def captioned(gen, text, y=250):
    """Muted autoplay: every shot carries its screenshot headline (ASO review Dec 1)."""
    for f in gen:
        f = f.resize((W, H), Image.LANCZOS)
        d = ImageDraw.Draw(f); fo = cfont(54); pad = 40
        tw = d.textlength(text, font=fo)
        while tw > W - 2 * pad - 60:   # never wider than the screen
            fo = cfont(fo.size - 2); tw = d.textlength(text, font=fo)
        d.rounded_rectangle(((W - tw) / 2 - pad, y - 50, (W + tw) / 2 + pad, y + 50), 50, fill=(13, 13, 13))
        d.text((W / 2, y), text, font=fo, fill="white", anchor="mm")
        yield f
# Order from the ASO review: hook first (cover), Print last, 3-5 s per shot.
clips = [
    lambda: captioned(still_clip(V4 / "2-issue.jpg", 3.5, 1.0, 1.05), "You. On the cover.", 470),
    lambda: captioned(still_clip(V4 / "4-journal.jpg", 3.2), "Prompts that become pages.", 1470),
    lambda: captioned(scroll_clip(S / "EX1Images-content.jpg", S / "EX1Images-overlay.png", 5.0, 0.4), "Your vision board, as a magazine.", 1640),
    lambda: captioned(scroll_clip(S / "MH2Home-content.jpg", S / "MH2Home-overlay.png", 4.0, 0.3, max_y=700), "Listen. Rehearse your next step.", 400),
    lambda: captioned(still_clip(V4 / "6-print-magazine.jpg", 4.0, 1.0, 1.05), "40 pages. Print it. Hold it.", 1280),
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
