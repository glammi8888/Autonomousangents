// Kit mockup pins (outbound-clicks brief, Dec 3, recipe 5.1): real kit cover + a peek of one inside page, 5–8 word overlay, direct CTA.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const K={jp:[f('drafts/lead-magnets/journaling-prompts/page-01.png'),f('drafts/lead-magnets/journaling-prompts/page-03.png')],
 vb:[f('drafts/lead-magnets/vision-board-kit/page-01.png'),f('drafts/lead-magnets/vision-board-kit/page-03.png')],
 gu:['file://'+D+'/gu-01.png','file://'+D+'/gu-03.png']};
const PINS=[
 ['MK01-journal-prompts-A','jp','#FFFFFF','free 2027 journal prompts','30 honest ones · printable'],
 ['MK02-journal-prompts-B','jp','#F7C6D9','2027 journal prompts, printable and free','plus a letter from future you'],
 ['MK03-vision-board-A','vb','#FFFFFF','free 2027 vision board kit','2 boards · a picture pack · next steps'],
 ['MK04-vision-board-B','vb','#F7C6D9','your 2027 vision board, ready to print','free kit · print at home'],
 ['MK05-glow-up-A','gu','#FFFFFF','free 2027 life glow up kit','30 chatgpt prompts · a 30-day challenge'],
 ['MK06-glow-up-B','gu','#F7C6D9','30 days to your 2027 rebrand, free','the 2027 list + 30 days of future you'],
];
const html=([id,k,bg,h,sub])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;900&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:${bg};font-family:'Inter Tight';color:#0D0D0D}
.h{position:absolute;left:70px;right:70px;top:150px;font-weight:900;font-size:96px;line-height:.95;letter-spacing:-.045em}
.s{position:absolute;left:72px;font-weight:600;font-size:34px}
.pg{position:absolute;width:560px;box-shadow:0 30px 60px rgba(0,0,0,.22),0 4px 10px rgba(0,0,0,.12)}
.cta{position:absolute;left:70px;bottom:70px;background:#0D0D0D;color:#fff;border-radius:60px;padding:26px 40px;font-weight:800;font-size:40px}
</style></head><body><img src="${LOGO}" style="position:absolute;left:70px;top:60px;height:56px">
<div class="h" id="h">${h}</div><div class="s" id="s">${sub}</div>
<img class="pg" id="p2" src="${K[k][1]}" style="right:60px;transform:rotate(5deg)"><img class="pg" id="p1" src="${K[k][0]}" style="left:80px;transform:rotate(-4deg)">
<div class="cta">get the free kit →</div>
<script>document.fonts.ready.then(()=>{const h=document.getElementById('h').getBoundingClientRect().bottom;const s=document.getElementById('s');s.style.top=(h+22)+'px';
const top=s.getBoundingClientRect().bottom+50;const avail=1500-70-110-40-top;const w=Math.min(560,avail/1.3);
for(const id of ['p1','p2']){const p=document.getElementById(id);p.style.width=w+'px';p.style.top=(top+(id=='p2'?10:30))+'px'}document.body.dataset.r=1})</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const f=path.join(D,pin[0]+'.html');fs.writeFileSync(f,html(pin));await p.goto('file://'+f,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
