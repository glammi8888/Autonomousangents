// Megan's Dec 18 inspo screenshots → ISSUE11 versions. Formats only; text = BANK.md word for word (lowercase); our own photos; logo top; free-kit pill (click-first brief).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Inter+Tight:wght@500;800&family=EB+Garamond:wght@500&family=Reenie+Beanie&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif}
.logo{position:absolute;left:50%;top:44px;height:56px;transform:translateX(-50%);z-index:4}.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:70px;font-family:'Inter Tight';font-weight:800;font-size:38px;padding:22px 48px;border-radius:999px;white-space:nowrap;z-index:5}</style>`;
const pill=(t,bg,fg)=>`<div class="pill" style="background:${bg};color:${fg}">${t}</div>`;
const vb=n=>f('drafts/pinterest/click-first/vbpack-'+n+'.png');
const S={
'I1-hotpink-condensed':`<div style="position:absolute;inset:0;background:#E0399E"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:70px;right:60px;top:200px;font-family:Anton;font-size:210px;line-height:.98;color:#111;letter-spacing:-.005em">i'm the<br>luckiest<br>girl on the<br>planet</div>
${pill('free 2027 rebrand kit →','#111','#fff')}`,
'I2-black-magenta':`<div style="position:absolute;inset:0;background:#0d0d0d"></div><img class="logo" src="${LOGO}" style="filter:invert(1)">
<div style="position:absolute;left:0;right:0;top:200px;text-align:center;color:#fff;font-family:'Archivo Black';font-size:40px;line-height:1.05">the universe<br>spoils me</div>
<div style="position:absolute;left:40px;right:40px;top:420px;text-align:center;color:#D347B8;font-family:'Archivo Black';font-size:150px;line-height:.95;letter-spacing:-.03em">i only<br>get<br>richer and<br>prettier</div>
${pill('free 2027 rebrand kit →','#D347B8','#0d0d0d')}`,
'I3-lilac-purple':`<div style="position:absolute;inset:0;background:#E8C6F5"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:60px;right:60px;top:430px;text-align:center;color:#3D0A4F;font-family:'Archivo Black';font-size:128px;line-height:1;letter-spacing:-.02em">my dream<br>life wants<br>me</div>
${pill('free 2027 vision board kit →','#3D0A4F','#fff')}`,
'I4-grid-handwritten':`<div style="position:absolute;inset:0;background:#fbfbf8;background-image:linear-gradient(#bfe0e0 1.5px,transparent 1.5px),linear-gradient(90deg,#bfe0e0 1.5px,transparent 1.5px);background-size:46px 46px"></div>
<div style="position:absolute;left:0;right:0;top:640px;height:3px;background:rgba(0,0,0,.06)"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:80px;right:80px;top:380px;text-align:center;color:#C1121F;font-family:'Reenie Beanie';font-size:170px;line-height:1.05">2027 is the<br>year i<br>lifemaxx.</div>
${pill('free 2027 rebrand kit →','#C1121F','#fff')}`,
'I5-vision-collage':`<div style="position:absolute;inset:0;background:#fff"></div>
<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr 1fr;gap:6px">${['05','06','07','05','07','06','06','05','07'].map((n,i)=>`<div style="background:url(${vb(n)});background-size:300% 200%;background-position:${[0,50,100][i%3]}% ${i<3?0:i<6?100:0}%"></div>`).join('')}</div>
<div style="position:absolute;left:220px;right:220px;top:470px;height:560px;background:#F6C6D9;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><img src="${LOGO}" style="height:50px;margin-bottom:30px"><div style="font-family:'Inter Tight';font-weight:800;font-size:96px;line-height:.95;letter-spacing:-.04em">my 2027<br>vision<br>board</div><div style="font-size:30px;margin-top:22px;font-weight:500">print it free ✂️</div></div>
${pill('get the free kit →','#111','#fff')}`,
'I7-notes-journal':`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:44px 60px;font-family:-apple-system,'Inter Tight'">
<div style="display:flex;justify-content:space-between;align-items:center;color:#E5B53A;font-size:36px;margin-top:20px"><span>‹ All iCloud</span><span>⤴ ⊙</span></div>
<h1 style="margin:56px 0 30px;font-size:74px;font-weight:800;letter-spacing:-.02em">2027 journal prompts 💌</h1>
${['what did 2026 cost you that nobody saw?','which version of you did you leave behind in 2026?','what moment this year are you still replaying?','who showed up for you when you didn\'t ask?','what did you survive this year that you never gave yourself credit for?','picture a quiet night in december 2027. where are you?'].map(t=>`<div style="display:flex;gap:28px;align-items:flex-start;margin:0 0 26px;font-size:40px;line-height:1.25"><span style="flex:none;width:46px;height:46px;border:3px solid #8e8e93;border-radius:50%;margin-top:2px"></span><span>${t}</span></div>`).join('')}
<div style="display:flex;gap:28px;margin-top:10px;font-size:40px;color:#8e8e93"><span style="flex:none;width:46px;height:46px;border:3px solid #555;border-radius:50%"></span><span>24 more in the free kit…</span></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 60px"><img src="${LOGO}" style="height:50px"><span style="background:#111;color:#fff;font-weight:800;font-size:40px;padding:24px 48px;border-radius:999px">grab all 30 free →</span></div>`,
'I8-iconic-moments':`<div style="position:absolute;inset:0;background:#efe9e2"></div>
<div style="position:absolute;left:50px;right:50px;top:60px;bottom:250px;background:#fff;padding:60px 40px 40px">
<div style="text-align:center;font-family:'EB Garamond';font-size:92px;line-height:.95;color:#1e1b4b;letter-spacing:.01em">MY 2027<br>ICONIC MOMENTS</div>
<div style="text-align:center;font-family:'Inter Tight';font-size:26px;letter-spacing:.2em;color:#888;margin:18px 0 30px">IN ADVANCE · ISSUE 11</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${['05','06','07','06','07','05','07','05','06'].map((n,i)=>`<div style="height:255px;background:url(${vb(n)});background-size:300% 200%;background-position:${[0,50,100][i%3]}% ${i%2?100:0}%"></div>`).join('')}</div></div>
<img src="${LOGO}" style="position:absolute;left:60px;bottom:110px;height:52px">
<div class="pill" style="left:auto;right:60px;transform:none;bottom:92px;background:#111;color:#fff">free vision board kit →</div>`,
'I6-photo-serif':`<img src="${f('drafts/pinterest/kit-mockups/photo-jp.png')}" style="position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover;object-position:35% 50%">
<div style="position:absolute;inset:0;background:rgba(0,0,0,.18)"></div><img class="logo" src="${LOGO}" style="filter:invert(1)">
<div style="position:absolute;left:60px;right:60px;top:260px;text-align:center;color:#F7D9B8;font-family:'EB Garamond';font-size:150px;line-height:1;text-shadow:0 2px 18px rgba(0,0,0,.35)">it all<br>worked out</div>
${pill('free 2027 journal prompts →','#fff','#111')}`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
