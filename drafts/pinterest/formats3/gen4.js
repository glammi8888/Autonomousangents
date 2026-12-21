// Font options on the liked cover composition (Megan Dec 21: "just give me different fonts solutions"). Same cover (journal, pink), 4 font pairs.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const st=(n,css,w)=>`<img src="${SK}${n}.png" style="position:absolute;${css};width:${w}px;z-index:3">`;
const FONTS=`family=Bodoni+Moda:ital,wght@0,700;1,700&family=Special+Elite&family=Abril+Fatface&family=Courier+Prime:wght@700&family=Bebas+Neue&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@700&family=Cormorant+Garamond:ital,wght@0,700;1,700&family=Permanent+Marker&family=Inter+Tight:wght@800`;
const stk=st('Little joys/Reading-time','left:70px;top:480px',320)+st('Love and life/Love-letter','left:440px;top:470px',250)+st('Little joys/Sleep-mask','right:70px;top:500px',280)+st('Career and money/Camera','left:90px;top:790px',280)+st('Treats/Strawberry-matcha','left:420px;top:740px',160)+st('Beauty/Skincare','right:80px;top:770px',270);
const page=(tagF,titleF,titleCss,subF)=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS}&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;color:#111;background:linear-gradient(180deg,#fff0f6,#f9cfe0)}.abs{position:absolute}.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:90px;background:#111;color:#fff;font-family:'Inter Tight';font-weight:800;font-size:42px;padding:26px 44px;border-radius:60px;width:900px;text-align:center;line-height:1.1;z-index:5}</style></head><body><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border:3px solid #111;z-index:1"></div>
<div class="abs" style="left:0;right:0;top:80px;text-align:center"><img src="${LOGO}" style="height:230px"></div>
<div class="abs" style="left:0;right:0;top:350px;text-align:center;font-family:${tagF};font-size:50px;letter-spacing:.12em">THE 2027 ISSUE</div>${stk}
<div class="abs" style="left:40px;right:40px;top:1060px;text-align:center;font-family:${titleF};${titleCss}">the journal issue</div>
<div class="abs" style="left:0;right:0;top:1215px;text-align:center;font-family:${subF};font-size:34px;font-weight:700">30 prompts + a letter from future you</div>
<div class="pill">free 2027 journal prompts at issue11.app/journal-prompts</div><script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`;
const O={
'F-A-bodoni':page("'Space Mono',monospace","'Bodoni Moda',serif","font-weight:700;font-size:82px;line-height:1;white-space:nowrap","'Space Mono',monospace"),
'F-B-typewriter':page("'Special Elite',cursive","'Abril Fatface',serif","font-size:88px;line-height:1;white-space:nowrap","'Special Elite',cursive"),
'F-C-condensed':page("'Courier Prime',monospace","'Bebas Neue',sans-serif","font-size:118px;line-height:1;white-space:nowrap","'Courier Prime',monospace"),
'F-D-italic':page("'Cormorant Garamond',serif","'Instrument Serif',serif","font-style:italic;font-size:112px;line-height:1;white-space:nowrap","'Cormorant Garamond',serif")};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,html] of Object.entries(O)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,html);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
