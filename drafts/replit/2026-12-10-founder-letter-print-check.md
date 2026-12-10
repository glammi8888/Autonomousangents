# Founder's letter in print: build check (Dev Lead, Dec 10, 2026)

Sent in the same message as the back cover (drafts/replit/2026-12-10-backcover-print-SENT.md): both change the same print files, so one round and one Lulu sandbox order. Megan: "A works". Copy source: design/copy/2026-12-10-founder-letter.md.
Replit results: artifacts/issue11/docs/2026-12-10-print-cover-letter.md. Code read with read_app_file.

## Page math (confirmed)
PDF = front cover + title page + letter + 40 pages + back cover = 44. Lulu interior = 42: title = interior 1 (right), letter = interior 2 (left), her p.1 = interior 3 (right), p.2|p.3 = interior 4|5 … p.38|p.39 = interior 40|41, p.40 = interior 42 (left). 42 is even and inside Lulu's 32 to 800 perfect-bound range.

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Title page right, letter left facing p.1 | done | lib/pdfDocument.ts `data-title-page`, `data-founders-letter`; sandbox render check in the results file |
| 2 | Letter word for word, 4 lines, signature on its own line, no dash | done (per results + test) | results file quotes the 4 lines exactly; tests/print-cover-letter.test.cjs checks the text |
| 3 | Inter Tight, calm, inside 0.5 in | done | 128 x 112 px padding (over 1 in inside the trim), ink on #F3F3F1, no photo |
| 4 | Not counted in her 40; Reader / See all pages unchanged | done | only pdfDocument.ts / issuePdf.ts changed on the app side |
| 5 | lulu.ts + worker.ts use the real interior count | done | lulu.dimensions(interiorPageCount), lulu.shipping(address, interiorPageCount); worker inspects the PDF (inspectInteriorPageCount in documents.ts) |
| 6 | Also in "Download my issue" PDF | done | both use issueDocument via withPdf |
| 7 | Lulu SANDBOX order | done | job 379275, Lulu returned interior 42, errors []. Sandbox cost: $5.66 print + $5.69 MAIL shipping = $11.35 (inside $29.99) |

## Suggestions
- The letter is signed "Megan, Founder" in every gift issue too; line 3 already covers gift issues, so nothing to change. Recommend leaving it.
