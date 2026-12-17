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
const cta=(t,lines,url)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:300px;font-weight:400;font-size:112px;line-height:1.03;letter-spacing:-.035em">${t}</div>
<div style="position:absolute;left:80px;right:80px;top:820px;font-size:48px;line-height:1.35;letter-spacing:-.015em">${lines.join('<br>')}</div>
<div style="position:absolute;left:80px;right:80px;bottom:150px;font-size:46px;font-weight:700;letter-spacing:-.02em">${url}</div><div class="url">issue11.app</div>`;
const S={
// AD · how to be the art director of your life (MOFU → /rebrand-kit). Lexicon "art directing my life"; BANK line; rebrand kit psychology lines word for word.
'AD-0':pinkCover('how to be<br>the art director<br>of your own life 🎞️','free 2027 personal rebrand kit at issue11.app →'),
'AD-1':W(1,'i pick my look<br>on purpose 🎨',['my three style words','dressing for the life i want, not the one i have','what you wear can change how you think and act. it\'s a real thing.']),
'AD-2':W(2,'i direct my<br>days too 🎬',['i tie one tiny habit to something i already do. coffee → 5 minutes of journaling.','changing my space works way better than relying on willpower.']),
'AD-3':notes('art directing my life 🎞️','December 14, 2026 at 23:30',[['The look',['my three style words','one signature scent']],['The days',['my 5-minute glow up morning','one slow morning a week']],['The cast',['keep the ones who clap for me','say no, kindly']],['The pages',['save the proof: photos of the life i\'m building']]],'I create it page by page · <b>issue11.app</b>'),
'AD-4':kit('want my<br>prompts? 🎞️','they\'re all in the free 2027 personal rebrand kit:',['💬 a chatgpt prompt for every part of your life','🧠 why each one works (the psychology)','📅 a 30-day future self challenge'],'issue11.app/rebrand-kit'),
// RB · how to rebrand your life (MOFU → /rebrand-kit). Sequel to the 33.9K "Project: Personal Rebrand" pin.
'RB-0':pinkCover('how i\'m rebranding<br>my whole life<br>in 2027 🎀','free 2027 personal rebrand kit at issue11.app →'),
'RB-1':W(1,'i split it into<br>6 chapters 📖',['body · money · love','style · beauty · finances','then i pick one. not all six at once.']),
'RB-2':W(2,'one small thing<br>per chapter 🫧',['goals about how i want to feel stick way longer than goals about a number.','i try things before i commit, so nothing has to be perfect.']),
'RB-3':notes('Project: Personal Rebrand 2.0 🎀','December 14, 2026 at 23:07',[['Physical',['a workout i actually like','my 5-minute glow up morning']],['Money',['what does "rich af" mean for me?','a money date every sunday']],['Love',['friends we actually make time for','say no, kindly']],['Style',['my three style words','shop my closet first']]],'become your own dream girl · <b>issue11.app</b>'),
'RB-4':kit('want my<br>prompts? 🎀','they\'re all in the free 2027 personal rebrand kit:',['💬 a chatgpt prompt for every part of your life','🧠 why each one works (the psychology)','📅 a 30-day future self challenge'],'issue11.app/rebrand-kit'),
// ME · the issue11 method, the new way of manifestation (BOFU → app). App logic: design/MANIFEST-ACTIONS-REWARDS-LOGIC-2026-12-12.md (up to 3 manifestations, Editor makes 3–5 actions from her answer, 1–3 a week, no guilt). Actions never become magazine pages.
'ME-0':pinkCover('the issue11<br>method ✨<br>the new way<br>to manifest','free 2027 personal rebrand kit at issue11.app →'),
'ME-1':W(1,'pick what you\'re<br>manifesting 🎀',['up to 3 at a time. a glow up, more money, clear skin, or your own thing.','save the pictures that feel like it. your magazine becomes your vision board.']),
'ME-2':W(2,'break it into<br>small actions 👟',['ask yourself: what would make this happen?','the editor turns your answer into small actions.','1 to 3 a week, at your pace. zero guilt.']),
'ME-3':notes('the issue11 method ✨','December 14, 2026 at 23:11',[['Desire',['write what i\'m manifesting (max 3)']],['Imagine',['make my magazine my vision board']],['Act',['1 to 3 small actions a week','tick them, earn rewards']],['Become',['look back at my issue months later','see how far i came']]],'stay consistent. take part. <b>issue11.app</b>'),
'ME-4':cta('ready to be<br>your own<br>dream girl? 🎀',['start with the free 2027 personal rebrand kit.','the issue11 app is coming soon.'],'issue11.app/rebrand-kit'),
'ME-4-launch':cta('ready to be<br>your own<br>dream girl? 🎀',['check issue11 on the app store.'],'issue11.app'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
