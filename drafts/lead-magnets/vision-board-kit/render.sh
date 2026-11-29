#!/bin/bash
# Rebuild kit.html + page PNGs (816 desktop, 390 phone) + contact sheet + PDF. Run from anywhere.
cd "$(dirname "$0")"
python3 gen_vb.py || exit 1
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
for i in $(seq -w 1 10); do
  $C --window-size=816,1056 --screenshot=$PWD/page-$i.png file://$PWD/pages/page-$i.html 2>/dev/null &
  $C --window-size=390,505 --screenshot=$PWD/pages/phone-$i.png file://$PWD/pages/phone-$i.html 2>/dev/null &
  wait
done
$C --no-pdf-header-footer --print-to-pdf=$PWD/2027-Vision-Board-Kit.pdf file://$PWD/kit.html 2>/dev/null
montage page-*.png -thumbnail 400x -geometry +10+10 -tile 5x -background '#E9E6E1' contact-sheet.png
montage pages/phone-*.png -geometry +8+8 -tile 5x -background '#E9E6E1' pages/phones-sheet.png
