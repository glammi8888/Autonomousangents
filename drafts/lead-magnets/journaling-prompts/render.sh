#!/bin/bash
# Rebuild journal-prompts.html, page PNGs (816 + 390), PDF. Run from anywhere.
cd "$(dirname "$0")"
python3 gen.py || exit 1
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
$C --window-size=1000,1200 --dump-dom file://$PWD/measure.html 2>/dev/null | grep -E "footTop|h1 right"
for i in $(seq -w 1 10); do
  $C --window-size=816,1056 --screenshot=$PWD/page-$i.png file://$PWD/pages/page-$i.html 2>/dev/null &
  $C --window-size=390,505 --screenshot=$PWD/pages/phone-$i.png file://$PWD/pages/phone-$i.html 2>/dev/null &
  wait
done
$C --no-pdf-header-footer --print-to-pdf=$PWD/2027-Journaling-Prompts.pdf file://$PWD/journal-prompts.html 2>/dev/null
