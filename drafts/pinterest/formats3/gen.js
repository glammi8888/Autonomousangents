> REJECTED by Megan Dec 21 ("I dont like the pins you created"). Not scheduled.
// Batch of 6 pins in 3 formats (Megan Dec 20): iPhone Notes lists, big-type graphics, magazine cover and spread.
// No lifestyle-photo quote overlays, no tiny footer stamp. Each pin has its own palette, layout and readable kit line.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;0,900;1,600;1,800&family=Inter+Tight:wght@500;700;800;900&family=Anton&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}.abs{position:absolute}</style>`;
const notesBar=(c)=>`<div class="abs" style="left:50px;right:50px;top:50px;display:flex;justify-content:space-between;align-items:center"><div style="font-size:44px;font-weight:700;color:${c}">‹ Notes</div><img src="${LOGO}" style="height:70px"></div>`;
const S={
'N1-2027-reset':`<body style="background:#FBF3DF">${notesBar('#D79A00')}
<div class="abs" style="left:60px;right:60px;top:210px;font-size:104px;font-weight:900;line-height:1;letter-spacing:-.03em">my 2027 reset 🎀</div>
<div class="abs" style="left:60px;right:60px;top:390px;font-size:62px;font-weight:600;line-height:1.36">
1. pilates 3x a week<br>2. journal before i touch my phone<br>3. find my signature scent<br>4. one small action, every day<br>5. pick my 3 goals for the year<br>6. book the dentist (yes, really)<br>7. unfollow 20 draining accounts</div>
<div class="abs" style="left:40px;right:40px;bottom:70px;background:#FFD84D;padding:34px 36px;font-size:54px;font-weight:800;line-height:1.12;text-align:center;border-radius:14px">get the free 2027 rebrand kit at issue11.app/rebrand-kit</div></body>`,
'N2-vision-checklist':`<body style="background:#FFFFFF">${notesBar('#E5398A')}
<div class="abs" style="left:60px;right:60px;top:210px;font-size:98px;font-weight:900;line-height:1.02;letter-spacing:-.03em;color:#E5398A">vision board night checklist</div>
<div class="abs" style="left:60px;right:60px;top:440px;font-size:58px;font-weight:600;line-height:1.42">
<div>◯ print the 2 boards</div><div>◯ cut out 9 pictures i love</div><div>◯ write one next step under each</div><div>◯ glue it down, no perfection</div><div>◯ hang it where i get ready</div><div>◯ look at it every sunday</div><div>◯ pick this week's action</div></div>
<div class="abs" style="left:60px;right:60px;bottom:70px;border:6px solid #E5398A;color:#E5398A;padding:30px 32px;font-size:50px;font-weight:800;line-height:1.12;text-align:center;border-radius:80px">free 2027 vision board kit at issue11.app/vision-board-kit</div></body>`,
'B1-main-character':`<body style="background:#FF2E93;color:#fff"><img src="${LOGO}" class="abs" style="left:60px;top:60px;height:80px;filter:invert(1)">
<div class="abs" style="left:50px;right:50px;top:210px;font-family:Anton;font-size:222px;line-height:.96;text-transform:uppercase;letter-spacing:-.01em">main<br>character<br>era<br>loading</div>
<div class="abs" style="left:50px;right:50px;bottom:70px;background:#fff;color:#FF2E93;padding:30px 36px;font-size:50px;font-weight:800;line-height:1.1;border-radius:24px">free 2027 journal prompts at issue11.app/journal-prompts</div></body>`,
'B2-spoiled':`<body style="background:#4A0E2A;color:#FFE27A"><div class="abs" style="left:0;right:0;top:0;background:#FFE27A;color:#4A0E2A;padding:36px 50px;font-size:46px;font-weight:800;display:flex;justify-content:space-between;align-items:center"><span>free 2027 glow up kit: issue11.app/rebrand-kit</span></div>
<div class="abs" style="left:50px;right:50px;top:200px;font-family:'Playfair Display',serif;font-style:italic;font-weight:800;font-size:250px;line-height:.9;letter-spacing:-.04em">spoiled<br>by the<br>universe</div>
<div class="abs" style="left:50px;bottom:200px;font-size:60px;font-weight:700;color:#fff;line-height:1.1">say it, then take<br>one small action.</div><img src="${LOGO}" class="abs" style="left:50px;bottom:70px;height:90px;filter:invert(1)"></body>`,
'M1-cover':`<body style="background:#111"><img src="${P('h2')}" class="abs" style="inset:0;width:1000px;height:1500px;object-fit:cover;object-position:60% 0%">
<div class="abs" style="left:0;right:0;top:0;background:#fff;padding:26px 0 18px;text-align:center"><img src="${LOGO}" style="height:150px"></div>
<div class="abs" style="left:50px;top:330px;width:420px;color:#fff;font-family:'Playfair Display',serif;text-shadow:0 2px 14px rgba(0,0,0,.6)"><div style="font-size:100px;font-weight:900;line-height:.95">the glow up issue</div><div style="margin-top:36px;font-family:'Inter Tight';font-size:44px;font-weight:700;line-height:1.15">your 2027 reset, one small action at a time</div></div>
<div class="abs" style="left:50px;top:900px;width:380px;background:#FFE27A;padding:24px 26px;font-size:42px;font-weight:800;line-height:1.12">30 prompts<br>+ a 30-day challenge<br>inside, free</div>
<div class="abs" style="left:0;right:0;bottom:0;background:#fff;padding:34px 40px;font-size:52px;font-weight:800;text-align:center">get the free 2027 glow up kit at issue11.app/rebrand-kit</div></body>`,
'M2-spread':`<body style="background:#E9E3D8"><div class="abs" style="left:40px;right:40px;top:230px;height:760px;background:#fff;display:flex"><div style="width:50%;position:relative;overflow:hidden"><img src="${P('p9')}" style="width:100%;height:100%;object-fit:cover"></div>
<div style="width:50%;padding:50px 44px;position:relative"><div style="font-size:26px;letter-spacing:.2em;font-weight:800;color:#E5398A">ISSUE11 · 2027</div><div style="font-family:'Playfair Display',serif;font-weight:900;font-size:78px;line-height:.98;margin-top:24px">your year, your issue</div><div style="margin-top:30px;font-size:31px;line-height:1.3;font-weight:500">pick 3 goals. turn each into one small action a week. add a reward you actually want. then watch your own magazine fill up.</div><div class="abs" style="left:44px;bottom:36px;font-size:24px;font-weight:700">p. 27</div></div></div>
<div class="abs" style="left:40px;top:80px;"><img src="${LOGO}" style="height:100px"></div>
<div class="abs" style="left:40px;right:40px;top:1030px;font-family:'Playfair Display',serif;font-weight:800;font-size:72px;line-height:1.02">the magazine you make about you</div>
<div class="abs" style="left:40px;right:40px;bottom:60px;background:#111;color:#fff;padding:30px 36px;font-size:50px;font-weight:800;text-align:center;border-radius:20px">free 2027 vision board kit at issue11.app/vision-board-kit</div></body>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
