// Editorial photo-led kit pins (Megan, Dec 4: "Much better!" + art direction: lead with a moody editorial photo, small refined
// cover-line type, no solid pink backgrounds, pink only as an accent, a subtle "free kit" tag instead of a chunky button;
// "don't hesitate to follow formats from viral pins"). Photos = each kit's own cover photo (lead magnet reuse is allowed).
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const PINS=[
 ['ED01-journal-prompts',f('drafts/lead-magnets/journaling-prompts/img/src-pinkfur-cc0406e9_2.png'),'50% 50%','THE 2027 ISSUE · FREE KIT','30 honest prompts for the year you’re walking into','issue11.app/journal-prompts',0],
 ['ED02-vision-board',f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg'),'50% 20%','FREE KIT · PRINT AT HOME','a vision board with a next step for every picture','issue11.app/vision-board-kit',1],
 ['ED03-glow-up',f('drafts/issue11-gift/rebrand-kit/cover.webp'),'50% 30%','FREE KIT · 30 DAYS','the quiet version of a 2027 glow up','issue11.app/rebrand-kit',1],
 ['ED04-journal-prompt-number',f('drafts/lead-magnets/journaling-prompts/img/src-pinkhair-e3b764ce_0.png'),'50% 40%','JOURNAL PROMPT NO. 1','what did 2026 cost you that nobody saw?','29 more in the free kit · issue11.app/journal-prompts',0],
 ['ED05-pov',f('drafts/issue11-gift/rebrand-kit/img/e10.jpg'),'50% 20%','POV','you stopped waiting for january and started tonight','free life glow up kit · issue11.app/rebrand-kit',1],
];
const html=([id,img,pos,lab,line,link,inv])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=IBM+Plex+Mono:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#111;font-family:'Inter Tight'}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos}}
.sh{position:absolute;left:0;right:0;bottom:0;height:640px;background:linear-gradient(to bottom,rgba(0,0,0,0),rgba(0,0,0,.62))}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:22px;letter-spacing:.14em;color:#F7C6D9}
</style></head><body><img class="ph" src="${img}"><div class="sh"></div>
<img src="${LOGO}" style="position:absolute;left:60px;top:60px;height:46px;${inv?'filter:invert(1)':''}">
<div style="position:absolute;left:64px;right:110px;bottom:150px;color:#fff">
<div class="lab">${lab}</div>
<div style="margin-top:18px;font-weight:500;font-size:62px;line-height:1.05;letter-spacing:-.02em;text-wrap:balance">${line}</div></div>
<div style="position:absolute;left:64px;bottom:70px;display:flex;gap:16px;align-items:center;color:#fff">
<span style="border:1.5px solid #F7C6D9;color:#F7C6D9;font-family:'IBM Plex Mono';font-size:20px;letter-spacing:.1em;padding:8px 14px">FREE KIT</span>
<span style="font-weight:500;font-size:26px">${link} →</span></div>
</body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
