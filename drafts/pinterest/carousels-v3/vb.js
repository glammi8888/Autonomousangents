// Carousel VB: "how to make a 2027 vision board that actually works" (format of @the.study.aesthetics, 8.5K likes, Nov 23 2026).
// Megan Dec 14: "Let's follow these formats / Especially the 'how to make a 2027 vision board that actually works'".
// Our copy + kit content (vision-board-kit/copy.json, journaling-prompts/copy.json, BANK.md). Inter Tight only + small handwritten accents.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..');
const P=n=>'file://'+R+'/drafts/landing/photos/'+n, K=n=>'file://'+R+'/drafts/lead-magnets/vision-board-kit/img/'+n;
const LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&family=Playfair+Display:wght@400;500&family=Patrick+Hand&display=swap"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#0D0D0D;
background:#FCF7F3}
body.cover{background:radial-gradient(ellipse at 50% 45%,#FDF1F5 0%,#F9E3EC 55%,#F3D6E2 100%)}
.ph{position:absolute;background:#fff;padding:12px 12px 40px;box-shadow:0 8px 24px rgba(60,20,40,.18)}.ph img{display:block;width:100%;height:100%;object-fit:cover}
.tape{position:absolute;width:120px;height:34px;background:rgba(255,255,255,.65);top:-16px;left:50%;transform:translateX(-50%) rotate(-4deg)}
.st{position:absolute;color:#F28DB2;font-size:46px}
.logo{position:absolute;top:50px;left:50%;transform:translateX(-50%);height:46px}
.tag{position:absolute;top:110px;left:50%;transform:translateX(-50%);font-family:'Playfair Display',serif;font-size:26px;border:1.5px solid #c9a3b3;padding:4px 14px;background:rgba(255,255,255,.5)}
.h{position:absolute;left:80px;right:80px;font-family:'Playfair Display',serif;font-weight:400;font-size:104px;line-height:1.0;letter-spacing:-.055em}
.sub{font-family:'Patrick Hand',cursive;font-size:44px;line-height:1.35}
ul{list-style:none;padding:0}li{font-family:'Patrick Hand',cursive;font-size:44px;line-height:1.25;margin:12px 0 12px 40px;padding-left:34px;position:relative}li:before{content:'•';position:absolute;left:0;top:0;font-size:44px}
.num{position:absolute;top:110px;right:90px;font-size:22px;letter-spacing:.14em;font-weight:500}
.foot{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-size:24px}
</style>`;
const ph=(src,x,y,w,h,rot)=>`<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><div class="tape"></div><img src="${src}"></div>`;
const stars=a=>a.map(([x,y,s])=>`<div class="st" style="left:${x}px;top:${y}px;font-size:${(s||30)*1.6}px">✿</div>`).join('');
const inner=(n,title,sub,items,imgs,extra='')=>`<img class="logo" src="${LOGO}"><div class="num">${n} / 06</div>
${imgs}<div class="h" style="top:220px">${title}</div>
<div style="position:absolute;left:80px;right:80px;top:490px"><p class="sub">${sub}</p><ul style="margin-top:22px">${items.map(i=>`<li>${i}</li>`).join('')}</ul>${extra}</div>
${stars([[870,280],[60,1180,22],[900,1250,24]])}<div class="foot">issue11.app</div>`;
const S={
'VB-0':`<img class="logo" src="${LOGO}">${ph(P('C5-fur-notebook.jpg'),40,160,300,240,-7)}${ph(P('M10-pink-blank-book.jpg'),650,150,300,240,6)}
<div class="tag" style="top:560px">save this for january 1st</div>
<div class="h" style="top:640px;text-align:center;font-size:104px">how to make a<br>2027 vision board<br>that actually<br>works <span style="font-family:'Patrick Hand';font-size:90px;color:#0D0D0D">↷</span></div>
${ph(P('S1b-clippings-pile.jpg'),40,1150,310,240,5)}${ph(P('S3e-polaroids-black-covered.jpg'),650,1150,310,240,-6)}
${stars([[480,250],[880,470,24],[110,560,22],[500,1180,26]])}<div class="foot" style="bottom:28px">issue11.app</div>`,
'VB-1':inner('01','figure out your<br>(📝) vision first ★','before any pictures, decide what you want your life to feel like in 2027:',['what do you want so much it scares you to write it down?','what do you want to stop doing?','what will future you have stopped apologizing for?','picture a quiet night in december 2027. where are you?'],ph(P('C5-fur-notebook.jpg'),610,1110,370,320,6)+ph(P('N4-crystal-pen.jpg'),40,1110,340,270,-5)),
'VB-2':inner('02','split your (✦) life<br>into 9 boxes ★','one picture for each part of your life, so one goal doesn\'t eat the whole board:',['body · money · home','love · work · style','travel · rest','your word for 2027 goes in the middle'],ph(P('B1-clippings-wall.jpg'),40,1040,400,320,-4)+ph(P('C2b-room-collage-cards.jpg'),570,1040,400,320,5)),
'VB-3':inner('03','turn (🎯) wishes<br>into real goals ★','"vague" doesn\'t make it onto the board. make it something you can actually do:',['"get fit" → pilates twice a week','"save money" → a savings account just for me','"travel more" → one new city before summer','"read more" → 10 pages before bed'],ph(K('pack-mj02.jpg'),630,1040,340,340,6)+ph(K('pack-e22.jpg'),40,1040,360,300,-5)),
'VB-4':inner('04','collect your (📸)<br>pictures ★','pictures of the life you want, not just pretty ones:',['magazine pages + clippings','polaroids of your real life','your pinterest saves, printed 4 to a page','screenshots of places you want to go','skip anything that doesn\'t feel like you'],ph(P('S3e-polaroids-black-covered.jpg'),40,1040,370,290,-6)+ph(P('C1b-pages-flowers-pen.jpg'),590,1040,380,300,4)),
'VB-5':inner('05','add (✍️) words that<br>keep you going ★','cut out words that sound like the woman you\'re building:',['"I wake up to money"','"dream life is on its way"','"I have big plans."','"i only get richer and prettier"'],ph(P('M10-pink-blank-book.jpg'),40,1040,360,290,-4)+ph(K('pack-mj01.jpg'),630,1040,340,330,6)),
'VB-6':inner('06','give each (✅) photo<br>a next step ★','this is the part most boards skip. they go up in january and get ignored by march.',['one small action next to each picture','do it this week, not "someday"','tick it when it happens. no deadlines'],ph(K('pack-e4.jpg'),590,1040,380,340,5)+ph(P('N3-rings-gold-phone.jpg'),40,1040,360,290,-5)).replace('<div class="foot">issue11.app</div>','<div class="foot">bring your vision board to life with <b>issue11.app</b></div>'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body class="${id==='VB-0'?'cover':''}">${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
