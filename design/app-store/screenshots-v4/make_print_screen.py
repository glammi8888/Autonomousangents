"""Screen 6 phone content: the app's print screen with Megan's printed-magazine
photo inside it (Megan, Dec 1: "in the screenshot not as a background",
then "make the screen and background more aesthetic").
Pale pink paper like the landing page, ink wavy masthead, the printed spread
as the hero, ink pill button."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
HERE = Path(__file__).resolve().parent
FONT = HERE / "assets" / "InterTight.ttf"
INK = (13, 13, 13)
def font(size, w):
    f = ImageFont.truetype(str(FONT), size); f.set_variation_by_axes([w]); return f
W, H = 585, 1266
# Pale pink paper, warmed toward the photo's pink so the spread sits on it.
top_c, bot_c = (246, 230, 228), (232, 196, 190)
im = Image.new("RGB", (W, H))
d = ImageDraw.Draw(im)
for y in range(H):
    t = y / H
    d.line((0, y, W, y), fill=tuple(round(a + (b - a) * t) for a, b in zip(top_c, bot_c)))
# Status bar
d.text((74, 40), "9:41", font=font(30, 600), fill=INK, anchor="mm")
d.rounded_rectangle((478, 30, 516, 50), 6, outline=INK, width=2); d.rectangle((482, 34, 508, 46), fill=INK)
# wifi (three arcs + dot), like screens 1-5
for r in (14, 9):
    d.arc((462 - r, 46 - r, 462 + r, 46 + r), 225, 315, fill=INK, width=3)
d.ellipse((459, 43, 465, 49), fill=INK)
for i, h in enumerate((8, 12, 16, 20)):
    d.rectangle((406 + i * 8, 50 - h, 411 + i * 8, 50), fill=INK)
# Wavy masthead in ink
src = Image.open(HERE / "assets" / "logo.png").convert("L")
lw = 340; lg = src.resize((lw, round(lw * src.height / src.width)), Image.LANCZOS)
mask = ImageOps.invert(lg)
im.paste(Image.new("RGB", lg.size, INK), ((W - lw) // 2, 92), mask)
y0 = 92 + lg.height + 18
d.text((36, y0), "ISSUE 01 · COMPLETE", font=font(17, 600), fill=INK)
d.text((W - 36, y0), "YOUR PERSONAL MAGAZINE", font=font(17, 600), fill=INK, anchor="ra")
d.line((36, y0 + 34, W - 36, y0 + 34), fill=INK, width=2)
# The printed spread, feathered into the paper, with a soft shadow.
sp = Image.open(HERE / "assets" / "print-spread-megan.webp").convert("RGB")
sw = W + 40
sp = sp.resize((sw, round(sw * sp.height / sp.width)), Image.LANCZOS)
sy = y0 + 56
fm = Image.new("L", sp.size, 255); fd = ImageDraw.Draw(fm)
for i in range(40):
    v = round(255 * i / 40)
    fd.rectangle((i, i, sp.width - 1 - i, sp.height - 1 - i), outline=v)
im.paste(sp, ((W - sw) // 2, sy), fm)
y = sy + sp.height + 6
d.text((36, y), "40 of 40.", font=font(70, 720), fill=INK)
d.text((38, y + 84), "Your issue is ready to print.", font=font(30, 600), fill=INK)
d.rounded_rectangle((36, 1036, W - 36, 1110), 37, fill=INK)
d.text((W // 2, 1073), "Order my print · $29.99", font=font(25, 600), fill="white", anchor="mm")
d.text((W // 2, 1146), "Printed and shipped to you. Issue 02 starts after your order.", font=font(18, 480), fill=(94, 94, 94), anchor="mm")
d.rounded_rectangle((W // 2 - 100, 1244, W // 2 + 100, 1251), 4, fill=INK)
im.save(HERE / "screens" / "6-print-magazine.jpg", quality=95)
print("wrote screens/6-print-magazine.jpg", "spread bottom", sy + sp.height)
