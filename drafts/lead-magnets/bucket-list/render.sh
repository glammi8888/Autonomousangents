#!/bin/bash
# Rebuild the HTML, page PNGs (816 + 390 phone), the PDF and the contact sheet. Run from anywhere.
cd "$(dirname "$0")"
python3 gen_bucket.py || exit 1
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
$C --window-size=1000,1200 --dump-dom file://$PWD/measure.html 2>/dev/null | sed -n '/<pre id="measure">/,/<\/pre>/p' > measure.txt
for i in $(seq -w 1 11); do
  $C --window-size=816,1056 --screenshot=$PWD/page-$i.png file://$PWD/pages/page-$i.html 2>/dev/null &
  $C --window-size=390,505 --screenshot=$PWD/pages/phone-$i.png file://$PWD/pages/phone-$i.html 2>/dev/null &
  wait
done
$C --no-pdf-header-footer --print-to-pdf=$PWD/2027-Bucket-List.pdf file://$PWD/2027-bucket-list.html 2>/dev/null
montage page-*.png -thumbnail 390x -geometry +10+10 -tile 6x -background '#E9E6E1' contact-sheet.png
montage pages/phone-*.png -geometry +8+8 -tile 6x -background '#E9E6E1' pages/phones-sheet.png
