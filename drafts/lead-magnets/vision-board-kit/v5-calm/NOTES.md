# Vision Board Kit v5, calm and classy, 14 pages (Dec 31, 2026). Full kit built on Megan's "do the whole kit". Not live yet.
Megan on v4: "its too much", then "Make it calmer" and "still WOW but calmer, more classy".
Rules: at most one chrome piece per page, plain warm paper or soft pink, serif titles (Instrument Serif), one photo that fills a page to open Glow up, Money and My life, then a quiet page of cut-out photos. No overlaps, tilts, shiny fabric or sticker piles.
Rebuild: `python3 build.py && node render.js && node pdf.js`. New magazine cover: `node render.js mag`, then run ../v4-chrome/magazine-3d.py pointed at magcover.png and a/mag-calm.png.
Uses pictures from v4-chrome/a and v3-guide/img (links). No brand guide photos, no real brand icons.
To go live: swap the PDF behind /vision-board-kit; page address and title must not change; update the page's preview image and any page count or old launch date there.
