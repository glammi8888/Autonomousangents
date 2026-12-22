// TOFU meme / tweet-style pins from Megan's generated meme photos (Dec 22). Photos and output stay in the scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/',P=n=>'file://'+SP+'film/'+n+'.png',OUT=SP+'tofu-logo';
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#fff;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.lg{position:absolute;left:50%;transform:translateX(-50%);top:26px;background:#fff;border-radius:999px;padding:10px 30px;z-index:9}.lg img{height:54px;display:block}.top{position:absolute;left:0;right:0;top:0;height:400px;background:#fff;padding:120px 60px 40px;display:flex;align-items:center;font-weight:800;font-size:66px;line-height:1.06}
.img{position:absolute;left:0;right:0;background-size:cover;background-position:50% 30%}
.bot{position:absolute;left:0;right:0;bottom:0;height:250px;background:#fff;text-align:center;padding-top:40px}
.bot .l{font-size:40px;font-weight:700}.url{display:inline-block;margin-top:16px;background:#111;color:#fff;border-radius:999px;padding:12px 40px;font-weight:800;font-size:34px}
.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:22px;background:#fff;color:#111;border-radius:999px;padding:10px 34px;font-weight:800;font-size:32px}
.tw{position:absolute;left:50px;right:50px;top:130px;background:#fff;border-radius:40px;padding:40px 44px 36px}
.tw .who{display:flex;align-items:center;gap:20px;margin-bottom:22px}.tw .av{width:84px;height:84px;border-radius:50%;background:#ffe3ee;display:flex;align-items:center;justify-content:center}.tw .av img{width:56px}.tw .n{font-weight:800;font-size:36px}.tw .h{font-size:30px;color:#666}
.tw .s{font-size:44px;font-weight:700;margin-bottom:24px}.tw .pic{height:800px;border-radius:26px;background-size:cover;background-position:50% 25%}.tw .cap{font-size:52px;font-weight:800;line-height:1.1;margin-top:26px}
.ov{position:absolute;left:60px;right:60px;bottom:150px;color:#ff5fa2;font-weight:800;font-size:92px;line-height:1.0;text-shadow:0 3px 20px rgba(0,0,0,.45)}</style>`;
const LG=`<div class="lg"><img src="${LOGO}"></div>`;
const meme=(img,txt,line,pos)=>`<div class="top">${txt}</div><div class="img" style="top:400px;bottom:250px;background-image:url(${P(img)});background-position:${pos||'50% 30%'}"></div><div class="bot"><div class="l">${line}</div><div class="url">issue11.app</div></div>`;
const tweet=(img,setup,cap,pos)=>`<div style="position:absolute;inset:0;background:#f7a8c8"></div><div class="tw"><div class="who"><div class="av"><img src="${LOGO}"></div><div><div class="n">ISSUE11</div><div class="h">issue11.app</div></div></div><div class="s">${setup}</div><div class="pic" style="background-image:url(${P(img)});background-position:${pos||'50% 25%'}"></div><div class="cap">${cap}</div></div><div class="pill">issue11.app</div>`;
const PINS={
'T1-grapes':meme('grapes','the universe delivering my manifestations to me:','free manifestation vision board kit →','50% 40%'),
'T2-shower':meme('shower1','blessings from the universe after i finally trusted the timing:','free 2027 glow up kit →','50% 40%'),
'T3-pilates':meme('bag1','me collecting the reward i manifested after 8 pilates classes:','set a goal, pick a reward →','50% 50%'),
'T4-plan':meme('bag2','me with a manifestation, a weekly action and a reward waiting:','free rebrand kit →','50% 50%'),
'T5-affirm':tweet('backstage','my new favorite affirmation','i make a lot of money and i am worth every cent.','50% 20%'),
'T6-secret':tweet('sequin','interviewer: how did you manifest it?','one goal. one small action a week. the reward picked first.','50% 20%'),
'T7-diva':`<div class="img" style="inset:0;background-image:url(${P('g1c')});background-position:50% 30%"></div><div class="ov">get up diva, bed rotting isn't on the vision board</div><div class="pill">issue11.app</div>`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tt.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}${LG}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,id+'.png')})}
fs.unlinkSync(path.join(D,'tt.html'));await b.close()})();
