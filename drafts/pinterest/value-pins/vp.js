// Value-first pins (Megan, Nov 30: "the pins that perform best are the ones creating value for the user" /
// "yes make new versions in our new styles"). New versions of the top pins by impressions and engagements
// (drafts/pinterest/ANALYTICS.md), each with the full list ON the pin.
// Style A "magazine list": serif masthead, framed photo, the list below. Style B "type list": no photo, big type list.
// Photos: unused Drive photos, claimed in drafts/pinterest/value-pins/PINS.md (one photo, one asset).
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P = f => 'file://' + R + '/drafts/pinterest/color-test/drive/' + f;
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,500;0,600;0,700;0,800;0,900;1,700&family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;1,6..96,500&display=swap">';
const css = `*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:#0D0D0D;background:#fff}
.logo{position:absolute;left:60px;top:50px;height:64px}
.url{position:absolute;left:60px;bottom:52px;font-weight:700;font-size:28px}
.mast{position:absolute;left:40px;right:40px;white-space:nowrap;text-align:center;font-family:"Bodoni Moda",serif;font-weight:500;letter-spacing:-.02em;line-height:.9}
.photo{position:absolute;right:60px;top:300px;width:400px;height:1000px;object-fit:cover}
ul{list-style:none}
li{display:flex;gap:14px;line-height:1.18}
li b{color:${PINK};font-weight:800}
h3{font-weight:800;font-size:30px;margin:18px 0 6px;letter-spacing:-.01em}`;
const FIT = `<script>document.fonts.ready.then(()=>document.querySelectorAll('.mast').forEach(m=>{let s=parseFloat(getComputedStyle(m).fontSize);while(m.scrollWidth>m.clientWidth&&s>40){s-=2;m.style.fontSize=s+'px'}}))</script>`;
const shell = (body, bg) => `<html><head>${FONTS}<style>${css}</style></head><body><div class="pin" style="background:${bg || '#fff'}">${body}</div>${FIT}</body></html>`;
const list = (items, size, mark) => `<ul style="font-size:${size}px;font-weight:600;display:grid;gap:${Math.round(size * .42)}px">${items.map(i => `<li><b>${mark || '+'}</b><span>${i}</span></li>`).join('')}</ul>`;

