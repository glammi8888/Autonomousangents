# ISSUE11 magazine layouts v1: manifest for Replit

Package: two zips, because the upload host caps one file at 20 MB: `issue11-layouts-v1-ours.zip` (`ours/` + `ours-html/`) and `issue11-layouts-v1-megan.zip` (`megan/` + `megan-html/`). Each holds this MANIFEST. Prepared Dec 5, 2026; re-pulled from Megan's canvas Dec 5 afternoon (canvas version 1796457300-8096).

- Re-pull result: the picks did not change (same 20 L, same 51 Y, no crosses, no comment threads). Re-rendered from the live canvas: all 20 L pages (small nudges on the canvas since the first pass: running heads and page numbers, L01 headline and cover lines, L02 logo, L12 and L25 side labels) and Y09, Y10, Y42 (the face photo is now zoomed 1.32x). New on the canvas but NOT in this package: U01-U08 (deco set: hearts, waves, fruit) and B01-B16 (back covers), plus the Lulu print cover files. They are not picked yet; stickers and patterns are v1.1 (Megan, Dec 5).
- `ours-html/` and `megan-html/` hold each layout's source HTML (816x1056 for L pages, 1200x776 for Y spreads) for exact positions, fonts and sizes. Their `/_blob/...` images are sample photos and are not included: the PNGs show them. Never ship them.

- Every PNG is one portrait phone page, 750 px wide (375 pt at 2x), about 970 px tall, compressed to 256 colours. Both folders use the same page ratio.
- Megan's two-page spreads are split into two separate app pages: `-L` = left page, `-R` = right page. Single pages have no suffix.
- Photos and words on every page are sample content. Each photo box and text block is a slot the user fills.
- Rendered with `design/magazine/app-layouts/tools/render_png.py` (Playwright, `RENDER_PAGE_W=750`).

## Ours (20 picked layouts, L01 to L40)

- L01 · ours/L01.png · paper cover: ISSUE11 masthead top-left + issue no. + large photo + headline bottom-left + 2 cover lines bottom-right
- L02 · ours/L02.png · full-bleed photo cover: masthead top-centre + headline and subline bottom-left
- L05 · ours/L05.png · chapter opener on colour: framed photo + giant vertical chapter word on the right + title + 1 line of intro
- L07 · ours/L07.png · opener: short intro line top-left + photo top-right + one giant word at the bottom
- L09 · ours/L09.png · full-bleed photo + small caption box bottom-left (2 text slots)
- L12 · ours/L12.png · photo top half + big headline + 2 text columns + coloured side bar
- L14 · ours/L14.png · headline + standfirst + 1 text column on the left, tall photo on the right
- L16 · ours/L16.png · 2 photos side by side with captions + headline and 1 line below
- L18 · ours/L18.png · headline + 2 x 2 photo grid with a caption under each photo
- L19 · ours/L19.png · headline + contact sheet of 6 photos with captions + short note
- L21 · ours/L21.png · one giant word + small photo + 1 short text slot
- L24 · ours/L24.png · big pull quote on paper + source line + 1 text column + small photo bottom-right
- L25 · ours/L25.png · pull quote over a full-bleed photo + vertical credits on the edges
- L28 · ours/L28.png · list page: title + photo on the left + numbered list of 11 lines on the right + 1 short note
- L30 · ours/L30.png · journal entry as the hero: date and prompt + large journal text + small photo
- L33 · ours/L33.png · gift page: title + 3 phone-style text chats side by side + captions + 1 line
- L34 · ours/L34.png · gift page: title + 3 outfit photos in a row with captions + 1 closing line
- L37 · ours/L37.png · birthday opener on colour: giant number + "Happy birthday, name" + 1 line + tall photo
- L38 · ours/L38.png · closing page: stacked boxed words (one word per line) + small photo + sign-off line
- L40 · ours/L40.png · back cover: full-width photo top + ISSUE11 logo + tagline + issue line

## Megan's canvas (Y01 to Y51)

