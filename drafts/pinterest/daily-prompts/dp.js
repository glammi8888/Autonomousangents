// Daily journal prompt pins (Megan, Nov 30: "Oh we could do daily journal prompts I think that is relevant").
// Format adapted from viral "journal prompt #20" pins (VIRAL-PINS-2026-11-30.md): one prompt per pin, big type, numbered series.
// Prompts come from our own 2027 Journal Prompts kit (drafts/lead-magnets/journaling-prompts/copy.json), lowercased.
// Type only (no photo), so the series can run every day without using up photos. Lined-paper ground in brand colors.
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;0,800;0,900;1,700&family=Bodoni+Moda:ital,opsz,wght@1,6..96,600;1,6..96,700&display=swap">';
const GROUNDS = [ // paper, line, ink, accent
  ['#FCD2DD', 'rgba(224,33,127,.18)', '#0D0D0D', PINK],
  ['#FFFFFF', 'rgba(13,13,13,.10)', '#0D0D0D', PINK],
  ['#EFEAFB', 'rgba(13,13,13,.10)', '#0D0D0D', PINK],
  ['#0D0D0D', 'rgba(255,255,255,.10)', '#FFFFFF', '#FCD2DD'],
];
const PROMPTS = [
  ['what did 2026 cost you that nobody saw?', 'looking back'],
  ['when do you feel most like yourself? when did you last feel that way?', 'self-discovery'],
  ['what story about yourself are you tired of telling?', 'the honest ones'],
  ['what will future you have stopped apologizing for?', 'future self'],
  ['what did you survive this year that you never gave yourself credit for?', 'looking back'],
  ['what would feeling safe with money look like on a normal tuesday?', 'money'],
  ['which part of you do you hide so people stay comfortable?', 'self-discovery'],
  ['what do you want so much it scares you to write it down?', 'future self'],
  ['where do you say "i\'m fine" when you\'re not?', 'the honest ones'],
  ['what would your younger self love about your life today?', 'self-discovery'],
  ['which fear do you want to be smaller by next december?', 'future self'],
  ['who showed up for you when you didn\'t ask? did you tell them?', 'looking back'],
  ['what do you secretly think you don\'t deserve to earn?', 'money'],
  ['what\'s one kind thing you can do for yourself this week? pick a day.', 'future self'],
];
const pin = (n, text, tag, g) => {
  const [paper, line, ink, acc] = g;
  const size = text.length > 60 ? 84 : text.length > 45 ? 96 : 110;
  return `<html><head>${FONTS}<style>*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:${ink};
background:${paper} repeating-linear-gradient(to bottom,transparent 0 63px,${line} 63px 65px)}
.margin{position:absolute;top:0;bottom:0;left:120px;width:3px;background:${acc};opacity:.5}
</style></head><body><div class="pin"><div class="margin"></div>
<img src="${LOGO}" style="position:absolute;left:160px;top:60px;height:60px;${ink === '#FFFFFF' ? 'filter:invert(1)' : ''}">
<div style="position:absolute;left:160px;top:180px;font-family:'Bodoni Moda',serif;font-style:italic;font-weight:700;font-size:100px;letter-spacing:-.02em;white-space:nowrap;color:${ink}">journal prompt <span style="color:${acc}">#${n}</span></div>
<div style="position:absolute;left:160px;right:80px;top:390px;font-weight:800;font-size:${size}px;line-height:1.02;letter-spacing:-.04em;text-wrap:balance">${text}</div>
<div style="position:absolute;left:160px;right:80px;bottom:250px;font-weight:700;font-size:38px;line-height:1.2">loved this one? there are 30 more.</div>
<div style="position:absolute;left:160px;bottom:120px;display:inline-flex;align-items:center;gap:14px;background:${ink};color:${paper === '#0D0D0D' ? '#0D0D0D' : '#FFFFFF'};${ink === '#FFFFFF' ? 'background:#FCD2DD;' : ''}border-radius:60px;padding:26px 40px;font-weight:800;font-size:40px">get the free 2027 journal prompts →</div>
<div style="position:absolute;left:160px;bottom:60px;font-weight:600;font-size:26px;opacity:.7">${tag} · issue11.app</div>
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