const PINS = [];
// 1 · Project: Personal Rebrand (top pin: 2,648 impressions, 194 engagements)
PINS.push(['VP01-rebrand-A', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;right:60px;top:66px;font-weight:700;font-size:26px">the rebrand issue</div>
<div class="mast" style="top:140px;font-size:150px;font-style:italic">project: rebrand</div>
<img class="photo" src="${P('d51-pinkgloss.jpg')}" style="object-position:50% 28%">
<div style="position:absolute;left:60px;right:60px;top:300px;width:470px;display:grid;gap:4px">
<div><h3>physical</h3>${list(['pilates 3x a week (or just walk lol)', 'drink water. actually', 'fix my skincare routine', 'nails always done'], 36)}</div>
<div><h3>mentally</h3>${list(['no more people-pleasing', 'journal before i touch my phone'], 36)}<h3>wardrobe</h3>${list(['get rid of what i don’t wear', 'find my signature scent', 'invest in cute pajama sets'], 36)}</div></div>
<div class="url">issue11.app · free rebrand kit</div>`)]);
PINS.push(['VP01-rebrand-B', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;left:60px;right:60px;top:170px;font-weight:900;font-size:118px;letter-spacing:-.05em;line-height:.95">project:<br><span style="color:${PINK}">personal rebrand.</span></div>
<div style="position:absolute;left:60px;right:60px;top:590px;display:grid;gap:8px">
<h3 style="font-size:40px">physical</h3>${list(['pilates 3x a week (or just walk lol)', 'drink water. actually', 'fix my skincare routine'], 42)}
<h3 style="font-size:40px">mentally</h3>${list(['no more people-pleasing', 'journal before i touch my phone'], 42)}
<h3 style="font-size:40px">wardrobe</h3>${list(['get rid of what i don’t wear', 'find my signature scent', 'invest in cute pajama sets'], 42)}</div>
<div class="url">save this · issue11.app</div>`, '#FCD2DD')]);
// 2 · 2027 glow up: the list (147 impressions, 19 engagements)
PINS.push(['VP02-glowup-A', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;right:60px;top:66px;font-weight:700;font-size:26px">the glow up issue</div>
<div class="mast" style="top:140px;font-size:168px">2027 glow up</div>
<img class="photo" src="${P('d40-orange.jpg')}" style="object-position:50% 30%">
<div style="position:absolute;left:60px;top:310px;width:470px"><h3 style="margin-top:0">the list</h3>
${list(['slow mornings, no phone first hour', 'skincare, smelling nice, minding my business', 'hot girl walks 4x a week', 'new hair (finally)', 'unfollow what makes me feel bad', 'learn 3 real dinners', 'one solo trip'], 42)}</div>
<div class="url">issue11.app · free glow up kit</div>`)]);
PINS.push(['VP02-glowup-B', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;left:60px;right:60px;top:170px;font-weight:900;font-size:130px;letter-spacing:-.05em;line-height:.95">2027<br><span style="color:${PINK}">glow up.</span><br>the list.</div>
<div style="position:absolute;left:60px;right:60px;top:600px">${list(['slow mornings, no phone first hour', 'skincare, smelling nice, minding my business', 'hot girl walks 4x a week', 'new hair (finally)', 'unfollow what makes me feel bad', 'learn 3 real dinners', 'one solo trip'], 50)}</div>
<div class="url">save this · issue11.app</div>`, '#EFEAFB')]);
// 3 · Me x 2027: claim it (111 impressions, 14 engagements)
PINS.push(['VP03-claim-A', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;right:60px;top:66px;font-weight:700;font-size:26px">the 2027 issue</div>
<div class="mast" style="top:140px;font-size:168px;font-style:italic">claim it.</div>
<img class="photo" src="${P('d42-sleepcash.jpg')}" style="object-position:50% 45%">
<div style="position:absolute;left:60px;top:310px;width:470px"><h3 style="margin-top:0;font-size:40px">me × 2027</h3>
${list(['glowing up', 'looking hotter', 'rebranding my entire life', 'business popping OFF', '$20,000 saved', 'my own dream girl'], 50, '✓')}</div>
<div class="url">write yours · issue11.app</div>`)]);
PINS.push(['VP03-claim-B', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;left:60px;right:60px;top:170px;font-weight:900;font-size:136px;letter-spacing:-.05em;line-height:.95">me × 2027.<br><span style="color:${PINK}">claim it.</span></div>
<div style="position:absolute;left:60px;right:60px;top:520px">${list(['glowing up', 'looking hotter', 'rebranding my entire life', 'business popping OFF', '$20,000 saved', 'my own dream girl'], 66, '✓')}</div>
<div class="url">write yours · issue11.app</div>`, '#fff')]);
// 4 · Letter to my future self: 5 prompts (199 impressions, 10 engagements)
PINS.push(['VP04-letter-A', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;right:60px;top:66px;font-weight:700;font-size:26px">5 journal prompts</div>
<div class="mast" style="top:140px;font-size:160px;font-style:italic">dear me,</div>
<img class="photo" src="${P('d31-pink.jpg')}" style="object-position:50% 35%">
<div style="position:absolute;left:60px;top:310px;width:470px"><h3 style="margin-top:0;font-size:40px">it’s dec 2027…</h3>
${list(['what does my morning look like now?', 'what did i finally stop doing?', 'who’s still in my circle?', 'what am i proudest of?', 'what would i tell 2026 me?'], 46, '→')}</div>
<div class="url">letter to my future self · issue11.app</div>`)]);
PINS.push(['VP04-letter-B', shell(`<img class="logo" src="${LOGO}">
<div style="position:absolute;left:60px;right:60px;top:170px;font-weight:900;font-size:112px;letter-spacing:-.05em;line-height:.95">letter to my<br><span style="color:${PINK}">future self.</span></div>
<div style="position:absolute;left:60px;top:440px;font-weight:700;font-style:italic;font-size:44px">dear me, it’s dec 2027…</div>
<div style="position:absolute;left:60px;right:60px;top:540px">${list(['what does my morning look like now?', 'what did i finally stop doing?', 'who’s still in my circle?', 'what am i proudest of?', 'what would i tell 2026 me?'], 54, '→')}</div>
<div class="url">save this · issue11.app</div>`, '#FCD2DD')]);

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (const [n, h] of PINS) {
    const f = path.join(D, n + '.html'); fs.writeFileSync(f, h);
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForTimeout(600);
    const over = await p.evaluate(() => [...document.querySelectorAll('ul,div')].some(e => e.getBoundingClientRect().bottom > 1440 && !e.classList.contains('url') && !e.classList.contains('pin') && e.textContent.trim()));
    await p.screenshot({path: path.join(D, n + '.png')}); console.log(n, over ? 'CHECK BOTTOM' : 'ok');
  }
  await b.close();
})();