Included: all 51 Y ids (Y01 to Y51). Skipped page: Y43-L only, because the left page of that spread is an empty pink page (nothing to template). No Y layout is marked with a cross on the canvas, and there are no comment threads.

- Y01 · megan/Y01-L.png, Y01-R.png · photo + 2 text columns (L); 4 tilted sticker cards, each a photo + label (R)
- Y02 · megan/Y02-L.png, Y02-R.png · list of place names with every other word mirrored (L); contact sheet grid of small photos + page number (R)
- Y03 · megan/Y03-L.png, Y03-R.png · slanted bold headline + 2 text columns + symbol sticker box (L); 3 text columns (R)
- Y04 · megan/Y04-L.png, Y04-R.png · pink band with 2 small photos + short quote (L); full-bleed photo + vertical quote along the edge (R)
- Y05 · megan/Y05-L.png, Y05-R.png · 4-photo collage + scribble lines + quote box (L); full-bleed photo with scribble (R)
- Y06 · megan/Y06.png · single page on dark: kicker line + 2-photo panel + panel with title, 1 line and 2 photos
- Y07 · megan/Y07-L.png, Y07-R.png · B/W photo + red oval with 2-line phrase (L); photo + 2 text columns (R)
- Y08 · megan/Y08-L.png, Y08-R.png · overlapping photos + giant neon word across the spread + small kicker
- Y09 · megan/Y09-L.png, Y09-R.png · 1 long text column + 2 stacked photos (L); full-bleed face photo + 5 word stickers (R)
- Y10 · megan/Y10-L.png, Y10-R.png · number "01" + faded script word + text column + tall photo with red bar (L); photo + giant "02" + script word + 2 text columns on red (R)
- Y11 · megan/Y11.png · single page: title + phone frame photo + 4 quote bubbles + emoji bar
- Y12 · megan/Y12-L.png, Y12-R.png · film strip of small photos + script title + text + photo (L); 5-photo grid with 1 handwritten label (R)
- Y13 · megan/Y13-L.png, Y13-R.png · 3-photo grid on colour (L); photo framed by a quote running around its 4 sides (R)
- Y14 · megan/Y14-L.png, Y14-R.png · title + 2 text columns + arch cut-out photo (L); 4 arch cut-out photos (R)
- Y15 · megan/Y15-L.png, Y15-R.png · photo + scrawled name + short note + text columns, mirrored on both pages
- Y16 · megan/Y16-L.png, Y16-R.png · full-bleed photo fading to white (L); small cut-out photos with measure lines + title (R)
- Y17 · megan/Y17-L.png, Y17-R.png · 2 full-bleed photos joined by an arch cut-out across the gutter
- Y18 · megan/Y18-L.png, Y18-R.png · full-bleed B/W photo (L); 2 giant vertical words (R)
- Y19 · megan/Y19-L.png, Y19-R.png · highlighted headline + text column + photo (L); giant scribble word + photo + price tag (R)
- Y20 · megan/Y20-L.png, Y20-R.png · small title + scattered round cut-out photos + text column on both pages
- Y21 · megan/Y21-L.png, Y21-R.png · script name + big star + 2 text columns on red (L); full-bleed B/W photo + script word (R)
- Y22 · megan/Y22-L.png, Y22-R.png · kicker + classic text columns on both pages + one object photo across the gutter
- Y23 · megan/Y23-L.png, Y23-R.png · framed B/W photo + bold title (L); framed photo + overlaid title + 2 text columns + scribble across both (R)
- Y24 · megan/Y24-L.png, Y24-R.png · 4 vertical photo strips with page numbers on each page
- Y25 · megan/Y25-L.png, Y25-R.png · red spread: tiny script line top-left, one thin photo across the gutter, tiny script line bottom-right
- Y26 · megan/Y26-L.png, Y26-R.png · full-bleed photo + glitter birthday title (L); full-bleed photo + glitter phrase (R)
- Y27 · megan/Y27-L.png, Y27-R.png · giant word across the spread on yellow + rounded photo + small credit lines
- Y28 · megan/Y28-L.png, Y28-R.png · handwritten title + small credit (L); 3-photo grid + colour box with a short list (R)
- Y29 · megan/Y29-L.png, Y29-R.png · full-bleed photo (L); red page with 5 short serif lines (R)
- Y30 · megan/Y30.png · single page: sketched outline title + star + text column on dark + full-width photo at the bottom
- Y31 · megan/Y31-L.png, Y31-R.png · big hand-lettered phrase over B/W photo (L); B/W photo top + text column + heart drawing (R)
- Y32 · megan/Y32-L.png, Y32-R.png · condensed headline paragraph + small closing line (L); repeated script + condensed line stack (R)
- Y33 · megan/Y33-L.png, Y33-R.png · vertical red text columns + vertical title (L); full-bleed product photo (R)
- Y34 · megan/Y34.png · single page: red contents list, page numbers + titles, plus "& more"
- Y35 · megan/Y35-L.png, Y35-R.png · arch photo collage + 4-line title + blue dots on red (L); framed photo on red (R)
- Y36 · megan/Y36-L.png, Y36-R.png · B/W photo + script name over a pink box (L); pink box with serif quote (R)
- Y37 · megan/Y37-L.png, Y37-R.png · title + photo + 2 text columns on red (L); photo + white scribble line on red (R)
- Y38 · megan/Y38-L.png, Y38-R.png · big headline + standfirst + byline on hot pink (L); text columns + chrome word (R)
- Y39 · megan/Y39-L.png, Y39-R.png · warped repeating title on pink (L); 2 text columns in pink (R)
- Y40 · megan/Y40.png · single page: contributors list of names separated by pink marks
- Y41 · megan/Y41-L.png, Y41-R.png · spaced letter grid cover (L); blurred colour cover + small label (R)
- Y42 · megan/Y42-L.png, Y42-R.png · big quote headline + framed photo on pink (L); bold title + script subtitle + 2 text columns (R)
- Y43 · megan/Y43-R.png · black block with giant pink letters + 1 white text column (left page skipped: empty)
- Y44 · megan/Y44-L.png, Y44-R.png · full-bleed photo + letter card with script title, short letter and signature (L); full-bleed photo + title over it (R)
- Y45 · megan/Y45-L.png, Y45-R.png · dotted frame with title + 6 numbered reasons (L); 8-photo grid on pink (R)
- Y46 · megan/Y46-L.png, Y46-R.png · vertical title + taste grid of small photos with labels across both pages
- Y47 · megan/Y47-L.png, Y47-R.png · serif + script title + 6 highlighted sayings (L); full-bleed photo (R)
- Y48 · megan/Y48-L.png, Y48-R.png · photo grid of moments, 4 photos per page
- Y49 · megan/Y49-L.png, Y49-R.png · 2 photos + headline + 1 text column (L); framed photo + big word + 2 text columns on pink (R)
- Y50 · megan/Y50-L.png, Y50-R.png · 2 B/W photos, one with pink wash (L); photo fading from pink (R)
- Y51 · megan/Y51-L.png, Y51-R.png · big condensed phrase + big number + dense text columns (L); 3 photos + 3 text columns on hot pink (R)

## Notes for OPS before the send

- Megan's own designs, not changed by us, that look cropped on purpose or by accident: Y04-R (vertical quote runs off the top edge), Y09-R and Y18-L (face cropped above the eyes), Y27 (giant word cropped at the edges by design). Worth a glance from Megan; they render the same on her canvas.
- Re-pull her canvas at the cutoff: render again with `RENDER_PAGE_W=750 python3 tools/render_png.py <blob_dir> export/megan <files>`. Blob images come from the canvas asset store (Artifact read with the asset id as `path`), saved as `<id>.jpg` or `<id>.png` in one folder.
- The zip stays out of git (`.gitignore`); upload it from disk.
