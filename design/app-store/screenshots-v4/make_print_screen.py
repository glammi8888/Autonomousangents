"""Screen 6 phone content: the app's print screen with Megan's printed-magazine
photo inside it (Megan, Dec 1: "in the screenshot not as a background")."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
HERE = Path(__file__).resolve().parent
FONT = HERE / "assets" / "InterTight.ttf"
def font(size, w):
    f = ImageFont.truetype(str(FONT), size); f.set_variation_by_axes([w]); return f
src = Image.open(HERE / "screens" / "6-print.jpg").convert("RGB")
W, H = src.size
im = Image.new("RGB", (W, H), (10, 10, 10))
top = src.crop((0, 0, W, 480))
mask = Image.new("L", top.size, 255)
md = ImageDraw.Draw(mask)
for i in range(70):
    md.line((0, 480 - 70 + i, W, 480 - 70 + i), fill=int(255 * (1 - i / 70)))
im.paste(top, (0, 0), mask)
d = ImageDraw.Draw(im)
# keep the "ISSUE 01 · COMPLETE / YOUR PERSONAL MAGAZINE" row crisp
im.paste(src.crop((0, 445, W, 475)), (0, 445))
sp = Image.open(HERE / "assets" / "print-spread-megan.webp").convert("RGB")
sw = W - 64; sp = sp.resize((sw, round(sw * sp.height / sp.width)), Image.LANCZOS)
m = Image.new("L", sp.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, sp.width - 1, sp.height - 1), 14, fill=255)
im.paste(sp, (32, 486), m)
y = 486 + sp.height + 14
d.text((36, y), "40 of 40.", font=font(66, 700), fill="white")
d.text((36, y + 76), "Your issue is ready to print.", font=font(31, 650), fill="white")
d.rounded_rectangle((36, 1036, W - 36, 1110), 39, fill="white")
d.text((W // 2, 1073), "Order my print · $29.99", font=font(25, 600), fill=(12, 14, 13), anchor="mm")
d.text((W // 2, 1146), "Printed and shipped to you. Issue 02 starts after your order.", font=font(18, 450), fill=(225, 225, 225), anchor="mm")
d.rounded_rectangle((W // 2 - 100, 1244, W // 2 + 100, 1251), 4, fill="white")
im.save(HERE / "screens" / "6-print-magazine.jpg", quality=95)
print("wrote screens/6-print-magazine.jpg")
