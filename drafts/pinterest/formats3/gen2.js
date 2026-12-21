// Attempt 2 (Megan Dec 21: "The look"): same 3 formats, redone in the soft sticker aesthetic she sent (pastel, Playfair + Gaegu, her stickers). No photos.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const st=(n,css,w)=>`<img src="${SK}${n}.png" style="position:absolute;${css};width:${w}px;z-index:3">`;
const star=(css,fs)=>`<span style="position:absolute;color:#d4af37;${css};font-size:${fs}px;z-index:3">✦</span>`;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;0,900;1,600;1,800;1,900&family=Gaegu:wght@400;700&family=Inter+Tight:wght@700;800&family=Noto+Color+Emoji&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;color:#111;font-family:'Gaegu','Noto Color Emoji',cursive}.abs{position:absolute}
.pill{position:absolute;left:50%;transform:translateX(-50%);background:#111;color:#fff;font-family:'Inter Tight';font-weight:800;font-size:46px;padding:26px 44px;border-radius:60px;width:900px;z-index:5;text-align:center;line-height:1.1}
.lb{position:absolute;left:50%;top:48px;transform:translateX(-50%);border:2px dotted #111;padding:12px 30px;background:rgba(255,255,255,.6);z-index:5}.lb img{height:84px;display:block}</style>`;
const S={
'S1-notes-pink':`<body style="background:linear-gradient(180deg,#fff3f8,#fbd9e8 60%,#f6c6d9)"><div class="lb"><img src="${LOGO}"></div>
<div class="abs" style="left:110px;right:110px;top:200px;bottom:420px;background:#fff;border-radius:60px;padding:56px 60px;z-index:2"><div style="font-family:'Playfair Display';font-weight:900;font-size:92px;line-height:1">my 2027 reset 🎀</div>
<div style="margin-top:34px;font-size:52px;font-weight:700;line-height:1.26">1. pilates 3x a week<br>2. journal before i touch my phone<br>3. find my signature scent<br>4. one small action every day<br>5. pick my 3 goals<br>6. book the dentist<br>7. unfollow 20 accounts</div></div>
${st('Beauty/Perfume','left:90px;top:1085px',120)}${st('Career and money/Camera','left:400px;top:1120px',190)}${st('Style/Pink-Lucky-Star-Charm','right:90px;top:1090px',130)}
<div class="pill" style="bottom:90px;font-size:44px">get the free 2027 rebrand kit at issue11.app/rebrand-kit</div></body>`,
'S2-bigtype-cream':`<body style="background:#FFF4C9"><div class="lb"><img src="${LOGO}"></div>
<div class="abs" style="left:50px;right:50px;top:250px;text-align:center;font-family:'Playfair Display';font-style:italic;font-weight:900;font-size:215px;line-height:.92;letter-spacing:-.04em;color:#E5398A">spoiled by the universe</div>
<div class="abs" style="left:100px;right:100px;top:930px;text-align:center;font-size:66px;font-weight:700;line-height:1.1">say it out loud, then take one small action.</div>
${st('Treats/Strawberry-matcha','left:110px;top:1090px',115)}${st('Style/Pink-Lucky-Star-Charm','left:430px;top:1100px',135)}${st('Little joys/Reading-time','right:100px;top:1110px',180)}
<div class="pill" style="bottom:90px;background:#E5398A">free 2027 journal prompts at issue11.app/journal-prompts</div></body>`,
'S3-cover-lilac':`<body style="background:linear-gradient(180deg,#f0e4fb,#e3cff6)"><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border:3px solid #111;z-index:1"></div>
<div class="abs" style="left:0;right:0;top:80px;text-align:center"><img src="${LOGO}" style="height:230px"></div>
<div class="abs" style="left:0;right:0;top:350px;text-align:center;font-family:'Gaegu';font-size:52px;font-weight:700;letter-spacing:.1em">THE 2027 ISSUE</div>
${st('Career and money/Laptop','left:80px;top:470px',360)}${st('Style/Pink-Lucky-Star-Charm','left:430px;top:450px',230)}${st('Beauty/Perfume','right:70px;top:480px',250)}${st('Career and money/Camera','left:300px;top:740px',260)}${st('Little joys/Reading-time','left:60px;top:760px',230)}${st('Wellness/Tumbler','right:120px;top:700px',150)}
<div class="abs" style="left:90px;right:90px;top:1030px;font-family:'Playfair Display';font-weight:900;font-size:72px;line-height:1;text-align:center">the glow up issue: your 2027 reset</div>
<div class="abs" style="left:0;right:0;top:1185px;text-align:center;font-size:44px;font-weight:700">30 prompts + a 30-day challenge, free</div>
<div class="pill" style="bottom:90px;font-size:42px">get the free glow up kit at issue11.app/rebrand-kit</div></body>`,
'S4-spread-peach':`<body style="background:#FBE3D6"><div class="lb"><img src="${LOGO}"></div>
<div class="abs" style="left:40px;right:40px;top:230px;height:800px;background:#fff;display:flex;z-index:2"><div style="width:50%;position:relative;background:#fde9f1;border-right:3px solid #f3d3df"></div>
<div style="width:50%;padding:54px 46px;position:relative"><div style="font-family:'Inter Tight';font-size:26px;letter-spacing:.2em;font-weight:800;color:#E5398A">ISSUE11 · 2027</div><div style="font-family:'Playfair Display';font-weight:900;font-size:80px;line-height:.98;margin-top:24px">your year, your issue</div><div style="margin-top:28px;font-size:44px;line-height:1.15;font-weight:700">pick 3 goals. one small action a week. a reward you actually want.</div><div class="abs" style="left:46px;bottom:34px;font-family:'Inter Tight';font-size:24px;font-weight:700">p. 27</div></div></div>
${st('Home/Dream-house','left:70px;top:290px',230)}${st('Love and life/Love-letter','left:210px;top:520px',220)}${st('Style/Heels','left:70px;top:740px',170)}${st('Beauty/Spa-robe','left:290px;top:790px',150)}
<div class="abs" style="left:60px;right:60px;top:1090px;font-family:'Playfair Display';font-style:italic;font-weight:800;font-size:76px;line-height:1.02;text-align:center">the magazine you make about you</div>
<div class="pill" style="bottom:90px;font-size:42px">free 2027 vision board kit at issue11.app/vision-board-kit</div></body>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
