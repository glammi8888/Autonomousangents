// Kit pins in the phone notes format (copy of project-pins/notes.js) (Megan, Nov 30: "Maybe we can use the notes format since it did so well").
// Same look as batch1 Pin01 (our #1 pin). Logo moved to the footer's left: never bottom-right (Pinterest buttons cover it).
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SYS = "-apple-system,'Inter',system-ui,sans-serif", EMO = "'Apple Color Emoji','Noto Color Emoji'";
const PINS = [ // curiosity versions (Megan, Dec 3: "more emotional and create more curiosity because we got hardly any clicks outbound"). Show part, keep the rest in the kit. Every teaser line is true of the kit.
  ['CV01-held-it-together', 'December 3, 2026 at 23:47', 'if 2026 was the year you held it together for everyone else 🤍', [
    ['Start here', ['what did 2026 cost you that nobody saw?', 'who showed up for you when you didn’t ask? did you tell them?']]],
    '28 more prompts inside. the uncomfortable ones are at the end.', '30 honest prompts + a letter from future you · free', 'Get the other 28 free at issue11.app →'],
  ['CV02-money-question', 'December 4, 2026 at 00:12', 'the money question nobody asks themselves 💸', [
    ['', ['what do you secretly think you don’t deserve to earn?']]],
    '4 more money prompts in the free kit. the one about a normal tuesday is the one.', '30 honest prompts + a letter from future you · free', 'Get them free at issue11.app →'],
  ['CV03-one-question', 'December 2, 2026 at 22:58', 'if you only answer one question before 2027, make it this one', [
    ['', ['what are you scared will happen if you get everything you want?']]],
    'there are 29 more. you don’t have to do them all tonight.', '30 honest prompts + a letter from future you · free', 'Get the other 29 free at issue11.app →'],
  ['CV04-vision-board-missing-page', 'December 1, 2026 at 21:36', 'your vision board is missing one page (it’s not more pictures) 🎀', [
    ['My 2027 board', ['nine boxes ✓', 'picture pack ✓', 'words to cut out ✓', 'page 9: ____________']]],
    'page 9 is why most boards get ignored by march. it’s in the free kit.', '2 boards + a picture pack + next steps · free', 'Get page 9 free at issue11.app →'],
  ['CV05-feels-behind', 'December 3, 2026 at 01:09', 'for the girl who feels behind this year', [
    ['30 days, starting small', ['day 1: write your 2027 list', 'day 2: pick 1 glow up habit', 'day 3: a 5-minute morning']]],
    '27 more days. none of them take longer than your coffee.', '30 ChatGPT prompts + a 30-day challenge · free kit', 'Get the 30 days free at issue11.app →'],
  ['CV06-goals-not-lose-weight', 'December 1, 2026 at 23:18', '2027 goals that aren’t “lose weight” 🤍', [
    ['The list', ['read one book a month', 'save $20 every friday', 'take one trip alone', 'finish one thing i start']]],
    'still stuck on yours? the free kit has 30 prompts to find them.', '30 ChatGPT prompts + a 30-day challenge · free kit', 'Get it free at issue11.app →'],
];
const html = ([id, date, title, secs, tease, foot, cta]) => `<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Inter+Tight:wght@500;800&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1000px;height:1500px;overflow:hidden;background:#000;position:relative}
.n{position:absolute;inset:0 0 150px 0;padding:40px 64px;font-family:${SYS},${EMO};color:#fff}
.li{display:flex;gap:26px;margin:8px 0}</style></head><body><div class="n">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin-top:34px;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 id="h" style="margin-top:22px;font-size:76px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
<div id="b">${secs.map(([h, it]) => `${h ? '' : ''}<p class="sh" style="margin:36px 0 6px;font-weight:700;font-size:44px">${h}</p><div class="it" style="padding-left:30px;font-size:42px;line-height:1.3">${it.map(t => `<div class="li"><span>–</span><span>${t}</span></div>`).join('')}</div>`).join('')}<div class="it" style="padding-left:30px;font-size:42px;color:#8e8e93;margin-top:6px">…</div><p class="tz" style="margin-top:34px;font-size:40px;line-height:1.3;color:#FFD60A;font-weight:600">${tease}</p></div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:150px;padding:0 64px;background:#fff;display:flex;gap:34px;align-items:center;color:#0D0D0D;font-family:'Inter Tight',${SYS}">
<img src="${LOGO}" style="height:44px"><div><p style="font-size:26px;font-weight:500">${foot}</p><p style="margin-top:4px;font-size:44px;font-weight:800;letter-spacing:-.03em">${cta}</p></div></div>
<script>document.fonts.ready.then(()=>{const b=document.getElementById('b');let f=42;while(b.getBoundingClientRect().bottom<1180&&f<72){f+=1;document.querySelectorAll('.tz').forEach(x=>x.style.fontSize=Math.round(f*.95)+'px');document.querySelectorAll('.it').forEach(x=>x.style.fontSize=f+'px');document.querySelectorAll('.sh').forEach(x=>{x.style.fontSize=(f+2)+'px';x.style.marginTop=Math.round(f*.9)+'px'})}while(b.getBoundingClientRect().bottom>1320&&f>30){f-=1;document.querySelectorAll('.it').forEach(x=>x.style.fontSize=f+'px');document.querySelectorAll('.sh').forEach(x=>{x.style.fontSize=(f+2)+'px';x.style.marginTop=Math.round(f*.8)+'px'})}document.body.dataset.r=Math.round(b.getBoundingClientRect().bottom)})</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (const pin of PINS) {
    const f = path.join(D, pin[0] + '.html'); fs.writeFileSync(f, html(pin));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForSelector('body[data-r]'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => +document.body.dataset.r);
    await p.screenshot({path: path.join(D, pin[0] + '.png')}); console.log(pin[0], r > 1330 ? 'CHECK ' + r : 'ok ' + r);
  }
  await b.close();
})();
