// Mix of both styles (Megan, Dec 4: "Ok let's do a mix of both styles!"): EP hook + matching photo, FL flat page row + square CTA + mono label.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, J=n=>f('drafts/lead-magnets/journaling-prompts/page-0'+n+'.png'), V=n=>f('drafts/lead-magnets/vision-board-kit/page-0'+n+'.png'), G=n=>f('drafts/pinterest/kit-mockups/gu-0'+n+'.png');
const PINS=[
 ['MX01-journal-2026-cost','PDF · 10 PAGES · FREE','what did 2026 cost you that nobody saw?',f('drafts/lead-magnets/journaling-prompts/img/src-pinkfur-cc0406e9_2.png'),'45% 50%',[1,2,3,4].map(J),'prompt no. 1 of 30 · the 2027 journal prompts'],
 ['MX02-vision-board-tonight','PDF · 10 PAGES · FREE','your 2027 vision board, ready to print tonight',f('drafts/landing/photos/S3e-polaroids-black.jpg'),'50% 50%',[1,3,4,2].map(V),'boards, pictures and a next step for each one'],
 ['MX03-pov-january','PDF · 11 PAGES · FREE','pov: you stopped waiting for january and started tonight',f('drafts/issue11-blog/images/src-mirror-notes-pink-megan.png'),'50% 45%',[1,2,3,4].map(G),'the 2027 life glow up kit · 30 days'],
 ['MX04-money-question','PDF · 10 PAGES · FREE','what do you secretly think you don’t deserve to earn?',f('drafts/lead-magnets/vision-board-kit/img/pack-mj10.jpg'),'50% 35%',[1,6,3,4].map(J),'the money prompts are on page 6'],
];
const html=([id,lab,h,img,pos,pages,sub])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800&family=IBM+Plex+Mono:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#F5F5F3;font-family:'Inter Tight';color:#0D0D0D}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:22px;letter-spacing:.08em}.th{width:100%;border:1.5px solid #0D0D0D;display:block}</style></head><body>
<div style="position:absolute;left:60px;right:60px;top:52px;display:flex;justify-content:space-between;align-items:center"><img src="${LOGO}" style="height:50px"><span class="lab">${lab}</span></div>
<div style="position:absolute;left:60px;right:60px;top:132px;border-top:1.5px solid #0D0D0D"></div>
<div id="h" style="position:absolute;left:60px;right:60px;top:160px;font-weight:700;font-size:84px;line-height:.98;letter-spacing:-.035em;text-wrap:balance">${h}</div>
<img id="ph" src="${img}" style="position:absolute;left:60px;width:880px;object-fit:cover;object-position:${pos}">
<div id="sub" style="position:absolute;left:62px;right:60px;font-weight:500;font-size:28px">${sub}</div>
<div id="row" style="position:absolute;left:60px;right:60px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${pages.map(s=>`<img class="th" src="${s}">`).join('')}</div>
<div style="position:absolute;left:60px;bottom:52px;background:#0D0D0D;color:#fff;padding:24px 38px;font-weight:800;font-size:36px">get the free kit →</div>
<span class="lab" style="position:absolute;left:460px;bottom:76px">ISSUE11.APP</span>
<script>document.fonts.ready.then(()=>{const hb=document.getElementById('h').getBoundingClientRect().bottom;const row=document.getElementById('row');const sub=document.getElementById('sub');
const rowTop=1500-52-100-36-row.offsetHeight;row.style.top=rowTop+'px';sub.style.top=(rowTop-56)+'px';const ph=document.getElementById('ph');ph.style.top=(hb+30)+'px';ph.style.height=(rowTop-56-24-(hb+30))+'px';document.body.dataset.r=1})</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
