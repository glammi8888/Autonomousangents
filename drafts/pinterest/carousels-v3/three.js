// VB in ISSUE11's tested pin formats (Megan Dec 14: "could you make it look more ISSUE11 like" / "or even use our already tested formats and adapt them in carousels").
// cover = pink card + emoji (Spoiled by the Universe, 10.2K) · inner = white minimal lowercase (lucky girl syndrome, 10.2K) · last = dark phone notes (Project: Personal Rebrand, 33.9K).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}
.pg{position:absolute;top:70px;right:70px;font-weight:600;font-size:26px;color:#888}</style>`;
const white=(n,title,items)=>`<div style="position:absolute;inset:0;background:#fff"></div><img class="tl" src="${LOGO}"><div class="pg">${n}/7</div>
<div style="position:absolute;left:90px;right:90px;top:230px;font-weight:400;font-size:92px;line-height:1.02;letter-spacing:-.045em">${title}</div>
<div style="position:absolute;left:90px;right:90px;top:620px;font-size:46px;line-height:1.3;letter-spacing:-.015em">${items.map(i=>`<div style="margin:0 0 30px">${i}</div>`).join('')}</div><div class="url">issue11.app</div>`;
const notes=(title,date,secs,foot)=>`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:40px 64px">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin:34px 0 0;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 style="margin:22px 0 0;font-size:72px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
${secs.map(([h,items])=>`<p style="margin:34px 0 6px;font-weight:700;font-size:40px">${h}</p><div style="padding-left:30px;font-size:38px;line-height:1.3">${items.map(i=>`<div style="display:flex;gap:26px;margin:8px 0"><span>☐</span><span>${i}</span></div>`).join('')}</div>`).join('')}
</div><div style="position:absolute;left:0;right:0;bottom:0;padding:30px 64px 34px;background:#fff;display:flex;justify-content:space-between;align-items:center;color:#0D0D0D"><span style="font-size:30px;font-weight:500">${foot}</span><img src="${LOGO}" style="height:40px"></div>`;

const pinkCover=(t,sub)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:50%;transform:translateY(-55%);font-weight:400;font-size:128px;line-height:1.03;letter-spacing:-.035em">${t}</div><div style="position:absolute;left:80px;bottom:150px;font-size:34px;font-weight:500">${sub}</div><div class="url">issue11.app</div>`;
const kit=(t,lead,lines,url)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:260px;font-weight:400;font-size:108px;line-height:1.03;letter-spacing:-.035em">${t}</div>
<div style="position:absolute;left:80px;right:80px;top:720px;font-size:46px;line-height:1.35;letter-spacing:-.015em"><div>${lead}</div><div style="margin-top:24px">${lines.join('<br>')}</div></div>
<div style="position:absolute;left:80px;right:80px;bottom:150px;font-size:44px;font-weight:700;letter-spacing:-.02em">${url}</div><div class="url">issue11.app</div>`;
const W=(n,t,items)=>white(n,t,items).replace(`${n}/7`,`${n}/3`);
const S={
// DL · how to create your dream life → journal prompts kit. Beliefs 1+2 (+loop DESIRE→IMAGINE→ACT→EVOLVE).
'DL-0':pinkCover('how to create<br>your dream life<br>(without just<br>waiting for it) ✨','free 2027 journal prompts at issue11.app →'),
'DL-1':W(1,'picture the<br>process, not just<br>the ending 🏃‍♀️',['not just the dream body: picture putting your gym clothes on.','not just the money: picture checking your bank app on a normal tuesday.','you can\'t control the outcome. you are in control of the process.']),
'DL-2':W(2,'write it like it<br>already happened ✍️',['picture a quiet night in december 2027.','where are you and who\'s with you?','write it down like you\'re remembering it.']),
'DL-3':notes('my dream life plan 2027 ✨','December 14, 2026 at 23:58',[['Desire',['write what i want (even the scary one)']],['Imagine',['picture the process, not just the ending']],['Act',['1 to 3 small actions a week','do it this week, not "someday"']],['Evolve',['notice what changed in me','adjust, keep going, no guilt']]],'same girl, bigger dreams · <b>issue11.app</b>'),
'DL-4':kit('want the<br>prompts? 📝','the free 2027 journal prompts:',['📝 30 honest prompts for looking back and planning ahead','💌 a letter from future you, guided and printable','✏️ 10 minutes and a pen to start'],'issue11.app/journal-prompts'),
// DG · how to become your own dream girl → rebrand kit. Belief 5 (become YOU, before you feel ready). Psychology lines = rebrand kit, word for word.
'DG-0':pinkCover('how to become<br>your own<br>dream girl 🎀','free 2027 personal rebrand kit at issue11.app →'),
'DG-1':W(1,'start with who<br>you already are 🤍',['when do you feel most like yourself?','when did you last feel that way?','what did you love that you stopped doing?']),
'DG-2':W(2,'start before you<br>feel ready 🫧',['pick one small thing you control: your outfit, your pace, your first sentence.','small, rehearsed actions build self-efficacy: the belief that you can do it.']),
'DG-3':notes('Project: Dream Girl 🎀','December 14, 2026 at 23:21',[['Body',['a workout i actually like','my 5-minute glow up morning']],['Money',['what does "rich af" mean for me?','ask for more, no 3-paragraph apology']],['Style',['my three style words','dress for the life i want']],['Me',['say no, kindly','walk in like the cover star']]],'become your own dream girl · <b>issue11.app</b>'),
'DG-4':kit('want the<br>prompts? 🎀','the free 2027 personal rebrand kit:',['💬 a chatgpt prompt for every part of your life','🧠 the psychology behind each one','📅 a 30-day future self challenge'],'issue11.app/rebrand-kit'),
// VR · how to turn your vision board into reality → vision board kit. Beliefs 3+6, WOOP from the rebrand kit.
'VR-0':pinkCover('how to turn<br>your vision<br>board into<br>reality 📌','free 2027 vision board kit at issue11.app →'),
'VR-1':W(1,'give every picture<br>a next step ✅',['the dream closet → sell what i don\'t wear','the trip → open a savings account for it','the body → a workout i actually like']),
'VR-2':W(2,'picture the<br>hard parts too 🧗‍♀️',['what could get in the way?','what will you do when it does?','dream, then plan for what gets in the way. it beats positive thinking alone.']),
'VR-3':W(3,'count the proof,<br>not just the result 🧾',['you can be manifesting something long before you possess it.','every sunday: what changed this week that makes it more possible?']),
'VR-4':kit('want the<br>printable<br>version? 📌','the free 2027 vision board kit:',['✂️ 2 boards to print','📸 the picture pack to cut out','✅ next steps for every picture'],'issue11.app/vision-board-kit'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
