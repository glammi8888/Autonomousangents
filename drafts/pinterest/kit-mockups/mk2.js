// More click-format variety (Megan, Dec 4: "Can you show me more pins variety pls"). Same rules: real kit pages, short overlay, "get the free kit".
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, J=n=>f('drafts/lead-magnets/journaling-prompts/page-0'+n+'.png'), V=n=>f('drafts/lead-magnets/vision-board-kit/page-0'+n+'.png'), G=n=>'file://'+D+'/gu-0'+n+'.png';
const head=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight';color:#0D0D0D}
.h{font-weight:900;letter-spacing:-.045em;line-height:.95}.pg{position:absolute;box-shadow:0 30px 60px rgba(0,0,0,.22),0 4px 10px rgba(0,0,0,.12)}
.cta{position:absolute;background:#0D0D0D;color:#fff;border-radius:60px;padding:26px 40px;font-weight:800;font-size:40px;white-space:nowrap}</style>`;
const logo=(inv)=>`<img src="${LOGO}" style="position:absolute;left:70px;top:60px;height:56px;${inv?'filter:invert(1)':''}">`;
const P={
'MV01-journal-fan':`<body style="background:#F5F5F3">${logo()}<div class="h" style="position:absolute;left:70px;right:70px;top:150px;font-size:100px">30 honest 2027 journal prompts</div>
<img class="pg" src="${J(4)}" style="width:440px;left:470px;top:560px;transform:rotate(9deg)"><img class="pg" src="${J(3)}" style="width:440px;left:300px;top:540px;transform:rotate(2deg)"><img class="pg" src="${J(1)}" style="width:440px;left:90px;top:560px;transform:rotate(-6deg)">
<div style="position:absolute;left:72px;bottom:190px;font-weight:600;font-size:32px">looking back · self discovery · the uncomfortable ones</div><div class="cta" style="left:70px;bottom:70px">get the free kit →</div></body>`,
'MV02-journal-grid':`<body style="background:#fff">${logo()}<div class="h" style="position:absolute;left:70px;right:70px;top:150px;font-size:96px">2027 journal prompts <span style="font-weight:700">(free)</span></div>
<div style="position:absolute;left:150px;right:150px;top:390px;display:grid;grid-template-columns:1fr 1fr;gap:18px">
<img src="${J(1)}" style="width:100%;border:1px solid #ddd"><img src="${J(2)}" style="width:100%;border:1px solid #ddd"><img src="${J(3)}" style="width:100%;border:1px solid #ddd">
<div style="position:relative;overflow:hidden;border:1px solid #ddd"><img src="${J(4)}" style="width:100%;filter:blur(7px);opacity:.6"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:54px;letter-spacing:-.03em">+ 26 more<br>in the kit</div></div></div>
<div class="cta" style="left:70px;bottom:60px">get the free kit →</div></body>`,
'MV03-glowup-dark':`<body style="background:#0D0D0D;color:#fff">${logo(1)}<div class="h" style="position:absolute;left:70px;right:70px;top:150px;font-size:92px">for the girl who’s done waiting for january</div>
<img class="pg" src="${G(1)}" style="width:430px;left:285px;top:560px;transform:rotate(-3deg);box-shadow:0 30px 80px rgba(247,198,217,.25)">
<div style="position:absolute;left:72px;bottom:190px;font-weight:600;font-size:34px;color:#F7C6D9">free 2027 life glow up kit</div><div class="cta" style="left:70px;bottom:70px;background:#F7C6D9;color:#0D0D0D">get the free kit →</div></body>`,
'MV04-vision-checklist':`<body style="background:#F7C6D9">${logo()}<div class="h" style="position:absolute;left:70px;right:70px;top:150px;font-size:88px">everything you need for a 2027 vision board</div>
<img class="pg" src="${V(1)}" style="width:400px;left:70px;top:560px;transform:rotate(-4deg)">
<div style="position:absolute;left:520px;right:50px;top:600px;display:grid;gap:34px;font-weight:800;font-size:40px;line-height:1.15">
<div>✓ 2 boards to print</div><div>✓ a picture pack to cut out</div><div>✓ words to cut out</div><div>✓ a next step for every picture</div></div>
<div class="cta" style="left:70px;bottom:70px">get the free kit →</div></body>`,
'MV05-glowup-question':`<body style="background:#fff">${logo()}<div style="position:absolute;left:70px;top:160px;font-weight:600;font-size:34px;color:#C2207E">journal this tonight:</div><div class="h" style="position:absolute;left:70px;right:70px;top:220px;font-size:104px">what would 2027 you stop doing tomorrow?</div>
<div style="position:absolute;left:72px;top:720px;font-weight:600;font-size:34px">answer it in the free life glow up kit ↓</div>
<img class="pg" src="${G(1)}" style="width:450px;left:70px;top:800px;transform:rotate(-2deg)"><div class="cta" style="right:60px;bottom:70px">get the free kit →</div></body>`,
'MV06-vision-free-badge':`<body style="background:#F5F5F3">${logo()}<div class="h" style="position:absolute;left:70px;right:70px;top:150px;font-size:100px">2027 vision board printable</div>
<img class="pg" src="${V(1)}" style="width:560px;left:130px;top:440px;transform:rotate(3deg)">
<div style="position:absolute;right:60px;top:1000px;width:230px;height:230px;border-radius:50%;background:#0D0D0D;color:#F7C6D9;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:52px;line-height:.95;transform:rotate(-12deg)"><span>free</span><span style="font-size:30px;font-weight:700;margin-top:6px">print at home</span></div>
<div class="cta" style="left:70px;bottom:70px">get the free kit →</div></body>`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(P)){const fl=path.join(D,id+'.html');fs.writeFileSync(fl,'<html><head>'+head+'</head>'+body+'</html>');await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')});console.log(id)}
await b.close()})();
