// 3 photo carousels for TikTok photo mode + Instagram (1080x1350). Megan, Dec 8: "I don't need a plan I need execution".
// Look = approved editorial art direction (lessons 2026-12-04 RULE, editorial-pins/ed.js): moody photo, small refined type,
// IBM Plex Mono label, pink only as an accent, no buttons, no pink fills. Body copy (prompts, steps) from the live blog articles;
// hooks, framing lines and CTAs from Megan's sources (Dec 8 rewrite, lessons 2026-12-07 RULE): see POSTING.md for the source of each line.
// Run: node drafts/social/slideshows-2026-12-08/gen.js
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname;
const IMG='../../../issue11-blog/images/', JP='../../../lead-magnets/journaling-prompts/img/';
const LOGO=IMG+'logo-white.png';
const S={
'1-december-january-journal-prompts':[
 {t:'cover',img:IMG+'src-candle-lace-writing-megan.png',pos:'58% 30%',label:'JOURNAL PROMPTS · DEC + JAN',title:'i don’t want to spend another year manifesting the same life.',sub:'so: one question a night until february. the one for december 23 is the one you’ll want to skip.'},
 {t:'list',img:IMG+'src-shadow-work-megan.png',pos:'50% 35%',label:'HOW IT WORKS',title:'two minutes. one honest sentence counts.',items:[['december','for slowing down, noticing and closing the year.'],['january','a gentle fresh start, without the pressure of resolutions.'],['missed a day?','skip it and do today’s. the calendar is a guide, not a test.']]},
 {t:'list',img:IMG+'src-people-pleasing-megan.webp',pos:'50% 30%',label:'DECEMBER · WEEK 1 · SLOW DOWN',title:'start here',items:[['','What can I take off my list this month?'],['','Which tradition do I actually love, and which one am I keeping out of habit?'],['','What would rest look like this weekend?']]},
 {t:'list',img:IMG+'src-eyes-closed-crystal-dark-megan.png',pos:'50% 30%',label:'DECEMBER · WEEKS 2 + 3',title:'the ones that get honest',items:[['','Who helped me this year without being asked?'],['','What boundary will protect my energy during the holidays?'],['','Which conversation am I avoiding, and what’s one kind first sentence?']]},
 {t:'big',img:IMG+'src-sparkle-eyes-closed-megan.png',pos:'50% 28%',label:'DECEMBER 23',title:'What am I ready to stop carrying into January?',sub:'you are allowed to outgrow the life you once manifested.'},
 {t:'list',img:IMG+'megan-editorial-3.webp',pos:'50% 0%',label:'JANUARY · WEEK 1 · BEGIN SOFTLY',title:'your current reality is not the final edit.',items:[['','How do I want to feel when I wake up this year?'],['','What does “fresh start” mean to me, without changing everything?'],['','Describe an ordinary Saturday in the life I want.']]},
 {t:'big',img:IMG+'megan-editorial-5.webp',pos:'50% 30%',label:'JANUARY 31',title:'Write a short letter to the person I’ll be next December.',sub:'you can be manifesting something long before you possess it.'},
 {t:'cta',img:JP+'src-pinkfur-cc0406e9_2.png',pos:'50% 50%',label:'FREE KIT',title:'your future is not a spectator sport.',sub:'29 honest prompts + a letter from future you, ready to print. free.',link:'link in bio · issue11.app/journal-prompts'},
],
'2-how-to-stop-overthinking':[
 {t:'cover',img:IMG+'src-mirror-notes-pink-megan.png',pos:'62% 40%',label:'HOW TO STOP OVERTHINKING',title:'you were never supposed to police every thought.',sub:'your negative emotions are not ruining your future. here’s what actually helps.'},
 {t:'list',img:IMG+'megan-editorial-29.webp',pos:'50% 22%',label:'WHY YOUR BRAIN KEEPS LOOPING',title:'overthinking comes in two flavors',items:[['replaying the past','“why did I say that?”'],['rehearsing the future','“what if it goes wrong?”'],['the goal','isn’t to stop thinking. it’s to switch from looping to doing.']]},
 {t:'list',img:IMG+'src-books-black-megan.png',pos:'50% 30%',label:'WHAT ACTUALLY HELPS · 1–3',title:'get it out of your head',items:[['1. write it down','thoughts look smaller in your handwriting.'],['2. ask “is this solvable today?”','if yes, write the first step. if no, write “parked” next to it.'],['3. give worry a time slot','fifteen minutes in the late afternoon. when a worry shows up earlier, tell it to wait.']]},
 {t:'list',img:IMG+'src-walking-exposures-megan.png',pos:'50% 0%',label:'WHAT ACTUALLY HELPS · 4–6',title:'you cannot think your way into every future.',items:[['4. name the one decision','write it as one sentence. overthinking often hides a single choice.'],['5. take the smallest possible action','send one email, open the document. action breaks loops faster than more thinking.'],['6. move for five minutes','a walk around the block or dancing in the kitchen.']]},
 {t:'list',img:IMG+'src-glow-eyes-closed-megan.png',pos:'50% 22%',label:'AT NIGHT',title:'when it starts at midnight',items:[['brain dump before bed','two minutes, everything on your mind, then close the notebook.'],['write tomorrow’s first step','your brain relaxes when it knows there’s a plan.'],['phone out of reach','scrolling at midnight feeds the loop.']]},
 {t:'list',img:IMG+'src-multiple-exposures-walk-megan.png',pos:'50% 0%',label:'STUCK ON A DECISION',title:'you don’t need proof of possibility before you begin.',items:[['set a deadline','“I’ll decide by Friday at 5pm.”'],['ask what you’d tell a friend','you’re usually wiser for other people.'],['pick the option you can undo','if both are reversible, choose and adjust later.']]},
 {t:'cta',img:JP+'src-pinkhair-e3b764ce_0.png',pos:'50% 40%',label:'FREE KIT',title:'manifestation should expand your life. not make you afraid of your own mind.',sub:'29 honest prompts + a letter from future you, ready to print. free.',link:'link in bio · issue11.app/journal-prompts',note:'if your thoughts feel constant or keep you from sleeping, please talk to a doctor or therapist. in the US, call or text 988.'},
],
'3-birthday-magazine':[
 {t:'wide',img:IMG+'src-birthday-spread-megan.png',pos:'50% 50%',label:'THE GIFT THEY’LL KEEP',title:'what if we made magazines about the lives we’re creating instead of the lives we admire?',sub:'start with someone you love: a whole magazine about them, in 6 steps.'},
 {t:'list',img:IMG+'megan-editorial-4.webp',pos:'50% 4%',label:'WHAT GOES IN IT',title:'8 things to put inside',items:[['cover · contents · editor’s letter',''],['the year in photos · the list page',''],['the interview · messages · back cover','']]},
 {t:'list',img:IMG+'src-journal-hands-megan.webp',pos:'50% 40%',label:'STEPS 1–3',title:'start a week ahead',items:[['1. collect the photos','15 to 25 is plenty. pick the cover first: a clear face, good light, space above the head.'],['2. name the magazine','their nickname, an inside joke or the age: “THE 30 ISSUE”, “Volume 40”.'],['3. ask for messages early','text 5 to 10 people a week ahead: two lines and one photo each.']]},
 {t:'list',img:IMG+'src-editorial-type-scissors-megan.png',pos:'50% 30%',label:'STEPS 4–6',title:'then make it real',items:[['4. write the words','cover lines, editor’s letter, the list page. every caption under 12 words.'],['5. lay out the pages','8, 12 or 16, so it prints as a booklet.'],['6. print or send','a stapled booklet, or the PDF the morning of the birthday.']]},
 {t:'list',img:IMG+'src-red-yellow-spread-megan.png',pos:'50% 50%',label:'COVER LINES YOU CAN COPY',title:'the part they’ll read twice',items:[['','“30 and thriving: the issue we’ve all been waiting for”'],['','“Inside: 25 photos her mom didn’t know existed”'],['','“Best friend of the year, again”'],['','“Special edition: messages from everyone who loves her”']]},
 {t:'list',img:IMG+'src-friends-winter-knits-megan.png',pos:'50% 8%',label:'ONE PAGE IDEA EACH',title:'who it’s for changes the pages',items:[['best friend','a “most likely to” list from the friend group.'],['partner','a “why I love you” list.'],['parent or grandparent','their best advice in their own words.']]},
 {t:'big',img:IMG+'src-pink-gift-bow-megan.png',pos:'50% 50%',label:'PRO TIP',title:'start with the cover.',sub:'once the cover looks real, the rest of the magazine is easy to finish.'},
 {t:'cta',img:IMG+'src-reading-own-magazine-megan.png',pos:'60% 40%',label:'ISSUE11',title:'your future deserves a cover story.',sub:'make theirs, then yours, in the ISSUE11 app: a personal magazine, made on your iPhone.',link:'on the App Store Dec 14 · link in bio'},
]};
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#0E0E0E;font-family:'Inter Tight',-apple-system,sans-serif;color:#F5F5F3}
.ph{position:absolute;left:0;top:0;width:1080px;object-fit:cover}
.lab{font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:26px;letter-spacing:.14em;color:#F7C6D9}
.n{position:absolute;top:50px;right:56px;background:rgba(0,0,0,.45);padding:6px 12px;font-family:'IBM Plex Mono',monospace;font-size:24px;letter-spacing:.1em;color:rgba(245,245,243,.85);text-shadow:0 1px 8px rgba(0,0,0,.5)}
.t{font-weight:500;letter-spacing:-.02em;text-wrap:balance}
.it{display:flex;flex-direction:column;gap:30px;margin-top:40px}.it>div{border-top:1px solid rgba(245,245,243,.22);padding-top:24px}
.h{font-weight:600;font-size:40px;line-height:1.2}.b{font-weight:400;font-size:38px;line-height:1.32;color:rgba(245,245,243,.82);margin-top:6px}
.q .b{font-weight:500;color:#F5F5F3;font-size:40px;margin-top:0}`;
const page=(s,i,n)=>{const num=`<div class="n">${i+1}/${n}</div>`;let body;
 if(s.t==='wide'){body=`<img class="ph" src="${s.img}" style="height:814px;object-position:${s.pos}"><div style="position:absolute;left:0;right:0;top:694px;height:120px;background:linear-gradient(to bottom,rgba(14,14,14,0),#0E0E0E)"></div>${num}
 <div id="p" style="position:absolute;left:72px;right:72px;bottom:90px"><div class="lab">${s.label}</div><div class="t" style="margin-top:20px;font-size:64px;line-height:1.04">${s.title}</div><div style="margin-top:24px;font-size:38px;line-height:1.3;color:rgba(245,245,243,.88)">${s.sub}</div><div style="margin-top:30px;font-family:'IBM Plex Mono',monospace;font-size:26px;letter-spacing:.12em;color:#F7C6D9">SWIPE →</div></div>`;}
 else if(s.t==='list'){body=`<img class="ph" src="${s.img}" style="height:500px;object-position:${s.pos}"><div style="position:absolute;left:0;right:0;top:380px;height:120px;background:linear-gradient(to bottom,rgba(14,14,14,0),#0E0E0E)"></div>${num}
 <div id="p" style="position:absolute;left:72px;right:72px;top:530px;bottom:60px"><div class="lab">${s.label}</div><div class="t" style="margin-top:18px;font-size:58px;line-height:1.06">${s.title}</div>
 <div class="it ${s.items.every(x=>!x[0])?'q':''}">${s.items.map(([h,b])=>`<div>${h?`<div class="h">${h}</div>`:''}${b?`<div class="b">${b}</div>`:''}</div>`).join('')}</div></div>`;}
 else{const big=s.t==='big',cta=s.t==='cta';
 body=`<img class="ph" src="${s.img}" style="height:1350px;object-position:${s.pos}"><div style="position:absolute;left:0;right:0;bottom:0;height:${cta?900:760}px;background:linear-gradient(to bottom,rgba(0,0,0,0),rgba(0,0,0,.55) 40%,rgba(0,0,0,.82))"></div>${num}
 ${cta?`<div style="position:absolute;left:0;right:0;top:0;height:260px;background:linear-gradient(to bottom,rgba(0,0,0,.5),rgba(0,0,0,0))"></div><img src="${LOGO}" style="position:absolute;left:64px;top:44px;height:58px">`:''}
 <div id="p" style="position:absolute;left:72px;right:96px;bottom:${cta?(s.note?250:150):110}px"><div class="lab">${s.label}</div>
 <div class="t" style="margin-top:20px;font-size:${big?72:68}px;line-height:1.04">${s.title}</div>
 ${s.sub?`<div style="margin-top:26px;font-size:38px;line-height:1.3;color:rgba(245,245,243,.88);text-wrap:pretty">${s.sub}</div>`:''}
 ${s.t==='cover'?`<div style="margin-top:34px;font-family:'IBM Plex Mono',monospace;font-size:26px;letter-spacing:.12em;color:#F7C6D9">SWIPE →</div>`:''}</div>
 ${cta?`<div style="position:absolute;left:72px;right:72px;bottom:${s.note?160:70}px;display:flex;gap:18px;align-items:center"><span style="border:1.5px solid #F7C6D9;color:#F7C6D9;font-family:'IBM Plex Mono',monospace;font-size:24px;letter-spacing:.1em;padding:9px 16px;white-space:nowrap">${s.label==='FREE KIT'?'FREE':'DEC 14'}</span><span style="font-weight:500;font-size:34px">${s.link}</span></div>`:''}
 ${s.note?`<div style="position:absolute;left:72px;right:72px;bottom:50px;font-size:28px;line-height:1.35;color:rgba(245,245,243,.78)">${s.note}</div>`:''}`;}
 return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap"><style>${css}</style></head><body>${body}
<script>document.fonts.ready.then(()=>{const p=document.getElementById('p');const r=p.getBoundingClientRect();let ok=1;
if(p.style.top){let f=38;const its=[...document.querySelectorAll('.b,.h')];const last=()=>{const l=p.querySelector('.it').lastElementChild;return l?l.getBoundingClientRect().bottom:0};
const set=()=>its.forEach(x=>x.style.fontSize=(x.classList.contains('h')?f+2:(x.closest('.q')?f+4:f))+'px');while(last()<1250&&f<48){f++;set()}while(last()>1290&&f>28){f--;its.forEach(x=>x.style.fontSize=(x.classList.contains('h')?f+2:(x.closest('.q')?f+4:f))+'px')}ok=last()<=1290?1:0}
else ok=r.top>90?1:0;document.body.dataset.r=ok})</script></body></html>`};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const [dir,slides] of Object.entries(S)){const od=path.join(D,dir);fs.mkdirSync(od,{recursive:true});
 for(let i=0;i<slides.length;i++){const nm=String(i+1).padStart(2,'0');const fl=path.join(od,`slide-${nm}.html`);fs.writeFileSync(fl,page(slides[i],i,slides.length));
  await pg.goto('file://'+fl,{waitUntil:'networkidle'});await pg.waitForSelector('body[data-r]');await pg.waitForTimeout(300);
  const ok=await pg.evaluate(()=>document.body.dataset.r);const fo=await pg.evaluate(()=>document.fonts.check('500 20px "Inter Tight"'));
  await pg.screenshot({path:path.join(od,`slide-${nm}.png`)});console.log(dir,nm,ok==='1'?'fit':'OVERFLOW',fo?'font':'NOFONT')}}
await b.close()})();
