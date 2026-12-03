import sys; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_base import *

def bd(*ps): return ''.join(f'<p class="bd">{p}</p>' for p in ps)
PT = 'margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3'
DK = 'font-size:22px; line-height:1.15; letter-spacing:-0.03em'
TS = 'text-shadow:0 1px 14px rgba(0,0,0,0.38)'
GIFT = "Maya's birthday issue"
ENTRY = "I'd probably get off my phone for starters lol. Then I'd go to the gym, get that email out of the way and maybe finally book the facial I've been talking about for weeks. None of that is particularly difficult. I've just been putting it off."

# L24 quote on paper + column + small photo (H)
page('L24.dc.html', 'L24 · Quote on paper + column', f'''
<p class="hd" style="position:absolute; left:88px; top:84px; font-size:120px; line-height:0.8; color:#E84C7A">“</p>
<p class="hd" style="position:absolute; left:88px; top:170px; width:620px; font-size:72px; line-height:0.92">I'm too grown to keep explaining myself.</p>
{lab("From my journal · Nov 12", "position:absolute; left:88px; top:440px")}
<div style="position:absolute; left:88px; top:640px; width:330px">{bd("I wrote this after the third time I said sorry for leaving a party early. I wasn't sorry. I was tired, and I had a plan for the morning.", "So this month I'm practising one short sentence: \"I'm heading out, see you soon.\" No story, no reason. It still feels strange. It's getting easier.")}</div>
{im("p6", "position:absolute; left:504px; top:640px; width:240px; height:310px", "Her photo: white hair, freckles, bills falling", "center 35%")}
''', section='Love', num='36')

# L25 quote over full-bleed photo (L)
page('L25.dc.html', 'L25 · Quote over full-bleed photo', f'''
{im("p0", "position:absolute; inset:0; width:816px; height:1056px", "Her photo: sitting on a white sports car under the moon")}
<p class="hd" style="position:absolute; left:88px; top:80px; width:560px; font-size:56px; line-height:0.92; color:#fff; {TS}">I'm not waiting for a sign anymore.</p>
<p class="lab" style="position:absolute; left:30px; top:420px; writing-mode:vertical-rl; transform:rotate(180deg); color:#fff; {TS}">From my journal · Sept 3</p>
<p class="lab" style="position:absolute; right:30px; top:420px; writing-mode:vertical-rl; color:#fff; {TS}">No. 04 · The 2027 issue</p>
''', section='Money', num='44', hc='#FFFFFF')

# L26 scattered quote on colour (G)
W = 'position:absolute; margin:0; font-size:76px; font-weight:500; letter-spacing:-0.06em; line-height:0.9'
page('L26.dc.html', 'L26 · Scattered quote on colour', f'''
<p style="{W}; left:88px; top:96px">I keep</p>
<p style="{W}; left:300px; top:196px">my circle</p>
<p style="{W}; left:150px; top:296px; color:#C2207E">small</p>
<p style="{W}; left:400px; top:396px">and my</p>
<p style="{W}; left:88px; top:496px">plans</p>
<p style="{W}; left:330px; top:596px; color:#C2207E">quiet.</p>
{im("p8", "position:absolute; left:524px; top:730px; width:220px; height:250px", "Her photo: black bob, pink fluffy coat", "center top")}
{lab("Note to self · Oct 2", "position:absolute; left:88px; top:760px")}
''', bg='{{accent}}', section='Love', num='38', accent=ACC['mint'])

# L27 what's in my bag (P)
items = [("Lip liner","The brown one, always."),("Paper planner","Week on one page."),("Gym card","Used it twice this week."),("Pink glasses","A dare that stayed."),
         ("Hand cream","Vanilla, nothing fancy."),("Book","Half read, on purpose."),("Hair clip","For the 3pm reset."),("Notes","My 2027 list, folded.")]
lst = ''.join(f'<div style="display:flex; gap:12px; border-top:1px solid #0D0D0D; padding-top:8px"><p style="{PT}; color:#C2207E; width:22px">{i+1:02d}</p><div><p style="{PT}">{a}</p><p class="bd" style="margin:2px 0 0; text-align:left">{b}</p></div></div>' for i,(a,b) in enumerate(items))
page('L27.dc.html', "L27 · What's in my bag", f'''
<div style="position:absolute; left:88px; top:88px; width:236px; display:flex; flex-direction:column; gap:14px">{lst}</div>
{im("p11", "position:absolute; left:356px; top:88px; width:388px; height:700px", "Her photo: pink sunglasses, pink gloves", "center top")}
<p class="hd" style="position:absolute; left:88px; top:840px; width:656px; font-size:64px; line-height:0.9">What's in my bag.</p>
''', section='Lifestyle', num='58')

