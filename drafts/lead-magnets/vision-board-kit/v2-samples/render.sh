#!/bin/bash
# Render the two v2 samples at US Letter 2x (1632x2112) + 390px phone check.
cd "$(dirname "$0")"
C="google-chrome --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=4000"
for p in cover picture-pack; do
  $C --window-size=816,1056 --force-device-scale-factor=2 --screenshot=$PWD/$p.png file://$PWD/$p.html 2>/dev/null
done
