// Pins copied from the Dec 24 demand scrape formats (white emoji checklist, handwritten notebook, 2027 type cards, rich-in stack). Photos stay in scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/',P=n=>'file://'+SP+'film/'+n+'.png',OUT=SP+'demand';
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800&family=Caveat:wght@500;700&family=Lora:ital,wght@0,500;1,500&family=Playfair+Display:ital,wght@1,600&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif}
.lg{position:absolute;left:0;right:0;top:34px;text-align:center}.lg img{height:66px}.ft{position:absolute;left:0;right:0;bottom:46px;text-align:center;font:700 38px 'Inter Tight',sans-serif}
.ck{position:absolute;inset:0;background:#fff;padding:150px 90px 0}.ck h2{font-size:78px;font-weight:800;margin-bottom:50px;letter-spacing:-.02em}.ck .r{display:flex;align-items:center;gap:30px;font-size:50px;font-weight:500;margin-bottom:48px}.ck .c{width:56px;height:56px;border:4px solid #bbb;border-radius:50%;flex:none}
.nb{position:absolute;inset:0;background:#f4f1e8;background-image:repeating-linear-gradient(#f4f1e8 0 58px,#cfd8e6 58px 60px);padding:140px 90px 0;font-family:'Caveat',cursive;color:#222}.nb h2{font-size:104px;font-weight:700;margin-bottom:30px}.nb .g{display:grid;grid-template-columns:1fr 1fr;gap:20px 50px}.nb h3{font-size:62px;font-weight:700;margin:10px 0 4px}.nb li{list-style:none;font-size:52px;line-height:60px}.nb li:before{content:'☐ '}
.t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 70px}
.st{position:absolute;inset:0;display:grid;grid-template-rows:1fr 1fr 1fr}.st div{background-size:cover;background-position:50% 30%;display:flex;align-items:center;justify-content:center;color:#fff;font:italic 500 84px 'Lora',serif;text-shadow:0 2px 18px rgba(0,0,0,.6)}</style>`;
const lg=c=>`<div class="lg"><img src="${LOGO}" style="${c?'filter:invert(1)':''}"></div>`,ft=c=>`<div class="ft" style="color:${c}">issue11.app</div>`;
const chk=(title,items)=>`<div class="ck"><h2>${title}</h2>${items.map(i=>`<div class="r"><span class="c"></span>${i}</div>`).join('')}</div>`+lg()+ft('#111');
const nb=(title,cols)=>`<div class="nb"><h2>${title}</h2><div class="g">${cols.map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div>`+lg()+ft('#222');
const big=(bg,html,c)=>`<div class="t" style="background:${bg};color:${c}">${html}</div>`+lg(c==='#fff')+ft(c);
const stack=(a,t)=>`<div class="st">${a.map((n,i)=>`<div style="background-image:url(${P(n)})">${t[i]}</div>`).join('')}</div>`+lg(true)+ft('#fff');
const PINS={
'D1-glow-checklist':chk('Glow up checklist ✨',['Drink water 💧','SPF every day ☀️','Sleep before midnight 🌙','Move 4x a week 🏃‍♀️','One outfit you love 👗','Clean out your phone 📱','Pick your reward 🎁','One small action 💪']),
'D2-rebrand-notebook':nb('Rebranding myself ♡',[['Self care',['journal daily','skincare routine','read 10 pages']],['Mindset',['stop explaining','say it out loud','be nicer to me']],['Health',['more water','walk daily','sleep 8 hours']],['Style',['signature scent','new look','clean closet']],['Give up',['overthinking','late nights','comparing']],['Energy givers',['good playlists','nature','my people']]]),
'D3-2027-my-year':big('#ffd9ec','<div style="font:800 330px/0.95 \'Inter Tight\',sans-serif;letter-spacing:-.05em">2027</div><div style="font:italic 600 150px \'Playfair Display\',serif;margin-top:10px">is my year</div>','#111'),
'D4-2027-maroon':big('#4a1414','<div style="font:500 150px \'Lora\',serif;margin-bottom:200px">2027</div><div style="font:italic 500 92px/1.1 \'Lora\',serif">the year i do everything i planned.</div>','#fff'),
'D5-rich-in':stack(['bag1','hair1','fur3'],['rich in peace','rich in health','rich in love']),
'D6-10-habits':chk('10 habits to start before 2027',['1. Romanticize your routines','2. Take care of your body','3. Invest in yourself','4. Build a clean space','5. Be more intentional','6. Protect your peace','7. Do things that make you happy','8. Practice gratitude','9. Step out of your comfort zone','10. Believe in yourself']),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'td.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,id+'.png')})}
fs.unlinkSync(path.join(D,'td.html'));await b.close()})();
