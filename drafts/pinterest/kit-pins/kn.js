// Kit pins in the phone notes format (copy of project-pins/notes.js) (Megan, Nov 30: "Maybe we can use the notes format since it did so well").
// Same look as batch1 Pin01 (our #1 pin). Logo moved to the footer's left: never bottom-right (Pinterest buttons cover it).
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SYS = "-apple-system,'Inter',system-ui,sans-serif", EMO = "'Apple Color Emoji','Noto Color Emoji'";
const PINS = [ // kit pins (Marketing Room handoff Nov 30 + Megan Dec 1: "I just want the pins to funnel users into downloading the free kits"). Lines = the kits' own copy, lowercased.
  ['KN01-journal-prompts-2027', 'December 1, 2026 at 22:14', 'journal prompts for 2027 that actually hit 🫧', [
    ['Looking back', ['what did 2026 cost you that nobody saw?', 'what did you survive this year that you never gave yourself credit for?']],
    ['Self discovery', ['when do you feel most like yourself?', 'which part of you do you hide so people stay comfortable?']],
    ['The uncomfortable ones', ['what story about yourself are you tired of telling?', 'what are you scared will happen if you get everything you want?']]],
    '30 honest prompts + a letter from future you · free'],
  ['KN02-vision-board-2027', 'November 30, 2026 at 21:36', 'Project: My 2027 Vision Board 🎀', [
    ['One picture for each', ['body · money · home · love', 'work · style · travel · rest', 'my word for 2027 in the middle']],
    ['Next steps (the part nobody does)', ['travel: open a savings pot called “trip”, put $20 in it. by friday', 'body: book one class i’d like. by sunday', 'home: clear one shelf. tonight']]],
    '2 boards + a picture pack + next steps · free'],
  ['KN03-money-journal-prompts', 'December 2, 2026 at 23:02', 'money journal prompts 💸', [
    ['Money', ['what does money feel like in your body when you check your account?', 'what did you learn about money from watching your parents?', 'what do you secretly think you don’t deserve to earn?', 'what would feeling safe with money look like on a normal tuesday?']]],
    '30 honest prompts + a letter from future you · free'],
];
const html = ([id, date, title, secs, foot]) => `<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Inter+Tight:wght@500;800&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1000px;height:1500px;overflow:hidden;background:#000;position:relative}
.n{position:absolute;inset:0 0 150px 0;padding:40px 64px;font-family:${SYS},${EMO};color:#fff}
.li{display:flex;gap:26px;margin:8px 0}</style></head><body><div class="n">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin-top:34px;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 id="h" style="margin-top:22px;font-size:76px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
<div id="b">${secs.map(([h, it]) => `<p class="sh" style="margin:36px 0 6px;font-weight:700;font-size:44px">${h}</p><div class="it" style="padding-left:30px;font-size:42px;line-height:1.3">${it.map(t => `<div class="li"><span>–</span><span>${t}</span></div>`).join('')}</div>`).join('')}</div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:150px;padding:0 64px;background:#fff;display:flex;gap:34px;align-items:center;color:#0D0D0D;font-family:'Inter Tight',${SYS}">
<img src="${LOGO}" style="height:44px"><div><p style="font-size:26px;font-weight:500">${foot}</p><p style="margin-top:4px;font-size:44px;font-weight:800;letter-spacing:-.03em">Get it free at issue11.app →</p></div></div>
<script>document.fonts.ready.then(()=>{const b=document.getElementById('b');let f=42;while(b.getBoundingClientRect().bottom<1150&&f<54){f+=1;document.querySelectorAll('.it').forEach(x=>x.style.fontSize=f+'px');document.querySelectorAll('.sh').forEach(x=>{x.style.fontSize=(f+2)+'px';x.style.marginTop=Math.round(f*.9)+'px'})}while(b.getBoundingClientRect().bottom>1320&&f>30){f-=1;document.querySelectorAll('.it').forEach(x=>x.style.fontSize=f+'px');document.querySelectorAll('.sh').forEach(x=>{x.style.fontSize=(f+2)+'px';x.style.marginTop=Math.round(f*.8)+'px'})}document.body.dataset.r=Math.round(b.getBoundingClientRect().bottom)})</script></body></html>`;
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
