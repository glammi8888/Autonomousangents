// Click-first pins in the FLAT editorial look (Megan Dec 4: "The kits look cartoony" = no tilt, no shadow, no fake 3D; Dec 18 brief: freebie headline, 2-line tease, CTA pill, straight kit link).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,K=path.resolve(D,'../kit-mockups'),R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const pages={jp:[1,3,7,8].map(n=>f('drafts/lead-magnets/journaling-prompts/page-0'+n+'.png')),vb:[1,3,5,9].map(n=>f('drafts/lead-magnets/vision-board-kit/page-0'+n+'.png')),gu:['01','02','03','04'].map(n=>'file://'+K+'/gu-'+n+'.png')};
const PINS=[
['F1-rebrand-kit','gu','free 2027 personal<br>rebrand kit','PDF · 11 PAGES · PRINTABLE',[['02','"2027 is my fresh start. ask me what i\'m leaving behind in 2026…"'],['20','"build me a 5-minute morning for my 2027 glow up…"']],'get the free kit →'],
['F2-journal-prompts','jp','30 free 2027<br>journal prompts','PDF · 10 PAGES · PRINTABLE',[['01','what did 2026 cost you that nobody saw?'],['25','picture a quiet night in december 2027. where are you?']],'grab all 30 prompts →'],
['F3-vision-board-kit','vb','free 2027 vision<br>board kit','PDF · 10 PAGES · PRINT AT HOME',[['01','nine boxes, one for each part of your life'],['02','a next step for every picture, so it doesn\'t just sit there']],'download the free kit →']];
const html=([id,k,h,lab,tease,cta])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800;900&family=IBM+Plex+Mono:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#F5F5F3;font-family:'Inter Tight','Noto Color Emoji';color:#0D0D0D}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:22px;letter-spacing:.08em}.th{width:100%;border:1.5px solid #0D0D0D;display:block}
.tz{display:flex;gap:22px;padding:16px 0;border-bottom:1.5px solid #0D0D0D;font-size:31px;line-height:1.25;font-weight:500}.tz b{font-family:'IBM Plex Mono';font-weight:500;font-size:22px;color:#C2185B;padding-top:6px}</style></head><body>
<div style="position:absolute;left:60px;right:60px;top:56px;display:flex;justify-content:space-between;align-items:center"><img src="${LOGO}" style="height:52px"><span class="lab">${lab}</span></div>
<div style="position:absolute;left:60px;right:60px;top:140px;border-top:1.5px solid #0D0D0D"></div>
<img src="file://${K}/photo-${k}.png" style="position:absolute;left:60px;top:170px;width:880px;height:430px;object-fit:cover">
<div style="position:absolute;left:60px;right:60px;top:630px;font-weight:900;font-size:92px;line-height:.92;letter-spacing:-.045em">${h}</div>
<div style="position:absolute;left:60px;right:60px;top:830px;border-top:1.5px solid #0D0D0D">${tease.map(([n,t])=>`<div class="tz"><b>${n}</b><span>${t}</span></div>`).join('')}</div>
<div style="position:absolute;left:60px;right:60px;top:1060px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${pages[k].map(s=>`<img class="th" src="${s}">`).join('')}</div>
<div style="position:absolute;left:60px;bottom:56px;background:#0D0D0D;color:#fff;padding:26px 46px;border-radius:999px;font-weight:800;font-size:40px">${cta}</div>
<span class="lab" style="position:absolute;right:60px;bottom:86px">ISSUE11.APP</span></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,'t.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:path.join(D,pin[0]+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
