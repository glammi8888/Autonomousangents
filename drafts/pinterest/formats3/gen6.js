// FINAL cover template (Megan Dec 21): liked composition + font C (Bebas Neue caps, Courier Prime) + button A (slim black pill, URL under it).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const st=(n,css,w)=>`<img src="${SK}${n}.png" style="position:absolute;${css};width:${w}px;z-index:3">`;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Courier+Prime:wght@700&family=Inter+Tight:wght@800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;color:#111}.abs{position:absolute}</style>`;
const cover=(bg,title,sub,stk,btn,url)=>`<body style="background:${bg}"><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border:3px solid #111;z-index:1"></div>
<div class="abs" style="left:0;right:0;top:80px;text-align:center"><img src="${LOGO}" style="height:230px"></div>
<div class="abs" style="left:0;right:0;top:350px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:50px;letter-spacing:.12em">THE 2027 ISSUE</div>${stk}
<div class="abs" style="left:40px;right:40px;top:1060px;text-align:center;font-family:'Bebas Neue';font-size:118px;line-height:1;white-space:nowrap">${title}</div>
<div class="abs" style="left:0;right:0;top:1195px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:34px">${sub}</div>
<div class="abs" style="left:110px;right:110px;bottom:100px;background:#111;color:#fff;font-family:'Inter Tight';font-weight:800;font-size:46px;padding:30px 0;border-radius:60px;text-align:center;z-index:5">${btn}</div>
<div class="abs" style="left:0;right:0;bottom:56px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:32px;z-index:5">${url}</div></body>`;
const S={
'K1-vision-board':cover('linear-gradient(180deg,#fff8d6,#fdeb9e)','THE VISION BOARD ISSUE','2 boards to print + a picture pack',
 st('Home/Dream-house','left:80px;top:470px',330)+st('Love and life/Love-letter','left:440px;top:470px',240)+st('Style/Heels','right:90px;top:470px',200)+st('Style/Designer-bag','left:60px;top:790px',250)+st('Home/Vanity-mirror','left:380px;top:760px',180)+st('Style/Sunglasses','right:90px;top:800px',260),'get the free vision board kit →','issue11.app/vision-board-kit'),
'K2-journal':cover('linear-gradient(180deg,#fff0f6,#f9cfe0)','THE JOURNAL ISSUE','30 prompts + a letter from future you',
 st('Little joys/Reading-time','left:70px;top:480px',320)+st('Love and life/Love-letter','left:440px;top:470px',250)+st('Little joys/Sleep-mask','right:70px;top:500px',280)+st('Career and money/Camera','left:90px;top:790px',280)+st('Treats/Strawberry-matcha','left:420px;top:740px',160)+st('Beauty/Skincare','right:80px;top:770px',270),'get the free journal prompts →','issue11.app/journal-prompts'),
'K3-glow-up':cover('linear-gradient(180deg,#ffe3ee,#ffb6d2)','THE GLOW UP ISSUE','30 prompts + a 30-day challenge',
 st('Career and money/Laptop','left:80px;top:470px',360)+st('Style/Pink-Lucky-Star-Charm','left:430px;top:450px',230)+st('Beauty/Perfume','right:70px;top:480px',250)+st('Career and money/Camera','left:300px;top:740px',260)+st('Little joys/Reading-time','left:60px;top:760px',230)+st('Wellness/Tumbler','right:120px;top:700px',150),'get the free glow up kit →','issue11.app/rebrand-kit'),
'K4-manifest':cover('linear-gradient(180deg,#eefaf3,#cfeedd)','THE MANIFEST ISSUE','a plan, a weekly action and a reward',
 st('Home/Walk-in-closet','left:70px;top:480px',330)+st('Style/Pink-Lucky-Star-Charm','left:440px;top:450px',210)+st('Beauty/Perfume','right:90px;top:470px',230)+st('Style/Sneakers','left:70px;top:800px',260)+st('Career and money/New-phone','left:420px;top:740px',150)+st('Wellness/Tumbler','right:110px;top:740px',150),'get the free glow up kit →','issue11.app/rebrand-kit')
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
