// Batch 4 (Dec 22): 18 pins in Megan's viral reference voice. Photos and output stay in the scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/',P=n=>'file://'+SP+'film/'+n+'.png',OUT=SP+'batch4';
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800&family=Playfair+Display:ital,wght@1,600&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111;background:#fff}
.lg{position:absolute;left:50%;transform:translateX(-50%);top:26px;background:#fff;border-radius:999px;padding:10px 30px;z-index:9}.lg img{height:54px;display:block}.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:24px;border-radius:999px;padding:10px 34px;font-weight:800;font-size:32px}
.nb{position:absolute;inset:0;padding:150px 70px 70px}.nt{display:flex;justify-content:space-between;font-size:40px;font-weight:600;margin-bottom:50px}
.nd{font-size:30px;margin-bottom:10px;opacity:.55;text-align:center}.nh{font-size:96px;font-weight:800;line-height:1.02;margin-bottom:34px}
.nl{font-size:58px;line-height:1.2;font-weight:500;margin-bottom:34px}.nlink{font-size:48px;font-weight:700;margin-top:30px;text-decoration:underline}
.bt{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:90px;text-align:left}.bt h1{font-weight:800;font-size:128px;line-height:.95;letter-spacing:-.03em}.bt .sm{font-size:40px;font-weight:700;margin-top:60px}
.g{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}.g div,.full{background-size:cover}.full{position:absolute;inset:0}
.card{position:absolute;border-radius:60px;padding:34px 44px 44px}.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px}.b2{width:64px;height:64px;border-radius:50%;background:rgba(128,128,128,.18);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800}.hd img{height:56px}.dk .hd img{filter:invert(1)}
h2{font-weight:800;font-size:52px;line-height:1.06;text-transform:uppercase;margin-bottom:20px}li{list-style:none;font-size:38px;line-height:1.16;font-weight:500;margin-bottom:12px;padding-left:58px;position:relative}li:before{content:attr(data-m);position:absolute;left:4px}
.split{position:absolute;left:0;right:0;top:0;height:640px;display:grid;grid-template-columns:1fr 1fr}.split div{background-size:cover;background-position:50% 25%}.blk{position:absolute;left:0;right:0;top:640px;bottom:0;padding:50px 60px}.blk h2{font-size:72px;line-height:1}.blk .sb{font-size:44px;margin-bottom:28px}.blk li{font-size:50px;margin-bottom:24px;padding-left:70px}
.top{position:absolute;left:0;right:0;top:0;height:400px;background:#fff;padding:120px 60px 40px;display:flex;align-items:center;font-weight:800;font-size:66px;line-height:1.06}.img{position:absolute;left:0;right:0;background-size:cover}.bot{position:absolute;left:0;right:0;bottom:0;height:250px;background:#fff;text-align:center;padding-top:40px}.bot .l{font-size:40px;font-weight:700}.url{display:inline-block;margin-top:16px;background:#111;color:#fff;border-radius:999px;padding:12px 40px;font-weight:800;font-size:34px}
.tw{position:absolute;left:50px;right:50px;top:130px;background:#fff;border-radius:40px;padding:40px 44px 36px}.tw .who{display:flex;align-items:center;gap:20px;margin-bottom:22px}.tw .av{width:84px;height:84px;border-radius:50%;background:#ffe3ee;display:flex;align-items:center;justify-content:center}.tw .av img{width:56px}.tw .n{font-weight:800;font-size:36px}.tw .h{font-size:30px;color:#666}.tw .s{font-size:44px;font-weight:700;margin-bottom:24px}.tw .pic{height:800px;border-radius:26px;background-size:cover;background-position:50% 25%}.tw .cap{font-size:52px;font-weight:800;line-height:1.1;margin-top:26px}.ph{position:absolute;left:60px;right:60px;bottom:150px;font-weight:800;font-size:84px;line-height:1.02;letter-spacing:-.02em;text-shadow:0 3px 24px rgba(0,0,0,.55)}.lab{position:absolute;background:#fff;color:#111;border-radius:999px;padding:12px 30px;font-weight:700;font-size:40px}.me{position:absolute;background:#fff;color:#111;border-radius:999px;padding:14px 44px;font-weight:800;font-size:56px}</style>`;
const LG=`<div class="lg"><img src="${LOGO}"></div>`;
const url=(bg,fg)=>`<div class="pill" style="background:${bg};color:${fg}">issue11.app</div>`;
const notes=(dark,title,lines,link)=>{const bg=dark?'#000':'#fff',fg=dark?'#fff':'#111';return `<div class="nb" style="background:${bg};color:${fg}"><div class="nt"><span style="color:#f5b301">‹ Notes</span><span style="color:#f5b301">⋯</span></div><div class="nd">December 27, 2026 at 7:10 AM</div><div class="nh">${title}</div>${lines.map(l=>`<div class="nl">${l}</div>`).join('')}<div class="nlink" style="color:#f5b301">${link}</div></div>`+url(dark?'#1c1c1e':'#f2f2f2',fg)};
const big=(bg,fg,h,sm)=>`<div class="bt" style="background:${bg};color:${fg}"><h1>${h}</h1><div class="sm">${sm}</div></div>`+url('#fff','#111');
const gridbg=a=>`<div class="g">${a.map(n=>`<div style="background-image:url(${P(n)});background-position:50% 25%"></div>`).join('')}</div>`;
const li=(a,m)=>a.map(x=>`<li data-m="${m}">${x}</li>`).join('');
const hd=`<div class="hd"><div class="b2">‹</div><img src="${LOGO}"><div class="b2">···</div></div>`;
const T1=(ph,bg,fg,h,items,m,top)=>gridbg(ph)+`<div class="card ${bg==='#111'?'dk':''}" style="left:150px;width:700px;top:${top}px;background:${bg};color:${fg}">${hd}<h2>${h}</h2><ul>${li(items,m)}</ul></div>`+url('#fff','#111');
const T3=(a,b,bg,h,sub,items,m)=>`<div class="split"><div style="background-image:url(${P(a)})"></div><div style="background-image:url(${P(b)})"></div></div><div class="blk" style="background:${bg}"><h2>${h}</h2><div class="sb">${sub}</div><ul>${li(items,m)}</ul></div>`+url('#fff','#111');
const meme=(img,txt,line,pos)=>`<div class="top">${txt}</div><div class="img" style="top:400px;bottom:250px;background-image:url(${P(img)});background-position:${pos||'50% 30%'}"></div><div class="bot"><div class="l">${line}</div><div class="url">issue11.app</div></div>`;
const tweet=(img,setup,cap,pos)=>`<div style="position:absolute;inset:0;background:#f7a8c8"></div><div class="tw"><div class="who"><div class="av"><img src="${LOGO}"></div><div><div class="n">ISSUE11</div><div class="h">issue11.app</div></div></div><div class="s">${setup}</div><div class="pic" style="background-image:url(${P(img)});background-position:${pos||'50% 25%'}"></div><div class="cap">${cap}</div></div>`+url('#fff','#111');
const full=(img,pos)=>`<div class="full" style="background-image:url(${P(img)});background-position:${pos||'50% 20%'}"></div>`;
const ph=(img,line,color,pos)=>full(img,pos)+`<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,.72) 100%)"></div><div class="ph" style="color:${color||'#fff'}">${line}</div>`+url('#fff','#111');
const lab=(img,pos,labels,me)=>full(img,pos)+labels.map(l=>`<div class="lab" style="left:${l[1]}px;top:${l[2]}px">${l[0]}</div>`).join('')+`<div class="me" style="left:${me[0]}px;top:${me[1]}px">me</div>`+url('#fff','#111');
const PINS={
'B1-doors':big('radial-gradient(circle at 50% 45%,#d81b7a 0%,#ef5a9d 40%,#ffb3d1 80%)','#fff','doors open for the girl with a plan','free vision board kit → issue11.app'),
'B2-wantsme':big('radial-gradient(circle at 50% 45%,#8f7bff 0%,#c9b6ff 45%,#ffd9ec 85%)','#fff','everything i want wants me back','free journal prompts → issue11.app'),
'B3-todo':big('radial-gradient(circle at 50% 45%,#ff8a6b 0%,#ffb199 45%,#ffe8d6 90%)','#111','my vision board is my to-do list now','free rebrand kit → issue11.app'),
'B4-lucky':big('#111','#ff7ab8','i am the girl things work out for','free vision board kit → issue11.app'),
'P1-glowing':ph('m1','the goal is to be glowing, rested and on schedule','#ff7ab8','50% 20%'),
'P2-happier':ph('b2','i wake up happier, rested and on schedule','#fff','50% 30%'),
'P3-pic':ph('stoop','i will have a pic like this one day, and i have a plan','#ff7ab8','50% 20%'),
'P4-doors':ph('sequin','doors are opening for me','#fff','50% 10%'),
'P5-focused':ph('m2','in 2027 i stay focused and get the reward','#ff7ab8','50% 20%'),
'L1-me':lab('b2','50% 30%',[['a plan',60,300],['a reward',640,260],['glowing',50,720],['on schedule',620,720],['one small action',60,1010],['vision board',640,1010]],[395,1120]),
'L2-me':lab('stoop','50% 20%',[['good energy',640,280],['a plan',700,520],['a reward',640,780],['on schedule',620,1020],['traveling soon',560,1240]],[330,1130]),
'M1-universe':meme('shower2','the universe<br>my manifestations<br>me:','free manifestation vision board kit →','50% 30%'),
'M2-blessings':meme('steps','blessings from the universe<br>me:','free 2027 glow up kit →','50% 35%'),
'M3-tweet':tweet('b1','my new favorite affirmation','everything i put on my vision board becomes my reality.','50% 20%'),
'M4-tweet':tweet('g2b','my vision board is becoming my reality','people say yes to the girl with a plan.','50% 20%'),
'N1-list':notes(false,'my 2027 manifestation list',['one goal, written down','one small action a week','a reward i actually want','a vision board i look at daily','thank you, universe'],'free vision board kit → issue11.app'),
'N2-scripting':notes(true,'scripting example',['"it is january and i am so happy that my one goal is on track."','"i did my small action this week and picked my reward."','"everything works out for me."'],'free journal prompts → issue11.app'),
'N3-369':notes(false,'369 method notes',['write your desire 3 times in the morning','6 times in the afternoon','9 times at night','then take one small action toward it'],'free vision board kit → issue11.app'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tb.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}${LG}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,id+'.png')})}
fs.unlinkSync(path.join(D,'tb.html'));await b.close()})();
