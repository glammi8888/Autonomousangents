// Magazine-as-hero pins (Megan, Dec 19: "what does issue11 sell" + "it also needs to work visually").
// Remake of the proven "personalized magazine, everything inside is made about HER" format (317K-655K likes in ../viral, Dec 2 scrape):
// big headline + one real ISSUE11 cover + inside pages. Pages are the real app layouts in design/magazine/app-layouts/export/ours (flat, no tilt, no shadow).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const L=n=>'file://'+R+'/design/magazine/app-layouts/export/ours/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800;900&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.pg{position:absolute;object-fit:cover;border:1px solid rgba(0,0,0,.14)}.logo{position:absolute;left:50%;top:40px;height:60px;transform:translateX(-50%)}
.h{position:absolute;left:50px;right:50px;top:140px;text-align:center;font-weight:900;font-size:60px;line-height:1.04;white-space:nowrap;letter-spacing:-.045em}
.sub{position:absolute;left:0;right:0;top:1168px;text-align:center;font-weight:700;font-size:36px;letter-spacing:-.01em}
.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:112px;background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 58px;border-radius:999px;white-space:nowrap}
.url{position:absolute;left:0;right:0;bottom:50px;text-align:center;font-weight:800;font-size:28px}</style>`;
const pin=(bg,h,cover,a,b)=>`<div style="position:absolute;inset:0;background:${bg}"></div><img class="logo" src="${LOGO}"><div class="h">${h}</div>
<img class="pg" src="${L(cover)}" style="left:40px;top:300px;width:640px;height:828px"><img class="pg" src="${L(a)}" style="left:700px;top:300px;width:260px;height:404px"><img class="pg" src="${L(b)}" style="left:700px;top:724px;width:260px;height:404px">
<div class="sub">your photos · your goals · your small actions</div><div class="pill">start with the free kit →</div><div class="url">issue11.app</div>`;
const S={
'MG1-about-you':pin('#fff','the magazine where everything<br>inside is about you','L01','L05','L07'),
'MG2-about-you-pink':pin('#F6C6D9','the magazine where everything<br>inside is about you','L02','L09','L12'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