# L28 my 2027 list
L = ["Book the Paris trip","Save a little every payday","Learn to swim properly","Gym three times a week","Read 12 books","Host one dinner a month",
     "Get that facial","Ask about the next level at work","Phone off after 10pm","Learn French basics","Take myself on a date"]
rows = ''.join(f'<div style="display:flex; gap:14px; align-items:baseline; border-top:1px solid #0D0D0D; padding:12px 0 12px"><p style="{PT}; color:#C2207E; width:22px">{i+1:02d}</p><p style="{PT}">{t}</p></div>' for i,t in enumerate(L))
page('L28.dc.html', 'L28 · My 2027 list', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:656px; font-size:96px; line-height:0.88">My 2027 list.</p>
{im("p15", "position:absolute; left:88px; top:250px; width:270px; height:350px", "Her photo: cash in pink clouds")}
<p class="hd" style="position:absolute; left:88px; top:630px; width:270px; {DK}">Eleven things. No deadlines, just a direction.</p>
<div style="position:absolute; left:396px; top:250px; width:348px">{rows}</div>
''', section='My 2027', num='04')

# L29 top five with photos
five = [("p1","The ring I'm saving for","A little every payday, in its own account."),("p16","Nights out that end early","Dance, laugh, home by one."),
        ("p9","Glitter on a Tuesday","No occasion needed."),("p14","My painted portrait","A gift to myself in October."),("p13","The pink notes","Cash envelopes, but cute.")]
rows = ''.join(f'<div style="display:flex; gap:18px; align-items:center; border-top:1px solid #0D0D0D; padding-top:10px"><p style="{PT}; color:#C2207E; width:22px">{i+1:02d}</p>{im(k,"width:104px; height:112px",f"Her photo for item {i+1}","center 30%")}<div style="min-width:0"><p style="{PT}">{a}</p><p class="bd" style="margin:4px 0 0; text-align:left">{b}</p></div></div>' for i,(k,a,b) in enumerate(five))
page('L29.dc.html', 'L29 · Top five with photos', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:600px; font-size:64px; line-height:0.9">Five things I love right now.</p>
<div style="position:absolute; left:88px; top:250px; width:540px; display:flex; flex-direction:column; gap:14px">{rows}</div>
''', section='Favourites', num='62')

# L30 journal entry hero
page('L30.dc.html', 'L30 · Journal entry as the hero', f'''
{lab("Thursday, Nov 12", "position:absolute; left:88px; top:96px")}
<p style="position:absolute; left:88px; top:124px; {PT}">What would future you do?</p>
<p class="hd" style="position:absolute; left:88px; top:190px; width:620px; font-size:30px; line-height:1.18; letter-spacing:-0.03em">{ENTRY}</p>
{im("p9", "position:absolute; left:484px; top:520px; width:260px; height:338px", "Her photo: glitter around her eyes", "center 30%")}
{lab("Written in 4 minutes", "position:absolute; left:88px; top:952px")}
''', bg='#F6F3EE', section='Journal', num='16')

# L31 journal + pulled line + margin photo
page('L31.dc.html', 'L31 · Journal entry + pulled line', f'''
<p class="hd" style="position:absolute; left:88px; top:88px; width:470px; font-size:56px; line-height:0.92">None of that is particularly difficult.</p>
{im("p8", "position:absolute; left:600px; top:88px; width:144px; height:186px", "Her photo: black bob, pink fluffy coat", "center top")}
{lab("Journal · Sunday, Nov 15", "position:absolute; left:88px; top:350px")}
<div style="position:absolute; left:88px; top:380px; width:656px; height:600px; columns:2; column-gap:24px">{bd("Okay, honest Sunday entry. The week was fine. Not great, not bad, just full. I said I'd go to the gym three times and I went once, on Thursday, and it was the best hour of the week.", "Here's what I keep noticing: the things I put off are never the hard ones. Booking the facial is one call. The email is four lines. The gym is ten minutes away. None of that is particularly difficult. I've just been putting it off.", "So this week I'm doing the small version of each. Call on Monday at lunch. Email before I open anything else on Tuesday. Gym bag in the car the night before so there's no decision in the morning.", "I also want to write here every evening, even if it's one line. Tonight's line: I'm proud I noticed.", "Future me, if you're reading this in December, I hope the facial was worth the wait.")}</div>
''', section='Journal', num='20')

