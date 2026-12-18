// 5 new outbound formats (Megan Dec 18: "more pin ideas for outbound with different formats"). Flat, no tilt/shadow; freebie named; CTA pill; logo never bottom-right.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, K=n=>'file://'+path.resolve(D,'../kit-mockups/'+n), L=n=>'file://'+path.resolve(D,n);
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800;900&family=Caveat:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.logo{position:absolute;left:50%;top:44px;height:62px;transform:translateX(-50%)}.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 58px;border-radius:999px;white-space:nowrap;z-index:5}
.url{position:absolute;left:0;right:0;bottom:50px;text-align:center;font-weight:700;font-size:28px}</style>`;
const S={
// 1 blurred peek: real page, top readable, bottom blurred
'N1-blurred-peek':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:70px;right:70px;top:140px;font-weight:800;font-size:84px;line-height:.98;letter-spacing:-.045em">peek inside the free<br>2027 journal prompts</div>
<div style="position:absolute;left:110px;right:110px;top:380px;height:860px;overflow:hidden;border:2px solid #111;background:#fff">
<img src="${f('drafts/lead-magnets/journaling-prompts/page-03.png')}" style="width:100%;display:block">
<div style="position:absolute;left:0;right:0;top:430px;bottom:0;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);background:rgba(255,255,255,.35)"></div>
<div style="position:absolute;left:0;right:0;top:600px;text-align:center;font-weight:800;font-size:44px">the rest is in the kit 🔒</div></div>
<div class="pill">grab all 30 prompts →</div><div class="url">issue11.app</div>`,
// 2 one-question hook
'N2-one-question':`<div style="position:absolute;inset:0;background:#111;color:#fff"></div><img class="logo" src="${LOGO}" style="filter:invert(1)">
<div style="position:absolute;left:80px;right:80px;top:260px;color:#F6C6D9;font-weight:700;font-size:34px;letter-spacing:.02em">prompt 01 of 30</div>
<div style="position:absolute;left:80px;right:80px;top:330px;color:#fff;font-weight:800;font-size:112px;line-height:1;letter-spacing:-.045em">what did 2026 cost you that nobody saw?</div>
<div style="position:absolute;left:80px;right:80px;top:960px;color:#bbb;font-size:40px;line-height:1.3">29 more like this in the free 2027 journal prompts. 10 minutes and a pen.</div>
<div class="pill" style="background:#F6C6D9;color:#111">get all 30 free →</div><div class="url" style="color:#fff">issue11.app</div>`,
// 3 filled-in page
'N3-filled-in':`<div style="position:absolute;inset:0;background:#F5F0E8"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:70px;right:70px;top:140px;font-weight:800;font-size:80px;line-height:.98;letter-spacing:-.045em">i filled in my free<br>2027 rebrand kit 🎀</div>
<div style="position:absolute;left:150px;right:150px;top:360px;height:860px;border:2px solid #111;background:#fff;overflow:hidden">
<img src="${L('rb-my2027.png')}" style="width:100%;display:block">
<div style="position:absolute;left:21%;top:23.3%;font-family:Caveat;font-size:46px;color:#C2185B;line-height:1;transform:rotate(-1deg)">✓ a workout i don't hate</div>
<div style="position:absolute;left:21%;top:28.4%;font-family:Caveat;font-size:46px;color:#C2185B;line-height:1">✓ a savings account</div>
<div style="position:absolute;left:21%;top:33.6%;font-family:Caveat;font-size:46px;color:#C2185B;line-height:1;transform:rotate(1deg)">✓ ask for the raise</div></div>
<div class="pill">get yours free →</div><div class="url">issue11.app</div>`,
// 4 magazine cover
'N4-magazine-cover':`<img src="${f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg')}" style="position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover;object-position:45% 0%">
<img src="${LOGO}" style="position:absolute;left:50px;top:46px;height:150px;filter:invert(1)">
<div style="position:absolute;left:50px;top:215px;font-weight:800;font-size:28px;letter-spacing:.08em;color:#fff">THE 2027 ISSUE · <span style="color:#F6C6D9">FREE</span></div>
<div style="position:absolute;left:50px;top:820px;width:430px;background:#fff;padding:24px 28px;font-weight:800;font-size:44px;line-height:1.05;letter-spacing:-.025em">free 2027 vision board kit</div>
<div style="position:absolute;left:50px;top:990px;width:400px;background:#F6C6D9;padding:20px 26px;font-weight:700;font-size:32px;line-height:1.15">2 boards to print + a picture pack to cut out</div>
<div class="pill" style="bottom:120px">get the free kit →</div><div style="position:absolute;left:0;right:0;bottom:52px;text-align:center;font-weight:800;font-size:30px;color:#111">issue11.app</div>`,
// 5 this or that era
'N5-which-era':`<div style="position:absolute;inset:0;background:#fff"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:70px;right:70px;top:150px;font-weight:800;font-size:86px;line-height:.98;letter-spacing:-.045em">which 2027 era<br>are you in? 🎀</div>
<div style="position:absolute;left:70px;right:70px;top:400px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
${[['🫧','soft life era','rest, peace, no 3-paragraph apologies','#F6C6D9'],['💸','money era','savings, the raise, knowing my numbers','#111'],['💪','glow up era','a workout i don\'t hate, skin, sleep','#111'],['✈️','main character era','one new city, solo dates, saying yes','#F6C6D9']].map(([e,t,s,bg])=>`<div style="background:${bg};color:${bg=='#111'?'#fff':'#111'};padding:34px 30px;height:330px"><div style="font-size:60px">${e}</div><div style="font-weight:800;font-size:44px;letter-spacing:-.03em;margin-top:14px">${t}</div><div style="font-size:28px;line-height:1.25;margin-top:12px;opacity:.85">${s}</div></div>`).join('')}</div>
<div style="position:absolute;left:70px;right:70px;top:1130px;font-size:36px;line-height:1.3;text-align:center">the free 2027 personal rebrand kit has prompts for every era</div>
<div class="pill">find yours, free →</div><div class="url">issue11.app</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
