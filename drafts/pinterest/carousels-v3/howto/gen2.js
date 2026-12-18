// v2 look (Megan Dec 18: "I don't like the graphics of it"): full-bleed photos, bold white type low on the image (never on a face), soft dark fade, Girlhood feel.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#fff;background:#000}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.fade{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72) 55%,rgba(0,0,0,.82))}
.logo{position:absolute;left:50%;top:44px;height:48px;transform:translateX(-50%);filter:invert(1);z-index:3}.sh{text-shadow:0 3px 22px rgba(0,0,0,.45)}</style>`;
const cover=(t,s,t2,img,pos)=>`<img class="bg" src="${P(img)}" style="object-position:${pos}"><div class="fade"></div><img class="logo" src="${LOGO}">
<div class="sh" style="position:absolute;left:0;right:0;bottom:${t2?330:250}px;text-align:center;font-weight:900;font-size:112px;line-height:1;letter-spacing:-.045em">${t}</div>
<div class="sh" style="position:absolute;left:0;right:0;bottom:${t2?190:110}px;text-align:center;font-family:'Pinyon Script';font-size:140px;line-height:1">${s}</div>
${t2?`<div class="sh" style="position:absolute;left:0;right:0;bottom:90px;text-align:center;font-weight:800;font-size:56px;letter-spacing:-.03em">${t2}</div>`:''}`;
const tip=(n,img,pos,h,items)=>`<img class="bg" src="${P(img)}" style="object-position:${pos}"><div class="fade"></div><img class="logo" src="${LOGO}">
<div style="position:absolute;right:36px;top:36px;background:rgba(255,255,255,.92);color:#111;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px;z-index:3">${n}/3</div>
<div class="sh" style="position:absolute;left:70px;right:70px;bottom:${110+items.length*78}px;font-weight:900;font-size:92px;letter-spacing:-.04em;line-height:.98">${h}</div>
<div class="sh" style="position:absolute;left:70px;right:70px;bottom:90px;font-weight:800;font-size:46px;line-height:1.2;letter-spacing:-.02em">${items.map(i=>`<div style="margin:16px 0 0">• ${i}</div>`).join('')}</div>`;
const last=(t,sub,img,pos)=>`<img class="bg" src="${P(img)}" style="object-position:${pos}"><div class="fade"></div><img class="logo" src="${LOGO}">
<div class="sh" style="position:absolute;left:0;right:0;bottom:330px;text-align:center;font-weight:900;font-size:120px;line-height:1;letter-spacing:-.045em">${t}</div>
<div class="sh" style="position:absolute;left:0;right:0;bottom:240px;text-align:center;font-weight:600;font-size:36px">${sub}</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#fff;color:#111;font-weight:800;font-size:42px;padding:22px 52px;border-radius:999px;white-space:nowrap">issue11.app/free-kits →</div>`;
const S={
'DS2-0':cover('how to be the most','disciplined','version of yourself in 2027','p12','40% 10%'),
'DS2-1':tip(1,'p5','50% 10%','start tiny',['5 minutes counts. so does 1 page.','same time, same place, every day.']),
'DS2-2':tip(2,'p10','50% 8%','protect your<br>mornings',['no phone for the first 30 minutes.','plan tomorrow tonight, in 3 lines.']),
'DS2-3':tip(3,'p4','50% 0%','keep your<br>promises to you',['miss once, never twice.','track it, don\'t punish yourself.']),
'DS2-4':last('discipline<br>is sexy','follow for part 2 ✨ + the free 2027 rebrand kit','p12','40% 10%')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
