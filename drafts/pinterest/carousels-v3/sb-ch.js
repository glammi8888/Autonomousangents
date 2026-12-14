// SB = scrapbook (pink inspo format, Megan: "we can do a scrapbooking vibe one too including the inspo format (pink)") · CH = chrome (Megan: "we can do a chrome one").
// Stickers: Megan's Drive "ISSUE11 Rewards" packs (local copies only, not committed). Copy: rebrand kit prompts.json (psychology lines word for word), lexicon, BANK.md.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const ST=n=>'file:///tmp/claude-0/-home-user/6b57fdf0-2086-518b-b6d3-8931c0653270/scratchpad/stickers/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&family=Playfair+Display:wght@400&family=Patrick+Hand&display=swap"><style>
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#0D0D0D}
.logo{position:absolute;top:50px;left:50%;transform:translateX(-50%);height:46px;z-index:3}.url{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-size:26px;font-weight:600;z-index:3}
.sk{position:absolute;filter:drop-shadow(0 10px 18px rgba(60,20,40,.22));z-index:2}
.fl{position:absolute;color:#F28DB2;z-index:1}
.sbh{position:absolute;left:80px;right:80px;font-family:'Inter Tight',sans-serif;font-weight:400;font-size:100px;line-height:1.02;letter-spacing:-.045em;z-index:3}
.hand{font-family:'Inter Tight','Noto Color Emoji',sans-serif;font-size:42px;line-height:1.32;letter-spacing:-.015em}
ul{list-style:none;padding:0}.hand li{margin:10px 0 10px 40px;padding-left:34px;position:relative}.hand li:before{content:'•';position:absolute;left:0}
.chh{position:absolute;left:80px;right:80px;font-weight:800;font-size:110px;line-height:.98;letter-spacing:-.05em;z-index:3}
.chb{font-size:46px;line-height:1.32;letter-spacing:-.015em;font-weight:500}
</style>`;
const sk=(n,x,y,w,r=0)=>`<img class="sk" src="${ST(n)}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)">`;
const fl=a=>a.map(([x,y,s])=>`<div class="fl" style="left:${x}px;top:${y}px;font-size:${s}px">✿</div>`).join('');
const CREAM='<div style="position:absolute;inset:0;background:#FCF7F3"></div>', PINKBG='<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#FDF1F5 0%,#F9E3EC 55%,#F3D6E2 100%)"></div>';
const sbInner=(n,title,intro,items,stk)=>`${CREAM}<img class="logo" src="${LOGO}"><div style="position:absolute;top:120px;right:80px;font-family:'Inter Tight';font-weight:700;font-size:26px;letter-spacing:.1em;z-index:3">${n}</div>${stk}
<div class="sbh" style="top:300px">${title}</div><div style="position:absolute;left:80px;right:80px;top:540px;z-index:3"><p class="hand">${intro}</p><ul class="hand" style="margin-top:14px">${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>${fl([[70,250,52],[880,560,44],[90,1250,40]])}<div class="url">issue11.app</div>`;
const CHBG='<div style="position:absolute;inset:0;background:linear-gradient(160deg,#FAFAFA 0%,#D9DADF 38%,#F5F5F7 58%,#C4C6CC 100%)"></div>';
const chInner=(n,title,lines,stk)=>`${CHBG}<img class="logo" src="${LOGO}"><div style="position:absolute;top:120px;right:80px;font-size:26px;font-weight:700;letter-spacing:.1em;z-index:3">${n}</div>${stk}
<div class="chh" style="top:300px">${title}</div><div class="chb" style="position:absolute;left:80px;right:110px;top:640px;z-index:3">${lines.map(l=>`<p style="margin:0 0 30px">${l}</p>`).join('')}</div><div class="url">issue11.app</div>`;
const kitLines=['💬 a chatgpt prompt for every part of your life','🧠 the psychology behind each one','📅 a 30-day future self challenge'];
const S={
'SB-0':`${PINKBG}<img class="logo" src="${LOGO}">${sk('tiara',60,150,300,-10)}${sk('envelope',650,170,290,8)}
<div class="sbh" style="top:560px;text-align:center;font-size:112px;font-family:'Playfair Display',serif;letter-spacing:-.055em;line-height:1">tiny goals<br>for 2027 ★</div>
<p class="hand" style="position:absolute;left:0;right:0;top:820px;text-align:center;font-size:46px;z-index:3;font-family:'Patrick Hand',cursive">(none of them are "lose weight")</p>
<p class="hand" style="position:absolute;left:0;right:0;top:900px;text-align:center;font-size:36px;color:#8a6a76;z-index:3;font-family:'Patrick Hand',cursive">pick 5. save this for january 1st</p>
${sk('scissors',90,1060,170,-25)}${sk('disco',680,1050,250,0)}${fl([[460,250,50],[150,520,40],[840,500,46],[470,1160,44]])}<div class="url">issue11.app</div>`,
'SB-1':sbInner('01','your (🧠) mind','tiny, so you actually do them:',['10 pages before bed','one slow morning a week','write down 3 wins every sunday','say no without a 3-paragraph apology','one phone-free evening a week'],sk('fortune',700,1070,230,6)+sk('laptop',60,1110,330,-6)),
'SB-2':sbInner('02','your (💸) money','small, so they stick:',['a money date every sunday','know my numbers','a savings account just for me','pay myself first','a 2-day pause before i buy'],sk('agenda',90,1060,240,-8)+sk('stamp',690,1070,220,8)),
'SB-3':sbInner('03','your (🎀) life','the fun ones count too:',['a workout i actually like','one signature scent','dress for the life i want','take myself on a date','one new city before summer'],sk('gown',70,1040,260,-4)+sk('mirror',720,1050,190,5)+sk('ring',430,1170,170,0)),
'SB-4':`${PINKBG}<img class="logo" src="${LOGO}">${sk('cloud-chair',640,150,300,8)}<div class="sbh" style="top:300px">want the<br>prompts? ★</div>
<div style="position:absolute;left:80px;right:80px;top:600px;z-index:3"><p class="hand">the free 2027 personal rebrand kit:</p><ul class="hand" style="margin-top:14px">${kitLines.map(i=>`<li style="margin-left:0;padding-left:0">${i}</li>`).join('')}</ul>
<p style="margin-top:50px;font-size:44px;font-weight:700;letter-spacing:-.02em">issue11.app/rebrand-kit</p></div>${sk('glue',90,1100,280,-12)}${sk('tape',650,1130,280,6)}${fl([[80,250,50],[880,620,40],[500,1250,44]])}<div class="url">issue11.app</div>`,
'CH-0':`${CHBG}<img class="logo" src="${LOGO}">${sk('eleven',600,150,330,10)}${sk('jet',40,170,320,-8)}
<div class="chh" style="top:560px;font-size:124px">how to<br>glow up<br>your money<br>in 2027 💸</div>${sk('dollar',700,1060,220,12)}${sk('coffee',90,1120,200,-8)}<div class="url">issue11.app</div>`,
'CH-1':chInner('01','pick a<br>real number',['what does "rich af" mean for you? write the number.','a specific number makes a goal concrete, and concrete goals get more effort.'],sk('trophy',660,1060,280,6)),
'CH-2':chInner('02','have a<br>money date',['once a week. a coffee, your bank app, no panicking.','small, regular check-ins make money feel calmer than avoiding it.'],sk('coffee',90,1070,220,-6)+sk('watch',700,1070,200,10)),
'CH-3':chInner('03','ask for<br>more',['raise your rates. no 3-paragraph apology.','rehearsing a hard conversation makes the real one easier to start.'],sk('heel',60,1110,330,-6)+sk('butterfly',690,1060,250,8)),
'CH-4':`${CHBG}<img class="logo" src="${LOGO}">${sk('dollar',720,170,200,10)}<div class="chh" style="top:300px">want the<br>prompts? 💸</div>
<div class="chb" style="position:absolute;left:80px;right:80px;top:620px;z-index:3"><p>the free 2027 personal rebrand kit:</p><p style="margin-top:24px">${kitLines.join('<br>')}</p><p style="margin-top:50px;font-weight:800;letter-spacing:-.02em">issue11.app/rebrand-kit</p></div>${sk('eleven',640,1110,280,-6)}<div class="url">issue11.app</div>`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
