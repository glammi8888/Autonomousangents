#!/bin/bash
# Rebuild calendar.html + page PNGs (816 desktop, 390 phone) + PDF. Run from anywhere.
cd "$(dirname "$0")"
python3 gen_cal.py || exit 1
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
$C --window-size=1000,1200 --dump-dom file://$PWD/measure.html 2>/dev/null | grep -E "footTop|flowBottom|h1right" > pages/measure.txt
for i in $(seq -w 1 16); do
  $C --window-size=816,1056 --screenshot=$PWD/page-$i.png file://$PWD/pages/page-$i.html 2>/dev/null &
  $C --window-size=390,505 --screenshot=$PWD/pages/phone-$i.png file://$PWD/pages/phone-$i.html 2>/dev/null &
  wait
done
$C --print-to-pdf=$PWD/2027-Calendar.pdf --no-pdf-header-footer file://$PWD/calendar.html 2>/dev/null
