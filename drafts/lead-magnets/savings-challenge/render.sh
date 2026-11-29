#!/bin/bash
# Rebuild HTML, page PNGs (816 desktop + 390 phone) and the PDF. Run from anywhere.
cd "$(dirname "$0")"
python3 gen_savings.py || exit 1
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
for i in 01 02 03 04 05 06 07 08; do
  $C --window-size=816,1056 --screenshot=$PWD/page-$i.png file://$PWD/pages/page-$i.html 2>/dev/null &
  $C --window-size=390,505 --screenshot=$PWD/pages/phone-$i.png file://$PWD/pages/phone-$i.html 2>/dev/null &
  wait
done
$C --no-pdf-header-footer --print-to-pdf=$PWD/2027-Savings-Challenge.pdf file://$PWD/savings-challenge.html 2>/dev/null
