# Vision Board Kit v5, calm and classy, 14 pages (Dec 31, 2026). Full kit built on Megan's "do the whole kit". Not live yet.
Megan on v4: "its too much", then "Make it calmer" and "still WOW but calmer, more classy".
Rules: at most one chrome piece per page, plain warm paper or soft pink, serif titles (Instrument Serif), one photo that fills a page to open Glow up, Money and My life, then a quiet page of cut-out photos. No overlaps, tilts, shiny fabric or sticker piles.
Rebuild: `python3 build.py && node render.js && node pdf.js`. New magazine cover: `node render.js mag`, then run ../v4-chrome/magazine-3d.py pointed at magcover.png and a/mag-calm.png.
Chrome: only pieces Megan made with ChatGPT (gpt/ folder: Lucky Star from the brand guide, melting heart, star safety pin, shooting star) plus her chrome logo. Our own Blender chrome was removed. Missing pieces: CHROME-PROMPTS.md. Photos from v3-guide/img (links).
To go live: swap the PDF behind /vision-board-kit; page address and title must not change; update the page's preview image and any page count or old launch date there.
