// SK · "skills that make you your own dream girl" (Megan Dec 18: "Ok this is PERFECT CAROUSEL", format from @girlhood "skills that make you that girl", 1.9K).
// Format copied (white cover + cutout-style photo, 2x2 photo grids with black rounded caption boxes, follow-style last slide); words + photos ours. No caption box over a face.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, vb=n=>f('drafts/pinterest/click-first/vbpack-'+n+'.png');
const tile=(n,c,r)=>`<div style="background:url(${vb(n)});background-size:300% 200%;background-position:${[0,50,100][c]}% ${r?100:0}%"></div>`;
const img=p=>`<div style="background:url(${f(p)}) center/cover"></div>`;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;background:#fff}
.g{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px}
.cap{position:absolute;left:50%;transform:translateX(-50%);text-align:center;z-index:3}.cap span{display:inline;background:#0d0d0d;color:#fff;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:6px 22px;border-radius:22px;line-height:1.42}
.t{top:560px;width:820px;font-weight:900;font-size:82px;letter-spacing:-.035em}.b{top:790px;width:880px;font-weight:800;font-size:44px;letter-spacing:-.015em}
.pg{position:absolute;right:40px;top:40px;background:#fff;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px;z-index:4}</style>`;
const skill=(n,grid,t,b)=>`<div class="g">${grid}</div><div class="pg">${n}/3</div><div class="cap t"><span>${t}</span></div><div class="cap b"><span>${b}</span></div>`;
const S={
'SK-0':`<img src="${LOGO}" style="position:absolute;left:50%;top:46px;height:52px;transform:translateX(-50%)">
<div style="position:absolute;left:0;right:0;top:150px;text-align:center;font-weight:900;font-size:124px;line-height:1.05;letter-spacing:-.045em">skills that<br>make you</div>
<div style="position:absolute;left:0;right:0;top:400px;text-align:center;font-family:'Pinyon Script';font-size:150px;line-height:1">that girl</div>
<img src="${f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg')}" style="position:absolute;left:0;bottom:0;width:1000px;height:880px;object-fit:cover;object-position:50% 5%">
<div style="position:absolute;left:0;right:0;top:620px;height:160px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>`,
'SK-1':skill(1,img('drafts/lead-magnets/vision-board-kit/page-03.png')+tile('07',1,0)+img('drafts/pinterest/kit-mockups/photo-jp.png')+img('drafts/lead-magnets/vision-board-kit/page-01.png'),'making things<br>look good','pick up basic design (canva is enough). your vision board, your slides, your posts: all of it looks better.'),
'SK-2':skill(2,tile('07',0,1)+tile('05',2,0)+tile('07',2,0)+tile('05',0,1),'speaking with<br>confidence','say your idea in one clear sentence, start the conversation first, and stop rehearsing every word in your head.'),
'SK-3':skill(3,tile('05',0,0)+tile('05',1,1)+tile('05',2,1)+tile('07',2,1),'understanding<br>money','budget, save, invest a little, and know "i want it" from "i need it".'),
'SK-4':`<img src="${LOGO}" style="position:absolute;left:50%;top:46px;height:52px;transform:translateX(-50%)">
<div style="position:absolute;left:0;right:0;top:170px;text-align:center;font-weight:900;font-size:104px;line-height:1.08;letter-spacing:-.045em">follow for part 2 ✨</div>
<div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-weight:500;font-size:40px;line-height:1.35">and start with the free 2027 personal rebrand kit:<br>30 chatgpt prompts + a 30-day challenge</div>
<img src="${f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg')}" style="position:absolute;left:0;bottom:0;width:1000px;height:760px;object-fit:cover;object-position:50% 5%">
<div style="position:absolute;left:0;right:0;top:740px;height:140px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>
<div style="position:absolute;left:50%;transform:translateX(-50%);top:500px;background:#0d0d0d;color:#fff;font-weight:800;font-size:44px;padding:24px 56px;border-radius:999px;white-space:nowrap;z-index:3">issue11.app/free-kits →</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
