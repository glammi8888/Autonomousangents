// Batch 2: 12 covers in Megan's liked composition (font C, button A), each its own pastel, topic and sticker set.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const SLOTS=[['left:70px;top:470px',300],['left:440px;top:465px',230],['right:80px;top:480px',230],['left:70px;top:790px',250],['left:410px;top:760px',170],['right:80px;top:780px',240]];
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Courier+Prime:wght@700&family=Inter+Tight:wght@800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;color:#111}.abs{position:absolute}</style>`;
const KIT={v:['vision board kit','vision-board-kit'],j:['journal prompts','journal-prompts'],r:['glow up kit','rebrand-kit']};
const L=[
['L1-morning','#ffe9dc,#ffd0b8','THE MORNING ISSUE','a 5 minute morning routine','j',['Treats/Iced-latte','Little joys/Reading-time','Little joys/Sleep-mask','Little joys/Slippers','Treats/Scented-candle','Beauty/Spa-robe']],
['L2-selfcare','#e6f3ff,#c9e4fb','THE SELF CARE ISSUE','face mask, bath, one small action','r',['Beauty/Face-mask','Little joys/Bubble-bath','Beauty/Skincare','Beauty/Spa-robe','Treats/Scented-candle','Wellness/Massage']],
['L3-discipline','#fff0d6,#ffd9a0','THE DISCIPLINE ISSUE','one small action a day','r',['Wellness/Pilates-reformer','Wellness/Yoga-mat','Wellness/Smartwatch','Wellness/Tumbler','Wellness/Headphones','Wellness/Ankle-weights']],
['L4-goals','#ffe5e0,#ffc4b8','THE GOALS ISSUE','pick 3 goals for 2027','v',['Career and money/Laptop','Career and money/New-phone','Travel/Passport','Career and money/Graduation','Career and money/Camera','Career and money/New-office']],
['L5-dreamlife','#fbf1e4,#f1dcc0','THE DREAM LIFE ISSUE','a home you actually want','v',['Home/New-apartment','Home/Apartment-keys','Home/Cloud-sofa','Home/Fresh-bedding','Home/Espresso-machine','Home/Vanity-mirror']],
['L6-glowroutine','#e0f7f4,#b8ece4','THE GLOW UP ROUTINE','hair, skin, nails, one habit','r',['Beauty/Airwrap','Beauty/Hair-rollers','Beauty/Lip-gloss','Beauty/Manicure','Beauty/Perfume','Beauty/Lash-extensions']],
['L7-lockin','#ffe1e1,#ffbdbd','THE LOCK IN ISSUE','5 minutes, one thing','j',['Wellness/Smartwatch','Treats/New-book','Wellness/Headphones','Career and money/Laptop','Wellness/Tumbler','Career and money/Camera']],
['L8-luckygirl','#eaf7e0,#cdeab0','THE LUCKY GIRL ISSUE','say it, then take one small action','j',['Style/Pink-Lucky-Star-Charm','Style/Butter-Yellow-Lucky-Star-Charm','Style/Baby-Blue-Lucky-Star-Charm','Style/Cherry-Red-Lucky-Star-Charm','Style/Silver-Lucky-Star-Charm','Style/Black-Lucky-Star-Charm']],
['L9-solodate','#dff6fb,#aee6f2','THE SOLO DATE ISSUE','take yourself out, on purpose','r',['Little joys/Solo-date','Little joys/Picnic','Treats/Movie-night','Treats/Chocolate-strawberries','Treats/Peonies','Little joys/Day-off']],
['L10-travel','#f5fbd0,#e2f2a0','THE TRAVEL ISSUE','trips for your vision board','v',['Travel/Suitcase','Travel/Passport','Travel/Flight','Travel/Hotel-stay','Travel/Beach-vacation','Travel/European-summer']],
['L11-softlife','#fbeceb,#f4cfc9','THE SOFT LIFE ISSUE','slow mornings, cozy nights','j',['Home/Fresh-bedding','Home/Cloud-sofa','Little joys/Sleep-mask','Style/Silk-pajamas','Little joys/Slippers','Treats/Scented-candle']],
['L12-newyear','#ffe0c2,#ffb98a','THE NEW YEAR ISSUE','reset your 2027 in 5 days','r',['Treats/Heart-cake','Treats/Peonies','Treats/Scented-candle','Treats/New-book','Love and life/Birthday-balloons','Love and life/Love-letter']]];
const page=(bg,title,sub,kit,stk)=>{const [bt,url]=KIT[kit];const [c1,c2]=bg.split(',');return `<html><head>${HEAD}</head><body style="background:linear-gradient(180deg,${c1},${c2})"><div class="abs" style="left:40px;right:40px;top:40px;bottom:40px;border:3px solid #111;z-index:1"></div>
<div class="abs" style="left:0;right:0;top:80px;text-align:center"><img src="${LOGO}" style="height:230px"></div>
<div class="abs" style="left:0;right:0;top:350px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:50px;letter-spacing:.12em">THE 2027 ISSUE</div>
${stk.map((n,i)=>`<img src="${SK}${n}.png" style="position:absolute;${SLOTS[i][0]};width:${SLOTS[i][1]}px;max-height:${i<3?260:230}px;object-fit:contain;z-index:3">`).join('')}
<div class="abs" style="left:40px;right:40px;top:1060px;text-align:center;font-family:'Bebas Neue';font-size:118px;line-height:1;white-space:nowrap">${title}</div>
<div class="abs" style="left:0;right:0;top:1195px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:34px">${sub}</div>
<div class="abs" style="left:110px;right:110px;bottom:100px;background:#111;color:#fff;font-family:'Inter Tight';font-weight:800;font-size:46px;padding:30px 0;border-radius:60px;text-align:center;z-index:5">get the free ${bt} →</div>
<div class="abs" style="left:0;right:0;bottom:56px;text-align:center;font-family:'Courier Prime';font-weight:700;font-size:32px;z-index:5">issue11.app/${url}</div><script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,bg,title,sub,kit,stk] of L){const fl=path.join(D,'t.html');fs.writeFileSync(fl,page(bg,title,sub,kit,stk));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
