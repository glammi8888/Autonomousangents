// GT · "glow up tips nobody tells you" (Megan Dec 18: "I love the girlhood formats"; from @girlhood "Glow-up tips nobody tells you", 645). Tips remixed in our words, our photos, no text over faces.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, vb=n=>f('drafts/pinterest/click-first/vbpack-'+n+'.png');
const tile=(n,c,r)=>`<div style="background:url(${vb(n)});background-size:300% 200%;background-position:${[0,50,100][c]}% ${r?100:0}%"></div>`;
const img=p=>`<div style="background:url(${f(p)}) center/cover"></div>`;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;background:#fff;color:#111}
.g{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:0;filter:saturate(.9)}.sh{position:absolute;inset:0;background:rgba(0,0,0,.28)}
.h{position:absolute;left:0;right:0;top:150px;text-align:center;color:#fff;font-weight:900;font-size:92px;letter-spacing:-.04em;text-shadow:0 3px 18px rgba(0,0,0,.45)}
.tips{position:absolute;left:70px;right:70px;top:420px;color:#fff;font-weight:800;font-size:56px;line-height:1.18;letter-spacing:-.03em;text-shadow:0 3px 16px rgba(0,0,0,.5)}.tips div{margin:0 0 34px}
.pg{position:absolute;right:40px;top:40px;background:#fff;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px;z-index:4}</style>`;
const slide=(n,grid,h,tips)=>`<div class="g">${grid}</div><div class="sh"></div><div class="pg">${n}/3</div><div class="h">${h}</div><div class="tips">${tips.map(t=>`<div>• ${t}</div>`).join('')}</div>`;
const cover=(t,s,extra,img,pos)=>`<img src="${LOGO}" style="position:absolute;left:50%;top:46px;height:50px;transform:translateX(-50%)">
<div style="position:absolute;left:0;right:0;top:140px;text-align:center;font-weight:900;font-size:130px;line-height:1.04;letter-spacing:-.045em">${t}</div>
<div style="position:absolute;left:0;right:0;top:410px;text-align:center;font-family:'Pinyon Script';font-size:140px;line-height:1">${s}</div>
<img src="${f(img)}" style="position:absolute;left:0;bottom:0;width:1000px;height:900px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;left:0;right:0;top:600px;height:180px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>${extra}`;
const S={
'GT-0':cover('glow up tips','nobody tells you','<div style="position:absolute;left:0;right:0;bottom:60px;text-align:center;font-weight:900;font-size:70px;color:#fff;letter-spacing:-.03em;text-shadow:0 2px 14px rgba(0,0,0,.5)">part 1</div>','drafts/lead-magnets/vision-board-kit/img/pack-d52.jpg','50% 10%'),
'GT-1':slide(1,tile('07',1,0)+img('drafts/pinterest/kit-mockups/photo-jp.png')+tile('05',2,0)+tile('07',0,0),'skin',['spf every day, even in winter.','makeup off before bed. every single time.','new pillowcase every week.','water before coffee.']),
'GT-2':slide(2,tile('07',0,1)+tile('05',0,1)+tile('07',2,0)+tile('05',2,1),'hair',['brush from the ends up, not roots down.','pat it dry with a t-shirt, not a towel.','silk scrunchie instead of a tight elastic.','heat protectant before every hot tool.']),
'GT-3':slide(3,img('drafts/pinterest/kit-mockups/photo-jp.png')+tile('05',1,1)+tile('05',2,0)+tile('07',1,0),'nails',['cuticle oil every night, even on bare nails.','file one way, not back and forth.','gloves for dishes. your manicure will thank you.','a clear coat makes short nails look done.']),
'GT-4':cover('want more little<br>secrets?','','','drafts/lead-magnets/vision-board-kit/img/pack-d52.jpg','50% 10%')+`<div style="position:absolute;left:0;right:0;top:420px;text-align:center;font-weight:800;font-size:44px">follow for part 2 ✨</div>
<div style="position:absolute;left:0;right:0;top:490px;text-align:center;font-weight:500;font-size:34px">+ the free 2027 personal rebrand kit</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);top:560px;background:#111;color:#fff;font-weight:800;font-size:40px;padding:22px 50px;border-radius:999px;white-space:nowrap;z-index:3">issue11.app/free-kits →</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
