// Megan Dec 21: "i do like the composition of slide 3" (S3 lilac magazine cover). Same composition, new issues and palettes.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const st=(n,css,w)=>`<img src="${SK}${n}.png" style="position:absolute;${css};width:${w}px;z-index:3">`;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,900;1,800&family=Gaegu:wght@400;700&family=Inter+Tight:wght@800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;color:#111;font-family:'Gaegu',cursive}.abs{position:absolute}
.pill{position:absolute;left:50%;transform:translateX(-50%);background:#111;color:#fff;font-family:'Inter Tight';font-weight:800;font-size:42px;padding:26px 44px;border-radius:60px;width:900px;z-index:5;text-align:center;line-height:1.1}</style>`;
const cover=(bg,tag,title,sub,stk,pill)=>`<body style="background:${bg}"><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border:3px solid #111;z-index:1"></div>
<div class="abs" style="left:0;right:0;top:80px;text-align:center"><img src="${LOGO}" style="height:230px"></div>
<div class="abs" style="left:0;right:0;top:350px;text-align:center;font-size:52px;font-weight:700;letter-spacing:.1em">${tag}</div>${stk}
<div class="abs" style="left:90px;right:90px;top:1030px;font-family:'Playfair Display';font-weight:900;font-size:72px;line-height:1;text-align:center">${title}</div>
<div class="abs" style="left:0;right:0;top:1185px;text-align:center;font-size:44px;font-weight:700">${sub}</div><div class="pill" style="bottom:90px">${pill}</div></body>`;
const S={
'C1-vision-butter':cover('linear-gradient(180deg,#fff8d6,#fdeb9e)','THE 2027 ISSUE','the vision board issue: 2027 on paper','2 boards to print + a picture pack, free',
 st('Home/Dream-house','left:80px;top:470px',330)+st('Love and life/Love-letter','left:440px;top:470px',240)+st('Style/Heels','right:90px;top:470px',200)+st('Style/Designer-bag','left:60px;top:790px',250)+st('Home/Vanity-mirror','left:380px;top:760px',180)+st('Style/Sunglasses','right:90px;top:800px',260),'free 2027 vision board kit at issue11.app/vision-board-kit'),
'C2-journal-pink':cover('linear-gradient(180deg,#fff0f6,#f9cfe0)','THE 2027 ISSUE','the journal issue: 30 prompts for your year','plus a letter from future you, free',
 st('Little joys/Reading-time','left:70px;top:480px',320)+st('Love and life/Love-letter','left:440px;top:470px',250)+st('Little joys/Sleep-mask','right:70px;top:500px',280)+st('Career and money/Camera','left:90px;top:790px',280)+st('Treats/Strawberry-matcha','left:420px;top:740px',160)+st('Beauty/Skincare','right:80px;top:770px',270),'free 2027 journal prompts at issue11.app/journal-prompts'),
'C3-manifest-mint':cover('linear-gradient(180deg,#eefaf3,#cfeedd)','THE 2027 ISSUE','the manifestation issue: small actions','a plan, a weekly action and a reward',
 st('Home/Walk-in-closet','left:70px;top:480px',330)+st('Style/Pink-Lucky-Star-Charm','left:440px;top:450px',210)+st('Beauty/Perfume','right:90px;top:470px',230)+st('Style/Sneakers','left:70px;top:800px',260)+st('Career and money/New-phone','left:420px;top:740px',150)+st('Wellness/Tumbler','right:110px;top:740px',150),'free 2027 glow up kit at issue11.app/rebrand-kit')
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
