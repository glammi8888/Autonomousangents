// 3 Girlhood-format carousels (Megan Dec 18: topics word for word + "I love the girlhood formats" + "new images"). Photos = Megan's new Drive shots (no lookalikes), kept outside the repo; text never over a face.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;background:#fff;color:#111}
.logo{position:absolute;left:50%;top:46px;height:50px;transform:translateX(-50%);z-index:3}</style>`;
const cover=(t,s,t2,img,pos)=>`<img class="logo" src="${LOGO}"><div style="position:absolute;left:0;right:0;top:130px;text-align:center;font-weight:900;font-size:118px;line-height:1.02;letter-spacing:-.045em">${t}</div>
<div style="position:absolute;left:0;right:0;top:${t2?370:395}px;text-align:center;font-family:'Pinyon Script';font-size:132px;line-height:1">${s}</div>
${t2?`<div style="position:absolute;left:0;right:0;top:500px;text-align:center;font-weight:900;font-size:80px;letter-spacing:-.04em">${t2}</div>`:''}
<img src="${P(img)}" style="position:absolute;left:0;bottom:0;width:1000px;height:860px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;left:0;right:0;top:640px;height:150px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>`;
const tip=(n,img,pos,h,items)=>`<img src="${P(img)}" style="position:absolute;left:0;top:0;width:1000px;height:760px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;right:36px;top:36px;background:#fff;border-radius:30px;padding:8px 20px;font-weight:800;font-size:26px">${n}/3</div>
<div style="position:absolute;left:70px;right:70px;top:810px;font-weight:900;font-size:76px;letter-spacing:-.04em;line-height:1">${h}</div>
<div style="position:absolute;left:70px;right:70px;top:${h.includes('<br>')?1010:930}px;font-weight:600;font-size:42px;line-height:1.3">${items.map(i=>`<div style="margin:0 0 20px">• ${i}</div>`).join('')}</div>
<img src="${LOGO}" style="position:absolute;left:70px;bottom:40px;height:36px">`;
const last=(t,sub,img,pos,link)=>cover(t,'','',img,pos).replace('font-size:118px','font-size:'+((t.match(/<br>/g)||[]).length>1?84:118)+'px')+`<div style="position:absolute;left:0;right:0;top:${(t.match(/<br>/g)||[]).length>1?420:t.includes('<br>')?380:270}px;text-align:center;font-weight:500;font-size:36px;line-height:1.35">${sub}</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);top:${(t.match(/<br>/g)||[]).length>1?490:t.includes('<br>')?480:370}px;background:#111;color:#fff;font-weight:800;font-size:42px;padding:22px 52px;border-radius:999px;white-space:nowrap;z-index:3">${link}</div>`;
const S={
// FC · how to get a lethal face card in 2027 (BANK: "My face card is absolutely lethal")
'FC-0':cover('how to get a','lethal face card','in 2027','p11','55% 20%'),
'FC-1':tip(1,'p10','50% 12%','skin first',['spf every day, even in winter.','makeup off every night. no exceptions.','clean pillowcase every week.','water before coffee.']),
'FC-2':tip(2,'p1','50% 30%','the glow',['sleep before midnight.','ice roller in the morning.','lip balm before your lips feel dry.','a little blush high on the cheeks.']),
'FC-3':tip(3,'p6','50% 40%','the details',['brows brushed up, every day.','nails clean and short beats long and chipped.','one signature scent.','smile with your eyes.']),
'FC-4':last('my face card is<br>absolutely lethal','follow for part 2 ✨<br>+ the free 2027 personal rebrand kit','p11','55% 20%','issue11.app/free-kits →'),
// DG2 · how to be your own dream girl (brand line)
'DQ-0':cover('how to be','your own dream girl','','p10','50% 10%'),
'DQ-1':tip(1,'p9','50% 45%','she knows what<br>she wants',['she writes her 2027 list (even the scary stuff).','3 things max, not 30.','she says it out loud.']),
'DQ-2':tip(2,'p5','50% 15%','she takes care<br>of her',['a workout she doesn\'t hate.','in bed before midnight.','one slow morning a week.']),
'DQ-3':tip(3,'p2','50% 30%','she takes<br>the action',['1 to 3 small actions a week.','she starts before she feels ready.','every sunday she notices what changed.']),
'DQ-4':last('ready to be your<br>own dream girl?','start with the free 2027 personal rebrand kit:<br>30 chatgpt prompts + a 30-day challenge','p10','50% 10%','issue11.app/free-kits →'),
// EV · how to get everything you want in life
'EV-0':cover('how to get','everything you want','in life','p8','50% 15%'),
'EV-1':tip(1,'p8','50% 25%','get specific',['not "more money": the actual number.','not "a glow up": the 3 habits.','write it like it already happened.']),
'EV-2':tip(2,'p3','50% 35%','ask for it',['ask for the raise.','ask for help before you burn out.','say yes to the things that scare you a little.']),
'EV-3':tip(3,'p12','50% 20%','take the action',['one small action a week.','plan for what gets in the way.','count the small wins, not just the big one.']),
'DS-0':cover('how to be the most','disciplined','version of yourself in 2027','p4','50% 15%').replace('font-size:80px;letter-spacing:-.04em">version','font-size:56px;letter-spacing:-.03em">version'),
'DS-1':tip(1,'p5','50% 15%','start tiny',['5 minutes counts. so does 1 page.','same time, same place, every day.','make it easy to start and hard to skip.']),
'DS-2':tip(2,'p10','50% 15%','protect your<br>mornings',['no phone for the first 30 minutes.','plan tomorrow tonight, in 3 lines.','in bed before midnight.']),
'DS-3':tip(3,'p12','50% 20%','keep your<br>promises to you',['1 to 3 small actions a week, not 30.','miss once, never twice.','track it, don\'t punish yourself for it.']),
'DS-4':last('discipline is sexy','follow for part 2 ✨<br>+ the free 2027 rebrand kit (a 30-day challenge)','p12','50% 15%','issue11.app/free-kits →'),
'EV-4':last('whoever told you you<br>can\'t have it all is<br>lying to you','follow for more ✨ + the free 2027 vision board kit','p7','70% 55%','issue11.app/free-kits →')};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
