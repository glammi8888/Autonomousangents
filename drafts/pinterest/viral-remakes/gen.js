// TOFU remakes of the top scraped viral pins (Megan, Dec 19: "Look at your previously scraped pins when it comes to virality and replicate please").
// Source: ../viral/2026-11-30-viral-pins.json (ranked by reactions). We copy the FORMAT only: our own words, Megan's own photos (scratchpad, not in the public repo).
// V1 = "glow up checklist" 2 columns over a photo (1,418) · V2 = "things to do to reset for the new year" by section (918)
// V3 = "journal prompt #20" big text over a journal photo (902) · V4 = "10 habits to start before 2027" list (1,387)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700;800;900&family=Nunito:wght@700;800;900&family=Playfair+Display:wght@400;500&family=Montserrat:wght@800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.foot{position:absolute;left:0;right:0;bottom:0;height:120px;display:flex;align-items:center;justify-content:center;gap:26px;font-weight:800;font-size:32px}.foot img{height:58px}</style>`;
const foot=(bg,fg,inv,t)=>`<div class="foot" style="background:${bg};color:${fg}"><img src="${LOGO}" style="${inv?'filter:invert(1)':''}"><span>${t}</span></div>`;
const L1=['spf every day','water first','silk pillowcase','weekly hair mask','nails done','brows shaped','lip balm always','clean sheets','stretch at night','walk every day','protein breakfast','floss nightly','posture check','new perfume'];
const L2=['journal at night','read 10 pages','phone down early','unfollow freely','solo dates','new playlist','wardrobe edit','save first','say no more','be on time','vision board','one small action','keep promises','be consistent'];
const col=a=>a.map(t=>`<div>✨ ${t}</div>`).join('');
const S={
'V1-glow-up-checklist':`<img class="bg" src="${P('n2')}" style="object-position:50% 40%"><div style="position:absolute;inset:0;background:rgba(40,10,30,.42)"></div>
<div style="position:absolute;left:0;right:0;top:70px;text-align:center;font-family:Nunito;font-weight:900;font-size:96px;color:#fff;letter-spacing:-.02em;text-shadow:0 3px 14px rgba(0,0,0,.55)">glow up checklist</div>
<div style="position:absolute;left:0;right:0;top:190px;text-align:center;font-family:Nunito;font-weight:800;font-size:34px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6)">2027 edition</div>
<div style="position:absolute;left:70px;right:50px;top:285px;display:grid;grid-template-columns:1fr 1fr;gap:0 30px;font-family:Nunito;font-weight:800;font-size:41px;line-height:1.66;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.65)"><div>${col(L1)}</div><div>${col(L2)}</div></div>
${foot('#fff','#111',0,'the free 2027 glow up kit → issue11.app')}`,
'V2-new-year-reset':`<div style="position:absolute;inset:0;background:#fff"></div>
<div style="position:absolute;left:0;right:0;top:90px;text-align:center;font-family:'Playfair Display';font-size:92px;line-height:1.05">things to do</div>
<div style="position:absolute;left:0;right:0;top:200px;text-align:center;font-family:'Playfair Display';font-size:54px;line-height:1.15">to reset before 2027</div>
<div style="position:absolute;right:120px;top:70px;font-size:70px;color:#c9a96a">☆</div><div style="position:absolute;right:200px;top:150px;font-size:44px;color:#c9a96a">☆</div><div style="position:absolute;left:130px;top:230px;font-size:40px;color:#c9a96a">☆</div>
<div style="position:absolute;left:110px;right:90px;top:360px;font-size:35px;line-height:1.5;font-weight:500">
<div style="font-family:'Playfair Display';font-size:34px;letter-spacing:.14em;margin:0 0 12px">DIGITAL RESET</div>
<div>• clean out your camera roll</div><div>• unfollow anything that makes you feel bad</div><div>• delete the apps you never open</div><div>• sort your notes and screenshots</div><div>• back up your favorite photos</div>
<div style="font-family:'Playfair Display';font-size:34px;letter-spacing:.14em;margin:44px 0 12px">SPACE RESET</div>
<div>• sell what you don't wear</div><div>• wash every blanket and pillow</div><div>• check your makeup and skincare dates</div><div>• clear one drawer you've been avoiding</div>
<div style="font-family:'Playfair Display';font-size:34px;letter-spacing:.14em;margin:44px 0 12px">MIND RESET</div>
<div>• write down your top 10 memories of 2026</div><div>• pick your word for 2027</div><div>• write a letter from future you</div><div>• choose one small action for january</div></div>
${foot('#111','#fff',1,'free 2027 journal prompts → issue11.app')}`,
'V3-journal-prompt-1':`<img class="bg" src="${P('q1')}" style="object-position:50% 50%"><div style="position:absolute;inset:0;background:rgba(0,0,0,.18)"></div>
<div style="position:absolute;left:60px;right:60px;top:330px;text-align:center;font-family:Montserrat;font-weight:800;font-size:84px;line-height:1.12;color:#fff;-webkit-text-stroke:3px #111;paint-order:stroke fill;letter-spacing:-.02em">journal prompt #1</div>
<div style="position:absolute;left:60px;right:60px;top:500px;text-align:center;font-family:Montserrat;font-weight:800;font-size:72px;line-height:1.14;color:#fff;-webkit-text-stroke:3px #111;paint-order:stroke fill;letter-spacing:-.02em">what's the pettiest reason you want to glow up? name names.</div>
${foot('#fff','#111',0,'30 more in the free kit → issue11.app')}`,
'V4-habits-before-2027':`<div style="position:absolute;inset:0;background:#111"></div><img src="${P('h2')}" style="position:absolute;left:0;top:0;width:1000px;height:760px;object-fit:cover;object-position:50% 14%"><div style="position:absolute;left:0;right:0;top:520px;height:250px;background:linear-gradient(rgba(17,17,17,0),#111)"></div>
<div style="position:absolute;left:70px;right:70px;top:650px;color:#fff;font-weight:900;font-size:76px;line-height:1.02;letter-spacing:-.04em">11 habits to start before 2027</div>
<div style="position:absolute;left:70px;right:70px;top:840px;color:#fff;font-weight:700;font-size:36px;line-height:1.33;letter-spacing:-.015em">
<div>1. water before coffee</div><div>2. phone down by 11</div><div>3. spf every single day</div><div>4. a walk, even a short one</div><div>5. read 10 pages</div><div>6. journal for 5 minutes</div><div>7. save before you spend</div><div>8. one solo date a month</div><div>9. clean sheets every sunday</div><div>10. keep one promise to yourself a day</div><div>11. one small action toward your 2027</div></div>
${foot('#F6C6D9','#111',0,'the free 2027 glow up kit → issue11.app')}`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
