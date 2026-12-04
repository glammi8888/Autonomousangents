// Editorial v3 (Megan, Dec 4: "sweet spot between this round and the last one": photo acts out the line, small kit cover
// in a corner, bigger headline higher up and readable on a phone, short "free kit, issue11.app" line, keep the strong hooks).
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const PINS=[
 ['EP01-journal-2026-cost',f('drafts/lead-magnets/journaling-prompts/img/src-pinkfur-cc0406e9_2.png'),'45% 50%','JOURNAL PROMPT NO. 1','what did 2026 cost you that nobody saw?',f('drafts/lead-magnets/journaling-prompts/page-01.png'),'29 more prompts in the free kit','issue11.app/journal-prompts'],
 ['EP02-vision-board-wall',f('drafts/landing/photos/S3e-polaroids-black.jpg'),'50% 50%','THE 2027 VISION BOARD','your 2027 vision board, ready to print tonight',f('drafts/lead-magnets/vision-board-kit/page-01.png'),'boards, pictures and a next step for each','issue11.app/vision-board-kit'],
 ['EP03-pov-january',f('drafts/issue11-blog/images/src-mirror-notes-pink-megan.png'),'50% 50%','POV','you stopped waiting for january and started tonight','file://'+R+'/drafts/pinterest/kit-mockups/gu-01.png','the free 30-day life glow up kit','issue11.app/rebrand-kit'],
 ['EP04-money-question',f('drafts/lead-magnets/vision-board-kit/img/pack-mj10.jpg'),'50% 35%','THE MONEY QUESTION','what do you secretly think you don’t deserve to earn?',f('drafts/lead-magnets/journaling-prompts/page-01.png'),'4 more money prompts in the free kit','issue11.app/journal-prompts'],
];
const html=([id,img,pos,lab,line,cover,pay,link])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#F5F5F3;font-family:'Inter Tight';color:#0D0D0D}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:24px;letter-spacing:.14em;color:#C2207E}</style></head><body>
<div id="top" style="position:absolute;left:0;right:0;top:0;padding:50px 60px 40px">
<div style="display:flex;justify-content:space-between;align-items:center"><img src="${LOGO}" style="height:46px"><span class="lab">${lab}</span></div>
<div style="margin-top:34px;font-weight:700;font-size:92px;line-height:.98;letter-spacing:-.035em;text-wrap:balance">${line}</div></div>
<img id="ph" src="${img}" style="position:absolute;left:0;right:0;bottom:0;width:1000px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;left:60px;bottom:60px;display:flex;align-items:flex-end;gap:24px">
<div style="position:relative"><img src="${cover}" style="width:210px;display:block;border:4px solid #fff"><span style="position:absolute;left:-4px;top:-38px;background:#F7C6D9;color:#0D0D0D;font-family:'IBM Plex Mono';font-size:20px;letter-spacing:.12em;padding:6px 12px">FREE KIT</span></div>
<div style="background:rgba(245,245,243,.94);padding:16px 22px;max-width:520px"><div style="font-weight:600;font-size:28px;line-height:1.2">${pay}</div><div style="margin-top:6px;font-weight:500;font-size:24px;color:#C2207E">${link} →</div></div></div>
<script>document.fonts.ready.then(()=>{const t=document.getElementById('top').getBoundingClientRect().bottom;const p=document.getElementById('ph');p.style.top=t+'px';p.style.height=(1500-t)+'px';document.body.dataset.r=1})</script>
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
