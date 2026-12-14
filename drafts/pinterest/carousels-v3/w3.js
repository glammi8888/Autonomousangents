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
'VB2-6w':white(6,'my vision board<br>checklist ✂️',['write what you want (even the scary one)','pick your word for 2027','9 boxes + pictures that feel like you','one small action next to each picture']),
'DL-3w':W(3,'my dream life<br>plan ✨',['desire: write what you want (even the scary one)','imagine: picture the process','act: 1 to 3 small actions a week','evolve: notice what changed in you']),
'DG-3w':W(3,'project:<br>dream girl 🎀',['a workout i actually like','what does "rich af" mean for me?','my three style words','say no, kindly']),
'LA-3w':W(3,'when it\'s<br>slow 🌙',['a setback is not a verdict.','it didn\'t manifest yet. and no, you didn\'t block it.','keep going, adjust or rest.']),
'RS-3w':W(3,'your last 5 days<br>of 2026 🎀',['pick your word for 2027','write your 2027 list (even the scary one)','write a letter from future you','plan january 1st in 3 lines']),
'PL-3w':W(3,'learn +<br>experience ✈️',['cook 3 real dinners','know my numbers','one new city before summer','a solo date once a month']),
'AD-3w':W(3,'choose your<br>cast + pages 🎞️',['keep the ones who clap for you','say no, kindly','save the proof: photos of the life you\'re building']),
'RB-3w':W(3,'project: personal<br>rebrand 2.0 🎀',['physical: a workout i actually like','money: a money date every sunday','love: friends we actually make time for','style: shop my closet first']),
'ME-3w':W(3,'look back<br>months later 📖',['tick your actions, earn rewards','look back at your issue months later','see how far you came. stay consistent. take part.']),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
