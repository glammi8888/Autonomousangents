// Daily journal prompt pins (Megan, Nov 30: "Oh we could do daily journal prompts I think that is relevant").
// Format adapted from viral "journal prompt #20" pins (VIRAL-PINS-2026-11-30.md): one prompt per pin, big type, numbered series.
// Prompts come from our own 2027 Journal Prompts kit (drafts/lead-magnets/journaling-prompts/copy.json), lowercased.
// Type only (no photo), so the series can run every day without using up photos. Lined-paper ground in brand colors.
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;0,800;0,900;1,700&family=Homemade+Apple&display=swap">';
const GROUNDS = [ // all pink (Megan, Nov 30: "I like the original pin in pink")
  ['#FCD2DD', 'rgba(224,33,127,.18)', '#0D0D0D', PINK],
];
const PROMPTS = [ // Megan's own 15 prompts, Nov 30 (she wrote these after "still sounds AI"). Word for word.
  ["what did you imagine your life would look like by now? do you still want that life?", ''],
  ["what part of yourself do you miss the most?", ''],
  ["whose life makes you a little jealous? what does she have that you secretly want?", ''],
  ["what dream did you give up on because it felt unrealistic?", ''],
  ["if nothing changed in the next five years, what would you regret the most?", ''],
  ["how much of your personality is actually just you trying to be liked?", ''],
  ["when was the last time you felt genuinely excited about your future?", ''],
  ["what would make you fall in love with your everyday life?", ''],
  ["what have you convinced yourself you don’t need because you’re afraid you’ll never have it?", ''],
  ["what would you pursue if you didn’t feel like you were already behind in life?", ''],
  ["what would your younger self be proud of? what would she wish you hadn’t given up on?", ''],
  ["what are you accepting in your life that you would never want for someone you love?", ''],
  ["if you could reinvent yourself without having to explain it to anyone, what would change?", ''],
  ["what would make you genuinely proud of yourself a year from now, even if nobody else noticed?", ''],
  ["what kind of woman have you always wanted to become but never fully allowed yourself to be?", ''],
];
const CURIOUS = n => [`tomorrow: #${n + 1}, a harder one`, '30 chatgpt prompts + a 30-day challenge', 'built on real habit methods'][n === 14 ? 2 : (n - 1) % 3];
const pin = (n, text, tag, g) => {
  const [paper, line, ink, acc] = g;
  const size = text.length > 70 ? 78 : text.length > 55 ? 86 : text.length > 42 ? 96 : 110;
  return `<html><head>${FONTS}<style>*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:${ink};
background:${paper} repeating-linear-gradient(to bottom,transparent 0 63px,${line} 63px 65px)}
.margin{position:absolute;top:0;bottom:0;left:120px;width:3px;background:${acc};opacity:.5}
</style></head><body><div class="pin"><div class="margin"></div>
<img src="${LOGO}" style="position:absolute;left:160px;top:60px;height:60px;${ink === '#FFFFFF' ? 'filter:invert(1)' : ''}">
<div style="position:absolute;left:150px;top:170px;font-family:'Homemade Apple',cursive;font-weight:400;font-size:76px;white-space:nowrap;color:${acc}">journal prompt #${n}</div>
<div style="position:absolute;left:160px;right:80px;top:390px;font-weight:800;font-size:${size}px;line-height:1.02;letter-spacing:-.04em;text-wrap:balance">${text}</div>
<div style="position:absolute;left:160px;right:80px;bottom:60px;display:flex;flex-direction:column;align-items:flex-start;gap:22px">
<div style="font-weight:800;font-size:46px;line-height:1.12">if you’re looking to transform your life for good?</div>
<div style="display:inline-flex;white-space:nowrap;background:${ink};color:#FFFFFF;border-radius:60px;padding:24px 36px;font-weight:800;font-size:36px">get the free life glow up kit →</div>
<div style="font-weight:600;font-size:27px;line-height:1.3">link on this pin · ${CURIOUS(n)}</div>
</div>
</div></body></html>`;
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (let i = 0; i < PROMPTS.length; i++) {
    const n = i + 1, id = 'JP' + String(n).padStart(2, '0');
    const f = path.join(D, id + '.html'); fs.writeFileSync(f, pin(n, PROMPTS[i][0], PROMPTS[i][1], GROUNDS[i % GROUNDS.length]));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForTimeout(400);
    const bottom = await p.evaluate(() => document.querySelectorAll('.pin > div')[2].getBoundingClientRect().bottom);
    await p.screenshot({path: path.join(D, id + '.png')}); console.log(id, bottom > 1300 ? 'CHECK: text runs low ' + bottom : 'ok');
  }
  await b.close();
})();
