// Flat editorial kit pins (Megan, Dec 4: "The kits look cartoony"). ISSUE11 brand: flat, sharp, hairlines, no shadows, no tilt (design/brand-revamp/BRAND-DIRECTION.md).
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const pages={jp:[1,2,3,4].map(n=>f('drafts/lead-magnets/journaling-prompts/page-0'+n+'.png')),vb:[1,2,3,4].map(n=>f('drafts/lead-magnets/vision-board-kit/page-0'+n+'.png')),gu:['01','02','03','04'].map(n=>'file://'+D+'/gu-'+n+'.png')};
const PINS=[['FL01-journal-prompts','jp','free 2027 journal prompts','PDF · 10 PAGES · PRINTABLE','30 honest prompts + a letter from future you'],
 ['FL02-vision-board','vb','free 2027 vision board kit','PDF · 10 PAGES · PRINT AT HOME','2 boards, a picture pack and a next step for every picture'],
 ['FL03-glow-up','gu','free 2027 life glow up kit','PDF · 11 PAGES · PRINTABLE','30 chatgpt prompts + 30 days of future you']];
const html=([id,k,h,lab,sub])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800;900&family=IBM+Plex+Mono:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#F5F5F3;font-family:'Inter Tight';color:#0D0D0D}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:22px;letter-spacing:.08em}
.th{width:100%;border:1.5px solid #0D0D0D;display:block}</style></head><body>
<div style="position:absolute;left:60px;right:60px;top:56px;display:flex;justify-content:space-between;align-items:center"><img src="${LOGO}" style="height:52px"><span class="lab">${lab}</span></div>
<div style="position:absolute;left:60px;right:60px;top:140px;border-top:1.5px solid #0D0D0D"></div>
<img src="file://${D}/photo-${k}.png" style="position:absolute;left:60px;right:60px;top:170px;width:880px;height:560px;object-fit:cover">
<div style="position:absolute;left:60px;right:60px;top:760px;font-weight:900;font-size:96px;line-height:.92;letter-spacing:-.045em">${h}</div>
<div style="position:absolute;left:62px;right:60px;top:965px;font-weight:500;font-size:32px">${sub}</div>
<div style="position:absolute;left:60px;right:60px;top:1040px;display:grid;grid-template-columns:repeat(${pages[k].length},1fr);gap:16px">${pages[k].map(s=>`<img class="th" src="${s}">`).join('')}</div>
<div style="position:absolute;left:60px;bottom:56px;background:#0D0D0D;color:#fff;padding:26px 40px;font-weight:800;font-size:38px">get the free kit →</div>
<span class="lab" style="position:absolute;left:470px;bottom:80px">ISSUE11.APP</span>
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
