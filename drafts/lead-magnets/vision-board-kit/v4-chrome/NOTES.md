# Vision Board Kit v4, the chrome issue, 12 pages (Dec 31, 2026). Waiting for Megan's OK, live kit unchanged.
Brief, Megan word for word: "ok make it better and more WOW / Think of COVER STUDIO on the website and its wow factor / Don't hesitate to add some Chrome objects (like Lucky Star) / Make it look less like an etsy free template, / Push your creative boundaries" and "i also got a bunch of icons we created".
- Rebuild: `python3 build.py && node render.js && node pdf.js` (render takes page numbers too). Copy and layout: build.py. Sticker choice: sheets.py.
- Chrome objects are real 3D renders made for this kit (chrome-objects.py, Blender via pip `bpy`; magazine-3d.py for the back page). Reuse a/*.png anywhere. The ISSUE11 logo is a still from Megan's own chrome logo file, not redrawn.
- Textures and photos: Megan's Drive. 78 of her icons are on pages 8 and 9 (graphics with real brand names left out).
- PDF pages are images at 240 dpi with alt text and a working guest list link on page 12. Photos are 816 to 1232 px, so the cover prints a little soft.
- Heavy on ink: most pages are full colour to the edge.
- To go live: swap the PDF behind /vision-board-kit. Page address and title must not change. The page's preview image and any "10 pages" text need updating too.
