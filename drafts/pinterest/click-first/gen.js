// Click-first examples (Megan's Dec 18 brief): freebie named in a bold headline, 2 real items teased, kit preview as focal point, CTA pill.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+path.resolve(D,p);
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111;background:#F6C6D9}
.logo{position:absolute;left:50%;top:44px;height:66px;transform:translateX(-50%)}
.h{position:absolute;left:70px;right:70px;top:150px;font-weight:800;font-size:96px;line-height:.98;letter-spacing:-.045em}
.t{position:absolute;left:70px;right:70px;top:430px;font-size:34px;line-height:1.25;letter-spacing:-.01em}.t div{background:#fff;border-radius:18px;padding:16px 24px;margin:0 0 12px;box-shadow:0 2px 0 rgba(0,0,0,.06)}
.pg{position:absolute;width:390px;border-radius:8px;box-shadow:0 18px 40px rgba(0,0,0,.25)}
.pill{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);background:#111;color:#fff;font-weight:800;font-size:46px;letter-spacing:-.02em;padding:26px 60px;border-radius:999px;white-space:nowrap}
.url{position:absolute;left:0;right:0;bottom:50px;text-align:center;font-weight:700;font-size:28px}</style>`;
const pin=(h,tease,imgs,cta)=>`<img class="logo" src="${LOGO}"><div class="h">${h}</div><div class="t">${tease.map(x=>`<div>${x}</div>`).join('')}</div>
<img class="pg" src="${f(imgs[0])}" style="left:60px;top:800px;transform:rotate(-7deg)"><img class="pg" src="${f(imgs[2])}" style="left:550px;top:800px;transform:rotate(7deg)"><img class="pg" src="${f(imgs[1])}" style="left:305px;top:760px;z-index:2">
<div class="pill" style="z-index:3">${cta}</div><div class="url">issue11.app</div>`;
const L='../../lead-magnets/';
const S={
'E1-rebrand-kit':pin('Free 2027<br>Personal Rebrand Kit',['📝 "2027 is my fresh start. ask me what i\'m leaving behind in 2026…"','💬 30 chatgpt prompts + a 30-day future self challenge'],['rb-1.png','rb-2.png','rb-3.png'],'get the free kit →'),
'E2-journal-prompts':pin('30 Free 2027<br>Journal Prompts',['01 · what did 2026 cost you that nobody saw?','25 · picture a quiet night in december 2027. where are you?'],[L+'journaling-prompts/page-01.png',L+'journaling-prompts/page-03.png',L+'journaling-prompts/page-08.png'],'grab all 30 prompts →'),
'E3-vision-board-kit':pin('Free 2027<br>Vision Board Kit',['✂️ 2 boards to print + a picture pack to cut out','✅ a next step for every picture, so it doesn\'t just sit there'],[L+'vision-board-kit/page-01.png',L+'vision-board-kit/page-03.png',L+'vision-board-kit/page-05.png'],'download the free kit →'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
