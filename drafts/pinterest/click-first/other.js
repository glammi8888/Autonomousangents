// Click-first in our proven formats (Megan Dec 18: "Other format"): A pink card (Spoiled 10.2K look), B phone notes (33.9K winner), C white minimal (lucky girl 10.2K look). Each: freebie named, 2-line tease, one flat kit cover (no tilt/shadow), CTA pill.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png',LOGOW=LOGO;
const f=p=>'file://'+R+'/'+p;const GU1='file://'+path.resolve(D,'../kit-mockups/gu-01.png');
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.logo{position:absolute;left:50%;top:44px;height:66px;transform:translateX(-50%)}.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:120px;background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 58px;border-radius:999px;white-space:nowrap}
.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}</style>`;
const S={
'A-journal-pink':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:80px;right:60px;top:180px;font-weight:400;font-size:112px;line-height:1.02;letter-spacing:-.04em">30 free 2027<br>journal prompts 📝</div>
<div style="position:absolute;left:80px;right:80px;top:470px;font-size:38px;line-height:1.3"><div>what did 2026 cost you that nobody saw?</div><div style="margin-top:22px">picture a quiet night in december 2027. where are you?</div></div>
<img src="${f('drafts/lead-magnets/journaling-prompts/page-01.png')}" style="position:absolute;left:50%;transform:translateX(-50%);top:690px;width:360px;border:2px solid #111">
<div class="pill">grab all 30 prompts →</div><div class="url">issue11.app</div>`,
'B-rebrand-notes':`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:40px 64px">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<p style="margin:120px 0 0;text-align:center;font-size:28px;color:#8e8e93">December 18, 2026 at 23:41</p>
<h1 style="margin:22px 0 0;font-size:88px;font-weight:800;letter-spacing:-.02em;line-height:1.05">my free 2027 personal rebrand kit 🎀</h1>
<p style="margin:70px 0 14px;font-weight:700;font-size:44px">the prompts i'm starting with</p>
<div style="font-size:42px;line-height:1.3;padding-left:10px"><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>"2027 is my fresh start. ask me what i'm leaving behind in 2026"</span></div><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>"build me a 5-minute morning for my 2027 glow up"</span></div><div style="display:flex;gap:24px;margin:14px 0;color:#8e8e93"><span>☐</span><span>28 more + a 30-day future self challenge</span></div></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:220px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 64px"><img src="${LOGO}" style="height:52px"><span style="background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 54px;border-radius:999px">get the free kit →</span></div>`,
'A-rebrand-pink':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:80px;right:60px;top:180px;font-weight:400;font-size:112px;line-height:1.02;letter-spacing:-.04em">free 2027 personal<br>rebrand kit 🎀</div>
<div style="position:absolute;left:80px;right:80px;top:470px;font-size:38px;line-height:1.3"><div>"2027 is my fresh start. ask me what i'm leaving behind in 2026"</div><div style="margin-top:22px">"build me a 5-minute morning for my 2027 glow up"</div></div>
<img src="${GU1}" style="position:absolute;left:50%;transform:translateX(-50%);top:690px;width:360px;border:2px solid #111">
<div class="pill">get the free kit →</div><div class="url">issue11.app</div>`,
'A-vision-pink':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:80px;right:60px;top:180px;font-weight:400;font-size:112px;line-height:1.02;letter-spacing:-.04em">free 2027<br>vision board kit ✂️</div>
<div style="position:absolute;left:80px;right:80px;top:470px;font-size:38px;line-height:1.3"><div>2 boards to print + a picture pack to cut out</div><div style="margin-top:22px">a next step for every picture, so it doesn't just sit there</div></div>
<img src="${f('drafts/lead-magnets/vision-board-kit/page-01.png')}" style="position:absolute;left:50%;transform:translateX(-50%);top:690px;width:360px;border:2px solid #111">
<div class="pill">download the free kit →</div><div class="url">issue11.app</div>`,
'B-journal-notes':`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:40px 64px">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<p style="margin:120px 0 0;text-align:center;font-size:28px;color:#8e8e93">December 18, 2026 at 23:41</p>
<h1 style="margin:22px 0 0;font-size:88px;font-weight:800;letter-spacing:-.02em;line-height:1.05">my free 2027 journal prompts 📝</h1>
<p style="margin:70px 0 14px;font-weight:700;font-size:44px">the ones i'm answering first</p>
<div style="font-size:42px;line-height:1.3;padding-left:10px"><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>what did 2026 cost you that nobody saw?</span></div><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>picture a quiet night in december 2027. where are you?</span></div><div style="display:flex;gap:24px;margin:14px 0;color:#8e8e93"><span>☐</span><span>28 more + a letter from future you</span></div></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:220px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 64px"><img src="${LOGO}" style="height:52px"><span style="background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 54px;border-radius:999px">grab all 30 prompts →</span></div>`,
'B-vision-notes':`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:40px 64px">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<p style="margin:120px 0 0;text-align:center;font-size:28px;color:#8e8e93">December 18, 2026 at 23:41</p>
<h1 style="margin:22px 0 0;font-size:88px;font-weight:800;letter-spacing:-.02em;line-height:1.05">my free 2027 vision board kit ✂️</h1>
<p style="margin:70px 0 14px;font-weight:700;font-size:44px">what's inside</p>
<div style="font-size:42px;line-height:1.3;padding-left:10px"><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>2 boards to print: nine boxes or one big picture</span></div><div style="display:flex;gap:24px;margin:14px 0"><span>☐</span><span>a picture pack to cut out (money, glow up, your life)</span></div><div style="display:flex;gap:24px;margin:14px 0;color:#8e8e93"><span>☐</span><span>+ a next step for every picture</span></div></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:220px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 64px"><img src="${LOGO}" style="height:52px"><span style="background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 54px;border-radius:999px">get the free kit →</span></div>`,
'C-vision-white':`<div style="position:absolute;inset:0;background:#fff"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;left:90px;right:90px;top:180px;font-weight:400;font-size:100px;line-height:1.02;letter-spacing:-.045em">free 2027 vision<br>board kit ✂️</div>
<div style="position:absolute;left:90px;right:90px;top:430px;font-size:40px;line-height:1.3"><div>2 boards to print + a picture pack to cut out</div><div style="margin-top:22px">a next step for every picture, so it doesn't just sit there</div></div>
<div style="position:absolute;left:90px;right:90px;top:700px;display:grid;grid-template-columns:1fr 1fr;gap:20px"><img src="${f('drafts/lead-magnets/vision-board-kit/page-01.png')}" style="width:100%;border:1.5px solid #111"><img src="${f('drafts/lead-magnets/vision-board-kit/page-03.png')}" style="width:100%;border:1.5px solid #111"></div>
<div class="pill" style="background:#F6C6D9;color:#111">download the free kit →</div><div class="url">issue11.app</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
