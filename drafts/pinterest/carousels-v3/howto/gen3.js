// Discipline carousel, 3 versions with photos chosen to SHOW the copy (Megan Dec 18: "The images don't match the copy" / "I want to see multiple versions").
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#fff;background:#000}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.fade{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72) 55%,rgba(0,0,0,.84))}
.logo{position:absolute;left:50%;top:44px;height:48px;transform:translateX(-50%);filter:invert(1);z-index:3}.sh{text-shadow:0 3px 22px rgba(0,0,0,.5)}
.pg{position:absolute;right:36px;top:36px;background:rgba(255,255,255,.92);color:#111;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px;z-index:3}
.cap{position:absolute;left:50%;transform:translateX(-50%);text-align:center;z-index:3}.cap span{background:#0d0d0d;color:#fff;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:6px 22px;border-radius:22px;line-height:1.42}</style>`;
const base=(img,pos,n)=>`<img class="bg" src="${P(img)}" style="object-position:${pos}"><img class="logo" src="${LOGO}">${n?`<div class="pg">${n}/3</div>`:''}`;
// look 1: dark fade + white type
const cov1=(t,s,t2,img,pos)=>base(img,pos)+`<div class="fade"></div><div class="sh" style="position:absolute;left:0;right:0;bottom:330px;text-align:center;font-weight:900;font-size:112px;line-height:1;letter-spacing:-.045em">${t}</div>
<div class="sh" style="position:absolute;left:0;right:0;bottom:190px;text-align:center;font-family:'Pinyon Script';font-size:140px;line-height:1">${s}</div><div class="sh" style="position:absolute;left:0;right:0;bottom:90px;text-align:center;font-weight:800;font-size:56px;letter-spacing:-.03em">${t2}</div>`;
const tip1=(n,img,pos,h,items)=>base(img,pos,n)+`<div class="fade"></div><div class="sh" style="position:absolute;left:70px;right:70px;bottom:${110+items.length*78}px;font-weight:900;font-size:92px;letter-spacing:-.04em;line-height:.98">${h}</div>
<div class="sh" style="position:absolute;left:70px;right:70px;bottom:90px;font-weight:800;font-size:46px;line-height:1.2;letter-spacing:-.02em">${items.map(i=>`<div style="margin:16px 0 0">• ${i}</div>`).join('')}</div>`;
const last1=(t,sub,img,pos)=>base(img,pos)+`<div class="fade"></div><div class="sh" style="position:absolute;left:0;right:0;bottom:330px;text-align:center;font-weight:900;font-size:120px;line-height:1;letter-spacing:-.045em">${t}</div>
<div class="sh" style="position:absolute;left:0;right:0;bottom:240px;text-align:center;font-weight:600;font-size:36px">${sub}</div><div style="position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#fff;color:#111;font-weight:800;font-size:42px;padding:22px 52px;border-radius:999px;white-space:nowrap">issue11.app/free-kits →</div>`;
// look 2: Girlhood black caption boxes on the photo (low, never on a face)
const cov2=(t,s,img,pos)=>`<div style="position:absolute;inset:0;background:#fff"></div><img src="${LOGO}" style="position:absolute;left:50%;top:46px;height:50px;transform:translateX(-50%)">
<div style="position:absolute;left:0;right:0;top:130px;text-align:center;color:#111;font-weight:900;font-size:118px;line-height:1.02;letter-spacing:-.045em">${t}</div><div style="position:absolute;left:0;right:0;top:390px;text-align:center;color:#111;font-family:'Pinyon Script';font-size:150px;line-height:1">${s}</div>
<img src="${P(img)}" style="position:absolute;left:0;bottom:0;width:1000px;height:900px;object-fit:cover;object-position:${pos}"><div style="position:absolute;left:0;right:0;top:600px;height:160px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>`;
const tip2=(n,img,pos,h,b)=>base(img,pos,n)+`<div class="cap" style="top:930px;width:860px;font-weight:900;font-size:84px;letter-spacing:-.035em"><span>${h}</span></div><div class="cap" style="top:1180px;width:880px;font-weight:800;font-size:44px;letter-spacing:-.015em"><span>${b}</span></div>`;
const last2=(t,sub,img,pos)=>cov2(t,'',img,pos)+`<div style="position:absolute;left:0;right:0;top:400px;text-align:center;color:#111;font-weight:600;font-size:36px">${sub}</div><div style="position:absolute;left:50%;transform:translateX(-50%);top:480px;background:#111;color:#fff;font-weight:800;font-size:42px;padding:22px 52px;border-radius:999px;white-space:nowrap;z-index:3">issue11.app/free-kits →</div>`;
const S={
// A · the habits (dark fade look)
'A-0':cov1('how to be the most','disciplined','version of yourself in 2027','p12','40% 10%'),
'A-1':tip1(1,'q1','55% 50%','start tiny',['1 page counts. so does 5 minutes.','same time, same place, every day.']),
'A-2':tip1(2,'q2','50% 30%','protect your<br>mornings',['no phone for the first 30 minutes.','a real breakfast, sitting down.']),
'A-3':tip1(3,'q3','40% 20%','keep your<br>promises to you',['you\'re the one you answer to.','miss once, never twice.']),
'A-4':last1('discipline<br>is sexy','follow for part 2 ✨ + the free 2027 rebrand kit','q6','50% 10%'),
// B · one disciplined day, night → morning → workout (dark fade look)
'B-0':cov1('how to be the most','disciplined','version of yourself in 2027','q6','50% 10%'),
'B-1':tip1(1,'q4','58% 50%','it starts the<br>night before',['phone down by 11.','plan tomorrow in 3 lines.']),
'B-2':tip1(2,'q7','50% 40%','water before<br>coffee',['fill the bottle the night before.','drink it before you open your phone.']),
'B-3':tip1(3,'q5','50% 10%','show up, even<br>for 10 minutes',['a short workout beats a skipped one.','miss once, never twice.']),
'B-4':last1('discipline<br>is sexy','follow for part 2 ✨ + the free 2027 rebrand kit','q3','40% 20%'),
// C · Girlhood caption-box look, habits
'C-0':cov2('how to be the most','disciplined','p12','40% 8%'),
'C-1':tip2(1,'q1','55% 50%','start tiny','1 page counts. so does 5 minutes. same time, same place, every day.'),
'C-2':tip2(2,'q2','50% 30%','protect your<br>mornings','no phone for the first 30 minutes. a real breakfast, sitting down.'),
'C-3':tip2(3,'q5','50% 5%','show up, even<br>for 10 minutes','a short workout beats a skipped one. miss once, never twice.'),
'C-4':last2('discipline<br>is sexy','follow for part 2 ✨ + the free 2027 rebrand kit','q6','50% 10%')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,'DSv-'+id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
