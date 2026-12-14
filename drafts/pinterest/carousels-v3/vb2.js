// VB in ISSUE11's tested pin formats (Megan Dec 14: "could you make it look more ISSUE11 like" / "or even use our already tested formats and adapt them in carousels").
// cover = pink card + emoji (Spoiled by the Universe, 10.2K) · inner = white minimal lowercase (lucky girl syndrome, 10.2K) · last = dark phone notes (Project: Personal Rebrand, 33.9K).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}
.pg{position:absolute;top:70px;right:70px;font-weight:600;font-size:26px;color:#888}</style>`;
const white=(n,title,items)=>`<div style="position:absolute;inset:0;background:#fff"></div><img class="tl" src="${LOGO}"><div class="pg">${n}/7</div>
<div style="position:absolute;left:90px;right:90px;top:250px;font-weight:400;font-size:104px;line-height:1.02;letter-spacing:-.045em">${title}</div>
<div style="position:absolute;left:90px;right:90px;top:560px;font-size:46px;line-height:1.3;letter-spacing:-.015em">${items.map(i=>`<div style="margin:0 0 30px">${i}</div>`).join('')}</div><div class="url">issue11.app</div>`;
const notes=(title,date,secs,foot)=>`<div style="position:absolute;inset:0;background:#000;color:#fff;padding:40px 64px">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin:34px 0 0;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 style="margin:22px 0 0;font-size:72px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
${secs.map(([h,items])=>`<p style="margin:34px 0 6px;font-weight:700;font-size:40px">${h}</p><div style="padding-left:30px;font-size:38px;line-height:1.3">${items.map(i=>`<div style="display:flex;gap:26px;margin:8px 0"><span>☐</span><span>${i}</span></div>`).join('')}</div>`).join('')}
</div><div style="position:absolute;left:0;right:0;bottom:0;padding:30px 64px 34px;background:#fff;display:flex;justify-content:space-between;align-items:center;color:#0D0D0D"><span style="font-size:30px;font-weight:500">${foot}</span><img src="${LOGO}" style="height:40px"></div>`;
const S={
'VB2-0':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:50%;transform:translateY(-55%);font-weight:400;font-size:132px;line-height:1.03;letter-spacing:-.035em">how to make a<br>2027 vision<br>board that<br>actually works 🎀</div><div style="position:absolute;left:80px;bottom:150px;font-size:34px;font-weight:500">save this for january 1st →</div><div class="url">issue11.app</div>`,
'VB2-1':white(1,'figure out your<br>vision first 📝',['before any pictures: what do you want so much it scares you to write it down?','what do you want to stop doing?','picture a quiet night in december 2027. where are you?']),
'VB2-2':white(2,'split your life<br>into 9 boxes ✨',['body · money · home','love · work · style','travel · rest','your word for 2027 goes in the middle']),
'VB2-3':white(3,'turn wishes into<br>real goals 🎯',['"get fit" → pilates twice a week','"save money" → a savings account just for me','"travel more" → one new city before summer','"read more" → 10 pages before bed']),
'VB2-4':white(4,'collect your<br>pictures 📸',['magazine pages + clippings','polaroids of your real life','your pinterest saves, printed 4 to a page','skip anything that doesn\'t feel like you']),
'VB2-5':white(5,'add words that<br>keep you going 🤍',['I wake up to money','dream life is on its way','I have big plans.','i only get richer and prettier']),
'VB2-6':notes('my 2027 vision board ✂️🎀','December 14, 2026 at 23:52',[['Before',['write what i want (even the scary one)','pick my word for 2027']],['The board',['9 boxes: body, money, home, love, work, style, travel, rest + my word','pictures that feel like me','words i want to hear every morning']],['After',['one small action next to each picture','do it this week, not "someday"','tick it when it happens']]],'bring your vision board to life with <b>issue11.app</b>'),
'VB2-7':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:260px;font-weight:400;font-size:112px;line-height:1.03;letter-spacing:-.035em">want the<br>printable<br>version? 🎀</div>
<div style="position:absolute;left:80px;right:80px;top:720px;font-size:48px;line-height:1.35;letter-spacing:-.015em"><div>the free 2027 vision board kit:</div><div style="margin-top:24px">✂️ 2 boards to print</div><div>📸 the picture pack to cut out</div><div>✅ next steps for every picture</div></div>
<div style="position:absolute;left:80px;right:80px;bottom:150px;font-size:44px;font-weight:700;letter-spacing:-.02em">issue11.app/vision-board-kit</div><div class="url">issue11.app</div>`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
