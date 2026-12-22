// Batch 4 (Dec 22): 18 pins in Megan's viral reference voice. Photos and output stay in the scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/',P=n=>'file://'+SP+'film/'+n+'.png',OUT=SP+'batch7';
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800&family=Playfair+Display:ital,wght@0,600;1,500;1,600&family=DM+Serif+Display&family=Caveat:wght@600;700&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111;background:#fff}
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
.tw{position:absolute;left:50px;right:50px;top:130px;background:#fff;border-radius:40px;padding:40px 44px 36px}.tw .who{display:flex;align-items:center;gap:20px;margin-bottom:22px}.tw .av{width:84px;height:84px;border-radius:50%;background:#ffe3ee;display:flex;align-items:center;justify-content:center}.tw .av img{width:56px}.tw .n{font-weight:800;font-size:36px}.tw .h{font-size:30px;color:#666}.tw .s{font-size:44px;font-weight:700;margin-bottom:24px}.tw .pic{height:800px;border-radius:26px;background-size:cover;background-position:50% 25%}.tw .cap{font-size:52px;font-weight:800;line-height:1.1;margin-top:26px}.ph{position:absolute;left:60px;right:60px;bottom:150px;font-weight:800;font-size:84px;line-height:1.02;letter-spacing:-.02em;text-shadow:0 3px 24px rgba(0,0,0,.55)}.lab{position:absolute;background:#fff;color:#111;border-radius:999px;padding:12px 28px;font-weight:700;font-size:38px;white-space:nowrap}.me{position:absolute;background:#fff;color:#111;border-radius:999px;padding:14px 44px;font-weight:800;font-size:56px}.ps{position:absolute;left:70px;right:70px;bottom:230px;text-align:center;color:#fff;font-family:'Playfair Display',serif;font-style:italic;font-weight:500;font-size:92px;line-height:1.08;text-shadow:0 2px 26px rgba(0,0,0,.5)}.sbig{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 80px}.loop{font-family:'Caveat',cursive;font-weight:700;font-size:104px;line-height:1.1;color:#fff}.loop i{display:block;font-style:normal;font-size:70px;opacity:.9}</style>`;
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
const ps=(img,line,pos)=>full(img,pos)+`<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.55) 100%)"></div><div class="ps">${line}</div>`+url('#fff','#111');
const serifBig=(bg,fg,line,small)=>`<div class="sbig" style="background:${bg};color:${fg}"><div style="font-family:'DM Serif Display',serif;font-size:130px;line-height:1.02;font-style:italic">${line}</div><div style="font-size:38px;font-weight:700;margin-top:56px;font-family:'Inter Tight',sans-serif">${small}</div></div>`+url('#fff','#111');
const plain=(line,small)=>`<div class="sbig" style="background:#fff;color:#111"><div style="font-family:'Inter Tight',sans-serif;font-weight:500;font-size:112px;letter-spacing:-.03em">${line}</div><div style="font-size:38px;font-weight:700;margin-top:56px;color:#d81b7a">${small}</div></div>`+url('#111','#fff');
const loop=(bg,lines,small)=>`<div class="sbig" style="background:${bg}"><div class="loop">${lines.join('<i>↓</i>')}</div><div style="font-size:38px;font-weight:700;margin-top:56px;color:#fff;font-family:'Inter Tight',sans-serif">${small}</div></div>`+url('#fff','#111');
const caps=(line,small)=>`<div class="sbig" style="background:#fff;color:#111"><div style="font-family:'Playfair Display',serif;font-weight:600;font-size:118px;line-height:1.05;text-transform:uppercase">${line}</div><div style="font-size:38px;font-weight:700;margin-top:56px;font-family:'Inter Tight',sans-serif">${small}</div></div>`+url('#111','#fff');
const pb=(img,line,pos,bg,fg)=>`<div style="position:absolute;left:0;right:0;top:0;height:1130px;background-image:url(${P(img)});background-size:cover;background-position:${pos||'50% 30%'}"></div><div style="position:absolute;left:0;right:0;top:1130px;bottom:0;background:${bg};color:${fg};display:flex;align-items:flex-start;justify-content:center;text-align:center;padding:60px 80px 0;font-family:'Playfair Display',serif;font-style:italic;font-weight:500;font-size:84px;line-height:1.05">${line}</div>`+url('#fff','#111');
const pt=(img,line,pos)=>full(img,pos)+`<div class="ps" style="bottom:auto;top:150px">${line}</div>`+url('#fff','#111');
const lab2=(img,pos,labels)=>full(img,pos)+labels.map(l=>`<div class="lab" style="left:${l[1]}px;top:${l[2]}px">${l[0]}</div>`).join('')+url('#fff','#111');
const PINS={
'R1-fur':ps('fur',"i'll have it all:<br>the career, the love, the life",'50% 30%'),
'R2-roll1':ps('roll1','manifesting for a huge glow up','50% 30%'),
'R3-roll2':ps('roll2','spoiled by the universe ⭐','50% 30%'),
'R4-roll3':ps('roll3','my comeback will be insane','50% 30%'),
'R5-mk1':ps('mk1','i only get prettier and richer','50% 20%'),
'R6-lock1':ps('lock1','discipline &amp; consistency','50% 30%'),
'R7-lock2':ps('lock2','keep working on yourself','50% 30%'),
'S1-champ1':ps('champ1','thank u, next','50% 40%'),
'S2-champ2':ps('champ2','all my manifestations come true','50% 40%'),
'S3-jet1':ps('jet1','yes money can buy happiness','50% 40%'),
'S4-jet2':ps('jet2','i look good in every angle','50% 20%'),
'S5-pray1':pt('pray1','everything i pray for, i also plan for','50% 40%'),
'S6-pray2':lab2('pray2','50% 40%',[['money',60,190],['success',640,190],['good habits',60,330],['2027',720,330],['good health',60,1060],['shiny hair',600,1080],['good friends',90,1240],['more energy',560,1260]]),
'S7-hair1':ps('hair1','i am becoming the best version of myself','50% 40%'),
'S8-hair2':ps('hair2','my aura is so magnetic','50% 40%'),
'S9-fur3':ps('fur3','this chapter is personal','50% 40%'),
'S10-face1':pb('face1','soul too pretty to deal with ugly energy','50% 30%','#f7a8c8','#111'),
'S11-face2':pb('face2','i just keep getting prettier','50% 30%','#111','#fff'),
'S12-pink':pb('pinkhair','i always win','50% 30%','#fff','#d81b7a'),
'S13-rollsun':ps('rollsun','everything i manifest comes true','50% 30%'),
'S14-curtain':ps('curtain','i either get what i want or get something better than i ever imagined','50% 20%'),
'S15-dog1':pb('dog1','i can buy anything i want with my own money','50% 40%','#111','#fff'),
'S16-dog2':pb('dog2','i am exactly who i think i am','50% 30%','#ffe3ee','#111'),
'S17-dog3':ps('dog3','universe working in my favour','50% 40%'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tb.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}${LG}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,id+'.png')})}
fs.unlinkSync(path.join(D,'tb.html'));await b.close()})();