# L32 prompt + ruled answer
ans = ["Book the class, even if I'm nervous.","Stop checking my phone before 9am.","Say yes to dinner with Lena.","Save on payday, not later.","Wear the pink suit on a normal day.","Go to bed when I'm tired."]
lines = ''.join(f'<p class="hd" style="border-bottom:1px solid #0D0D0D; padding:14px 0 8px; {DK}">{a}</p>' for a in ans)
page('L32.dc.html', 'L32 · Prompt + ruled answer', f'''
<p class="hd" style="position:absolute; left:88px; top:88px; width:480px; font-size:72px; line-height:0.88">What would future you do?</p>
{im("p10", "position:absolute; left:600px; top:96px; width:144px; height:186px", "Her photo: a pink suit in a vault", "center top")}
<div style="position:absolute; left:88px; top:420px; width:656px">{lines}</div>
{lab("My answers · Nov 20", "position:absolute; left:88px; top:744px")}
''', section='Journal', num='24')

# L33 funny text exchanges (screenshot slots)
def bubble(t, me):
    st = 'align-self:flex-end; background:#0D0D0D; color:#fff' if me else 'align-self:flex-start; background:#F0EEEA; color:#0D0D0D'
    return f'<p style="margin:0; max-width:150px; padding:8px 11px; border-radius:15px; font-size:12px; line-height:1.3; {st}">{t}</p>'
chats = [([("are you awake",0),("no",1),("ok so hypothetically",0),("absolutely not",1),("you don't even know what it is",0)],"Exhibit A: 2am, as usual."),
         ([("I booked it",1),("booked WHAT",0),("Bangkok. you and me. March.",1),("screaming",0)],"Exhibit B: the trip."),
         ([("what do I wear tonight",0),("the green one",1),("I don't own a green one",0),("you do now, check your door",1)],"Exhibit C: why she's the best.")]
slots = ''.join(f'<div style="display:flex; flex-direction:column; gap:10px"><div style="height:420px; box-sizing:border-box; border:1.5px solid #0D0D0D; border-radius:22px; background:#fff; padding:28px 12px; display:flex; flex-direction:column; gap:8px">{"".join(bubble(t,m) for t,m in c)}</div><p style="{PT}">{cap}</p></div>' for c,cap in chats)
page('L33.dc.html', 'L33 · Funny text exchanges', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:620px; font-size:72px; line-height:0.88">Funny text exchanges.</p>
<div style="position:absolute; left:88px; top:300px; width:656px; display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:28px">{slots}</div>
<p class="hd" style="position:absolute; left:88px; top:840px; width:460px; {DK}">You two, unfiltered. Straight from the group chat.</p>
''', section='Friends', issue=GIFT, num='10')

# L34 her best outfits
looks = [("oprint","Look 01","The birthday dinner","Her photo: a printed shirt on yellow"),("oknit","Look 02","Gallery Sunday","Her photo: a green knit on pink"),("p7","Look 03","New Year's, the coat","Her photo: a green leather coat")]
cells = ''.join(f'<div style="display:flex; flex-direction:column; gap:8px">{im(k,"width:202px; height:470px",a,"center top")}{lab(l)}<p style="{PT}">{t}</p></div>' for k,l,t,a in looks)
page('L34.dc.html', 'L34 · Her best outfits', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:656px; font-size:72px; line-height:0.88">Her best outfits.</p>
<div style="position:absolute; left:88px; top:200px; width:656px; display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:24px">{cells}</div>
<p class="hd" style="position:absolute; left:88px; top:820px; width:480px; {DK}">Ranked by me, approved by nobody. She'd wear all three again tomorrow.</p>
''', section='Style', issue=GIFT, num='14')

# L35 fun night in Bangkok
page('L35.dc.html', 'L35 · Fun night in Bangkok', f'''
{im("p16", "position:absolute; left:0; top:0; width:816px; height:520px", "Her photo: mirrors and glitter at a party")}
<p class="hd" style="position:absolute; left:88px; top:552px; width:656px; font-size:80px; line-height:0.88">Fun night in Bangkok.</p>
<div style="position:absolute; left:88px; top:740px; width:330px">{bd("We said one drink. We said home by midnight. Then the band started and Maya learned every word of a song in Thai in one chorus.", "The taxi driver still has our playlist. We still have the sparkly top, the photo and the story.")}</div>
{lab("March 14 · 1am", "position:absolute; left:88px; top:950px")}
{im("dance", "position:absolute; left:460px; top:740px; width:130px; height:176px", "Her photo: dancing in a sequin dress", "center 30%")}
{im("friends", "position:absolute; left:614px; top:740px; width:130px; height:176px", "Her photo: friends laughing at the party")}
''', section='Trips', issue=GIFT, num='18', hc='#FFFFFF', fc='#0D0D0D')

