// Single pins in Megan's film-photo + notes-card look (Dec 22). Photos live in the scratchpad only; output too.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/',P=n=>'file://'+SP+'film/'+n+'.png',OUT=SP+'film-pins-logo';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#222;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.g{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}.g div,.full{background-size:cover;background-repeat:no-repeat}.full{position:absolute;inset:0}
.card{position:absolute;border-radius:60px;padding:34px 44px 44px}
.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px}.bt{width:64px;height:64px;border-radius:50%;background:rgba(128,128,128,.18);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800}.hd img{height:56px}
h2{font-weight:800;font-size:52px;line-height:1.06;text-transform:uppercase;margin-bottom:20px}li{list-style:none;font-size:38px;line-height:1.16;font-weight:500;margin-bottom:12px;padding-left:58px;position:relative}li:before{content:attr(data-m);position:absolute;left:4px}.dk .hd img{filter:invert(1)}.blk li{font-size:50px;margin-bottom:24px;padding-left:70px}.blk .sb{font-size:44px;margin-bottom:28px}
.sb{font-size:38px;font-weight:500;margin-bottom:18px}
.url{position:absolute;left:50%;transform:translateX(-50%);bottom:22px;border-radius:999px;padding:10px 34px;font-weight:800;font-size:32px}
.split{position:absolute;left:0;right:0;top:0;height:640px;display:grid;grid-template-columns:1fr 1fr}.split div{background-size:cover}
.lg{position:absolute;left:50%;transform:translateX(-50%);top:26px;background:#fff;border-radius:999px;padding:10px 30px;z-index:9}.lg img{height:54px;display:block}.blk{position:absolute;left:0;right:0;top:640px;bottom:0;padding:50px 60px}</style>`;
const LG=`<div class="lg"><img src="${LOGO}"></div>`;
const li=(a,m)=>a.map(x=>`<li data-m="${m}">${x}</li>`).join('');
const hd=`<div class="hd"><div class="bt">‹</div><img src="${LOGO}"><div class="bt">···</div></div>`;
const grid=(a)=>`<div class="g">${a.map(n=>`<div style="background-image:url(${P(n)});background-position:50% 25%"></div>`).join('')}</div>`;
const full=(n,pos)=>`<div class="full" style="background-image:url(${P(n)});background-position:${pos||'50% 20%'}"></div>`;
const url=(bg,fg)=>`<div class="url" style="background:${bg};color:${fg}">issue11.app</div>`;
// T1 centered card over 2x2 grid
const T1=(ph,bg,fg,h,items,m='•',top=300)=>grid(ph)+`<div class="card ${bg==='#111'?'dk':''}" style="left:150px;width:700px;top:${top}px;background:${bg};color:${fg}">${hd}<h2>${h}</h2><ul>${li(items,m)}</ul></div>`+url('#fff','#111');
// T2 full photo + bottom card
const T2=(ph,pos,bg,fg,h,items,m='☐',top=760)=>full(ph,pos)+`<div class="card" style="left:70px;width:860px;top:${top}px;background:${bg};color:${fg}"><h2>${h}</h2><ul>${li(items,m)}</ul></div>`+url('#fff','#111')+LG;
// T3 split: two photos on top, colored block with big type
const T3=(a,b,bg,fg,h,sub,items,m='→')=>`<div class="split"><div style="background-image:url(${P(a)});background-position:50% 25%"></div><div style="background-image:url(${P(b)});background-position:50% 25%"></div></div><div class="blk" style="background:${bg};color:${fg}"><h2 style="font-size:72px;line-height:1">${h}</h2><div class="sb">${sub}</div><ul>${li(items,m)}</ul></div>`+url('#fff','#111')+LG;
const PINS={
'01-goals':T1(['g1a','g1b','m1','b2'],'#fff','#111','how to set goals you will actually keep',['pick 1 goal, not 10','write why it matters to you','shrink it to one action a week','pick a reward for week 4','check in every sunday'],'☐'),
'02-reset':T2('m2','50% 10%','#ffe3ee','#111','sunday reset checklist ☑',['plan the week','tidy one space','move your body','charge your phone, close your tabs','pick your one small action']),
'03-vision':T3('g1d','b1','#f7a8c8','#111','2027 vision board ideas','cover these 6 areas:',['career + money','home','health + body','love + friendships','travel','who you are becoming']),
'04-morning':T1(['g1c','stoop','steps','bag1'],'#111','#fff','dream girl morning routine',['water before your phone','10 min move','one line in your journal','look at your goal','do your one small action'],'✦',320),
'05-glowup':T2('sequin','50% 10%','#fff6e5','#111','2027 glow up checklist',['skin + hair routine you will keep','one outfit you feel amazing in','a 10 min walk daily','cleaner phone + inbox','say no to one thing'],'☐',800),
'06-habits':T3('g2b','g1a','#fff','#111','habits to start in january','one at a time. add the next only when it sticks.',['week 1: water','week 2: movement','week 3: sleep','week 4: your goal action'],'☐'),
'07-questions':T1(['g2a','g2c','backstage','bag2'],'#ffe3ee','#111','ask yourself before 2027',['who do i want to be?','what do i want to let go of?','what do i want to feel?','what is one small step this week?'],'?',340),
'08-streak':T2('b2','50% 10%','#111','#fff','how to build a habit streak',['one action a day, no more','rest days do not break it','track it where you see it','reward yourself at 4 weeks'],'✦',800),
'09-journal':T2('stoop','50% 20%','#fff','#111','journal prompts for a fresh start',['what did i learn this year?','what do i want more of?','what am i ready to release?','who am i becoming?'],'✎',840),
'10-money':T3('steps','bag1','#fff6e5','#111','money goals for 2027','keep it simple:',['one number to save','one bill to pay off','one thing to sell','one reward when you hit it'],'$'),
'11-monthly':T1(['g2d','m2','sequin','backstage'],'#fff','#111','monthly goals template',['my 1 goal this month','why it matters','my weekly action','my reward'],'☐',320),
'12-selfcare':T2('g1c','50% 20%','#ffe3ee','#111','self care sunday list',['long shower, clean sheets','a real breakfast','a walk with no phone','early night'],'♡',860),
'13-rewards':T3('bag2','backstage','#f7a8c8','#111','rewards for hitting your goals','small, real, and yours:',['new headphones','a spa day','that bag','a weekend away'],'🎁'),
'14-checklist':T1(['g1d','g2b','b1','stoop'],'#111','#fff','dream girl checklist',['i know my goal','i know my one action','i have my reward','i am building my magazine'],'✦',340),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tp.html');fs.writeFileSync(fl,`<html><head><meta charset="utf-8">${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,id+'.png')})}
fs.unlinkSync(path.join(D,'tp.html'));await b.close()})();
