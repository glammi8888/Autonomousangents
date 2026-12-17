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
// LA · law of assumption, explained simply (viral hook @blissfulmanifesting, 114K saves). Beliefs 1+4. → /journal-prompts
'LA-0':pinkCover('the law of<br>assumption,<br>explained<br>simply 🌙','free 2027 journal prompts at issue11.app →'),
'LA-1':W(1,'assume it\'s<br>already yours ✨',['act like the version of you who already has it.','what would she do today?','do that. even a tiny version counts.']),
'LA-2':W(2,'then take<br>part in it 🏃‍♀️',['imagination starts it. taking part makes it real.','you don\'t have to see it to believe it. but you have to participate to create it.']),
'LA-3':notes('law of assumption, my version 🌙','December 14, 2026 at 23:44',[['Assume',['write it in the present tense','read it every morning']],['Act',['1 small action that matches it','do it this week, not "someday"']],['When it\'s slow',['a setback is not a verdict','it didn\'t manifest yet. and no, you didn\'t block it']]],'same girl, bigger dreams · <b>issue11.app</b>'),
'LA-4':kit('want the<br>prompts? 📝','the free 2027 journal prompts:',['📝 30 honest prompts for looking back and planning ahead','💌 a letter from future you, guided and printable','✏️ 10 minutes and a pen to start'],'issue11.app/journal-prompts'),
// RS · the december reset before 2027 (viral hook @growing.diaries, 27K saves). → /journal-prompts
'RS-0':pinkCover('my december<br>reset before<br>2027 🫧','free 2027 journal prompts at issue11.app →'),
'RS-1':W(1,'first, my<br>phone 📱',['deleting the apps i never open','unfollowing anything that makes me feel bad','a new lock screen for 2027']),
'RS-2':W(2,'then my space<br>+ money 🕯️',['selling what i don\'t wear','cancelling every subscription i forgot about','opening my bank app without panicking']),
'RS-3':notes('my last 5 days of 2026 🎀','December 14, 2026 at 22:58',[['Before the 31st',['pick my word for 2027','write my 2027 list (even the scary one)','write a letter from future me']],['January 1st',['plan the day in 3 lines','one small action, then rest']]],'same girl, bigger dreams · <b>issue11.app</b>'),
'RS-4':kit('want my<br>prompts? 💌','they\'re all in the free 2027 journal prompts:',['📝 30 honest prompts for looking back and planning ahead','💌 a letter from future you, guided and printable','✏️ 10 minutes and a pen to start'],'issue11.app/journal-prompts'),
// PL · 2027 deserves a plan, not resolutions (viral hook @theoryforsuccess, 25K likes). Belief 2+5. → /rebrand-kit
'PL-0':pinkCover('2027 deserves<br>a plan, not<br>resolutions 📝','free 2027 personal rebrand kit at issue11.app →'),
'PL-1':W(1,'what i want<br>to start 🌱',['one slow morning a week','a workout i actually like','taking myself on a date']),
'PL-2':W(2,'what i want<br>to stop 🚫',['saying "i can\'t afford it"','explaining myself','3-paragraph apologies']),
'PL-3':notes('my 2027 plan 📝','December 14, 2026 at 23:15',[['Start',['one slow morning a week','a workout i actually like']],['Stop',['explaining myself','saying "i can\'t afford it"']],['Learn',['cook 3 real dinners','know my numbers']],['Experience',['one new city before summer','a solo date once a month']]],'become your own dream girl · <b>issue11.app</b>'),
'PL-4':kit('want the<br>prompts? 🎀','the free 2027 personal rebrand kit:',['💬 a chatgpt prompt for every part of your life','🧠 the psychology behind each one','📅 a 30-day future self challenge'],'issue11.app/rebrand-kit'),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
