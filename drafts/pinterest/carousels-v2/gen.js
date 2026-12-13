const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..');
const P=n=>'file://'+R+'/drafts/'+n, LOGO=P('issue11-gift/rebrand-kit/logo-black.png'), LOGOW=P('issue11-gift/rebrand-kit/img/logo-white.png');
const L='landing/photos/',K='lead-magnets/vision-board-kit/img/';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,700;0,800;1,300;1,400&family=Nothing+You+Could+Do&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;background:#fff}
.ph{position:absolute;background-size:cover;background-position:center}.sh{text-shadow:0 2px 14px rgba(0,0,0,.45)}</style>`;
const bg=(f,s)=>`background-image:url(${P(f)});${s||''}`;
// ---------- C1: "reset your life by 2027 · week 1" (3 stacked photos, tiny white centered caption)
const stack=(a,b,c,txt,logo)=>`<div class="ph" style="left:0;top:0;width:1000px;height:500px;${bg(a)}"></div><div class="ph" style="left:0;top:500px;width:1000px;height:500px;${bg(b)}"></div><div class="ph" style="left:0;top:1000px;width:1000px;height:500px;${bg(c)}"></div><div class="sh" style="position:absolute;left:0;right:0;top:690px;text-align:center;color:#fff;font-weight:600;font-size:46px;line-height:1.25">${txt}</div>${logo?`<img src="${LOGOW}" style="position:absolute;left:50%;top:1410px;height:44px;transform:translateX(-50%)">`:''}`;
const C1=[
 stack(K+'pack-n16.jpg',L+'C5-fur-notebook.jpg',L+'B1-clippings-wall.jpg','rebrand your life by 2027<br><span style="font-weight:400;font-size:36px">week 1/3</span>',1),
 stack(K+'pack-e4.jpg',L+'C1b-pages-flowers-pen.jpg',L+'N4-crystal-pen.jpg','action 1<br><span style="font-weight:400;font-size:38px">write down 3 things<br>you want from 2027</span>'),
 stack(L+'B3-clippings-wall-2.jpg',L+'S3e-polaroids-black-covered.jpg',L+'C5-fur-notebook.jpg','action 2<br><span style="font-weight:400;font-size:38px">circle the one<br>that scares you most</span>'),
 stack(K+'pack-walk.jpg',L+'C2b-room-collage-cards.jpg',K+'pack-l19.jpg','action 3<br><span style="font-weight:400;font-size:38px">do one small thing for it<br>before sunday</span>'),
 stack(L+'M7-dream-closet.jpg',L+'C1b-pages-flowers-pen.jpg',K+'howto-d44.jpg','that\'s week 1.<br><span style="font-weight:400;font-size:36px">save this for week 2<br>the full 30 days are in the free glow up kit</span>',1),
];
// ---------- C2: "Do these 8 things before 2027" (white, one photo, short centered sentence)
const wh=(img,txt,logo)=>`<div class="ph" style="left:120px;top:250px;width:760px;height:560px;${bg(img)}"></div><div style="position:absolute;left:130px;right:130px;top:880px;text-align:center;font-weight:300;font-size:42px;line-height:1.45;color:#111">${txt}</div><img src="${LOGO}" style="position:absolute;left:50%;top:1360px;height:${logo?48:34}px;transform:translateX(-50%);opacity:${logo?1:.8}">`;
const C2=[
 wh(K+'pack-walk.jpg','do these 5 things before 2027,<br>and you\'ll walk into january<br>feeling like yourself again.',1),
 wh(L+'C5-fur-notebook.jpg','<b style="font-weight:700">1.</b> write a letter to the girl<br>you\'ll be next december.<br><br><b style="font-weight:700">2.</b> clear your camera roll.<br>keep what makes you smile.'),
 wh(L+'B1-clippings-wall.jpg','<b style="font-weight:700">3.</b> make your 2027 vision board,<br>and put one action under each picture.'),
 wh(L+'C2b-room-collage-cards.jpg','<b style="font-weight:700">4.</b> pick 3 things you\'ll stop doing.<br><br><b style="font-weight:700">5.</b> plan your first sunday of january,<br>just for you.'),
 wh(L+'N4-crystal-pen.jpg','save this and start this week.<br><span style="font-size:32px">the free 2027 journal prompts help with #1</span>',1),
];
// ---------- C3: "Preparing for 2027 · a gentle checklist" (collage bg + paper note)
const col=`<div class="ph" style="left:0;top:0;width:500px;height:750px;${bg(L+'C5-fur-notebook.jpg')}"></div><div class="ph" style="left:500px;top:0;width:500px;height:750px;${bg(K+'pack-n16.jpg')}"></div><div class="ph" style="left:0;top:750px;width:500px;height:750px;${bg(L+'C1b-pages-flowers-pen.jpg')}"></div><div class="ph" style="left:500px;top:750px;width:500px;height:750px;${bg(L+'C2b-room-collage-cards.jpg')}"></div>`;
const note=(title,body,rot)=>`${col}<div style="position:absolute;left:170px;right:170px;top:${body?430:520}px;background:#F6F3EE;padding:60px 54px;transform:rotate(${rot}deg);box-shadow:0 10px 30px rgba(0,0,0,.25);text-align:center;color:#111">${title}${body?`<div style="text-align:left;font-size:34px;line-height:1.5;margin-top:26px">${body}</div>`:''}</div>`;
const C3=[
 note(`<div style="font-weight:500;font-size:44px">preparing for</div><div style="font-weight:800;font-size:170px;letter-spacing:-.05em;line-height:1">2027</div><div style="font-family:'Nothing You Could Do';font-size:38px;margin-top:16px">a gentle checklist to<br>welcome the new year</div><img src="${LOGO}" style="height:40px;margin-top:30px">`,'',-2),
 note(`<div style="font-weight:800;font-size:52px">step into it gently</div>`,'– no 5am alarm you\'ll quit by february<br>– one habit, not ten<br>– rest counts as progress',1.5),
 note(`<div style="font-weight:800;font-size:52px">habits you\'ll actually keep</div>`,'– a 10 minute walk after lunch<br>– water before coffee<br>– phone sleeps outside the bedroom',-1.5),
 note(`<div style="font-weight:800;font-size:52px">something just for you</div>`,'– a hobby with no goal<br>– one night off a week<br>– a page in your journal every sunday',1.5),
 note(`<div style="font-weight:800;font-size:52px">be kind to yourself<br>in january</div><div style="font-family:'Nothing You Could Do';font-size:34px;margin-top:20px">save this for january 1st</div><div style="font-size:26px;margin-top:22px">free 2027 journal prompts · issue11.app</div><img src="${LOGO}" style="height:36px;margin-top:22px">`,'',-2),
];
// ---------- C4: "How to create a vision board?" (photo mosaic, bold white caps)
const PEOPLE=[K+'pack-walk.jpg',K+'pack-e4.jpg',K+'pack-n16.jpg',K+'howto-d44.jpg',K+'pack-l19.jpg',L+'C5-fur-notebook.jpg',L+'C1b-pages-flowers-pen.jpg',L+'N4-crystal-pen.jpg'];
const THINGS=[L+'B1-clippings-wall.jpg',L+'M7-dream-closet.jpg',K+'pack-mj01.jpg',L+'B3-clippings-wall-2.jpg',K+'pack-mj02.jpg',K+'pack-e13.jpg',L+'C2b-room-collage-cards.jpg',L+'S3e-polaroids-black-covered.jpg'];
const rot=(a,k)=>a.slice(k).concat(a.slice(0,k));
const mos=(off,big,small,logo)=>{const pe=rot(PEOPLE,off),th=rot(THINGS,off*3%8);const t=[...pe.slice(0,4),...th,...pe.slice(4)];return `${t.map((f,i)=>`<div class="ph" style="left:${(i%4)*250}px;top:${Math.floor(i/4)*375}px;width:250px;height:375px;${bg(f)}"></div>`).join('')}<div style="position:absolute;inset:0;background:rgba(0,0,0,.38)"></div><div class="sh" style="position:absolute;left:60px;right:60px;top:560px;text-align:center;color:#fff;font-weight:800;font-size:${big.length>40?72:86}px;line-height:1.05;letter-spacing:-.01em">${big}</div>${small?`<div class="sh" style="position:absolute;left:90px;right:90px;top:900px;text-align:center;color:#fff;font-weight:500;font-size:40px;line-height:1.35">${small}</div>`:''}${logo?`<img src="${LOGOW}" style="position:absolute;left:50%;top:1400px;height:48px;transform:translateX(-50%)">`:''}`};
const C4=[
 mos(0,'HOW TO CREATE A VISION BOARD YOU ACTUALLY USE?','',1),
 mos(1,'STEP 1','pick 4 parts of your life:<br>home, money, love, you'),
 mos(2,'STEP 2','find pictures of a normal tuesday<br>in that life, not just the big moments'),
 mos(3,'STEP 3','write one small action<br>under each picture'),
 mos(4,'STEP 4','look at it every sunday.<br>swap a picture when you change.<br><br><span style="font-size:32px">the free 2027 vision board kit · issue11.app</span>',1),
];
const SETS={C1,C2,C3,C4};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [k,slides] of Object.entries(SETS)){for(let i=0;i<slides.length;i++){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${slides[i]}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,`${k}-${i+1}.png`)})}}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