# L36 a letter to her
page('L36.dc.html', 'L36 · A letter to her', f'''
<p class="hd" style="position:absolute; left:88px; top:96px; width:440px; font-size:64px; line-height:0.9">Dear Maya,</p>
<div style="position:absolute; left:552px; top:96px; padding:8px; background:#fff">{im("blow", "width:176px; height:390px", "Her photo: blowing out birthday candles", "center top")}</div>
<div style="position:absolute; left:88px; top:220px; width:420px">
<p class="bd" style="font-size:13px; text-align:left">Thirty. I keep saying it out loud to see if it sounds real. It doesn't, because in my head you're still the girl who showed up to my door with two coffees and a plan.</p>
<p class="bd" style="font-size:13px; text-align:left">You taught me that you can just book the trip. That you can leave the party when you're done. That a Tuesday can be a reason to dress up.</p>
<p class="bd" style="font-size:13px; text-align:left">This issue is every photo I could find and every text I was too embarrassed to delete. Read it when you need a reminder of who you are, and who you're building.</p>
<p class="bd" style="font-size:13px; text-align:left">Happy birthday. Same time next year, wherever we are.</p>
</div>
<p class="hd" style="position:absolute; left:88px; top:540px; width:420px; {DK}">Love you, always.<br>Jo</p>
''', bg='#F6F3EE', section='A letter', issue=GIFT, num='38')

# L37 birthday opener
page('L37.dc.html', 'L37 · Birthday opener', f'''
<p class="hd" style="position:absolute; left:76px; top:70px; font-size:330px; line-height:0.8">30</p>
<p class="hd" style="position:absolute; left:88px; top:400px; width:420px; font-size:72px; line-height:0.88">Happy birthday, Maya.</p>
<p class="hd" style="position:absolute; left:88px; top:640px; width:400px; {DK}">Thirty years of you, in one issue.</p>
<div style="position:absolute; left:536px; top:96px; padding:8px; background:#fff">{im("candles", "width:192px; height:606px", "Her photo: birthday candles and confetti cake")}</div>
''', bg='{{accent}}', section='Birthday', issue=GIFT, num='02', accent=ACC['peach'])

# L38 ruled word stack (Z)
words = ["And","it's","finally","my","year."]
stack = ''.join(f'<div style="align-self:flex-start; border:1.5px solid #0D0D0D; padding:6px 22px 14px"><p class="hd" style="font-size:120px; line-height:0.9">{w}</p></div>' for w in words)
page('L38.dc.html', 'L38 · Ruled word stack', f'''
<div style="position:absolute; left:88px; top:80px; display:flex; flex-direction:column; gap:12px">{stack}</div>
{im("p12", "position:absolute; left:520px; top:540px; width:224px; height:290px", "Her photo: lying on cash in a white jacket and pearls", "center 30%")}
<p style="position:absolute; left:88px; top:900px; width:440px; {PT}">Last page of No. 04. See you in the next one.</p>
''', section='The end', num='78')

# L39 recap notes (X)
notes = [("Did","Booked the facial. Went to the gym 9 times."),("Loved","Sunday walks and the pink suit."),("Learned","Small and boring works."),("Next","Ask about the next level at work.")]
cards = ''.join(f'<div style="background:#fff; padding:16px; height:150px; box-sizing:border-box; box-shadow:0 1px 3px rgba(0,0,0,0.12)">{lab(a)}<p style="{PT}; margin-top:12px">{b}</p></div>' for a,b in notes)
page('L39.dc.html', 'L39 · Recap notes', f'''
{im("p3", "position:absolute; left:88px; top:88px; width:300px; height:400px", "Her photo: crown and pearls", "center 35%")}
<div style="position:absolute; left:420px; top:88px; width:324px; display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:16px">{cards}</div>
<p class="hd" style="position:absolute; left:76px; top:640px; font-size:260px; line-height:0.8">recap</p>
{lab("November, in four notes", "position:absolute; left:88px; top:880px")}
''', bg='#F6F3EE', section='Recap', num='76')

# L40 back cover
page('L40.dc.html', 'L40 · Back cover', f'''
{im("p2", "position:absolute; left:0; top:0; width:816px; height:560px", "Cash above the clouds", "center 40%")}
{logo(style="position:absolute; left:88px; top:610px; height:150px; width:auto")}
<div style="position:absolute; left:340px; top:616px; width:404px; display:flex; flex-direction:column; gap:12px">
  <p class="hd" style="font-size:26px; line-height:1.12; letter-spacing:-0.03em">Make your own issue.</p>
  <p class="bd" style="font-size:13px; text-align:left">Your photos and your words, laid out like this.</p>
  {lab("issue11.app")}
</div>
{lab("No. 04 · December 2026", "position:absolute; left:88px; top:960px")}
''', furniture=False)
print('ok')
