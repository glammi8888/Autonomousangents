// GT v2 (Dec 18): same tips, photos from Megan's Drive matched to each slide (skin = peel mask, hair = hair flip, nails = manicure).
// Megan: "the copy needs to match with the images". Photos live in the scratchpad (not in the public repo); re-download from Drive if wiped.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;background:#fff;color:#111}
.ph{position:absolute;left:0;top:0;width:1000px;height:900px;object-fit:cover}.fd{position:absolute;left:0;right:0;top:610px;height:300px;background:linear-gradient(rgba(17,17,17,0),#111)}
.h{position:absolute;left:70px;top:780px;color:#fff;font-weight:900;font-size:120px;letter-spacing:-.045em;line-height:1}
.tips{position:absolute;left:70px;right:70px;top:940px;color:#fff;font-weight:800;font-size:49px;line-height:1.18;letter-spacing:-.025em}.tips div{margin:0 0 22px;padding-left:44px;text-indent:-44px}
.pg{position:absolute;right:40px;top:40px;background:#fff;color:#111;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px;z-index:4}</style>`;
const slide=(n,ph,pos,h,tips)=>`<div style="position:absolute;inset:0;background:#111"></div><img class="ph" src="${P(ph)}" style="object-position:${pos}"><div class="fd"></div><div class="pg">${n}/3</div><div class="h">${h}</div><div class="tips">${tips.map(t=>`<div>• ${t}</div>`).join('')}</div>`;
const cover=(t,s,extra,ph,pos)=>`<img src="${LOGO}" style="position:absolute;left:50%;top:46px;height:50px;transform:translateX(-50%);z-index:3">
<img src="${P(ph)}" style="position:absolute;left:0;bottom:0;width:1000px;height:900px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;left:0;right:0;top:0;height:600px;background:#fff"></div><div style="position:absolute;left:0;right:0;top:600px;height:160px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>
<div style="position:absolute;left:0;right:0;top:140px;text-align:center;font-weight:900;font-size:130px;line-height:1.04;letter-spacing:-.045em">${t}</div>
<div style="position:absolute;left:0;right:0;top:410px;text-align:center;font-family:'Pinyon Script';font-size:140px;line-height:1">${s}</div>${extra}`;
const S={
'GT-0':cover('glow up tips','nobody tells you','<div style="position:absolute;left:0;right:0;bottom:50px;text-align:center;font-weight:900;font-size:64px;color:#fff;letter-spacing:-.03em;text-shadow:0 2px 14px rgba(0,0,0,.5)">skin · hair · nails</div>','h5','50% 12%'),
'GT-1':slide(1,'g2','50% 30%','skin',['spf every day, even in winter.','makeup off before bed. every single time.','new pillowcase every week.','water before coffee.']),
'GT-2':slide(2,'h2','50% 20%','hair',['brush from the ends up, not roots down.','pat it dry with a t-shirt, not a towel.','silk scrunchie instead of a tight elastic.','heat protectant before every hot tool.']),
'GT-3':slide(3,'n1','50% 45%','nails',['cuticle oil every night, even on bare nails.','file one way, not back and forth.','gloves for dishes. your manicure will thank you.','a clear coat makes short nails look done.']),
'GT-4':cover('want more little<br>secrets?','','','h3','50% 15%')+`<div style="position:absolute;left:0;right:0;top:420px;text-align:center;font-weight:800;font-size:44px">follow for part 2 ✨</div>
<div style="position:absolute;left:0;right:0;top:490px;text-align:center;font-weight:500;font-size:34px">+ the free 2027 personal rebrand kit</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);top:560px;background:#111;color:#fff;font-weight:800;font-size:40px;padding:22px 50px;border-radius:999px;white-space:nowrap;z-index:3">get the free kit →</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
