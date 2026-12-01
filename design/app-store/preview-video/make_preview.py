"""ISSUE11 App Store preview (draft): the website's Home + Explore scroll
(design/site-screens/v1, Megan Dec 1: "we created a video parallax of the home
screen" + "and the explore page too"), then Issue, Journal and Print.
886 x 1920 portrait, 30 fps, ~25 s, full screen (no device frame)."""
import subprocess, math
from pathlib import Path
from PIL import Image
R = Path(__file__).resolve().parents[3]
S = R / "design/site-screens/v1"; V4 = R / "design/app-store/screenshots-v4/screens"
OUT = Path(__file__).resolve().parent / "issue11-preview-886x1920.mp4"
W, H, FPS = 886, 1920, 30
SW, SH = 585, 1266
def ease(t): return 0.5 - 0.5 * math.cos(math.pi * min(max(t, 0), 1))
def scroll_clip(content, overlay, secs, hold=0.8):
    c = Image.open(content).convert("RGB"); o = Image.open(overlay).convert("RGBA")
    span = c.height - SH; n = round(secs * FPS)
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
clips = [
    lambda: scroll_clip(S / "MH2Home-content.jpg", S / "MH2Home-overlay.png", 8.0),
    lambda: scroll_clip(S / "EX1Images-content.jpg", S / "EX1Images-overlay.png", 6.5),
    lambda: still_clip(V4 / "2-issue.jpg", 3.5),
    lambda: still_clip(V4 / "4-journal.jpg", 3.0),
    lambda: still_clip(V4 / "6-print-magazine.jpg", 3.5, 1.0, 1.06),
]
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
    "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
    "-shortest", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p", "-crf", "16",
    "-c:a", "aac", "-b:a", "128k", str(OUT)], stdin=subprocess.PIPE)
last, count = None, 0
for mk in clips:
    gen = mk() if last is None else xfade(last, mk())
    for f in gen:
        last = f
        p.stdin.write(f.resize((W, H - 3), Image.LANCZOS).crop((0, 0, W, H - 3)).resize((W, H)).tobytes()); count += 1
p.stdin.close(); p.wait()
print(OUT.name, count / FPS, "s")
