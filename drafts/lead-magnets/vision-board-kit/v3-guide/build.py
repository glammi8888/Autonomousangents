# Vision Board Kit v3: writes page-01..10.html and kit.html. Copy lives here.
def head(l): return f'<div class="label bar top"><span>ISSUE11 / {l}</span><span>Vision board kit / 2027</span></div>'
def foot(t,n): return f'<div class="label bar ft"><span>{t}</span><span>{n:02}</span></div>'
P=[]
# 1 cover
P.append('''<div class="page cov"><div class=bg></div><div class=sh></div><img class=logo src=img/logo-pink.png>
<div class=b><h1>The 2027<br>vision board kit.</h1><p>Cut it up, stick it on your wall, and pick one thing to do this week.</p><div class="label bar"><span>Free / 10 pages to print</span><span>issue11.app</span></div></div></div>''')
# 2 how to
steps=[("Print the pages you want.","US Letter, 100%. Normal paper is fine."),("Pick a board.","Page 3 has nine boxes. Page 4 has one big one."),("Cut out what feels like you.","Pictures and words. Skip the rest."),("Add your own photos.","Pinterest saves too. They print well 4 to a page."),("Do page 9 before you put the scissors away.","It’s the page that gets you off the couch.")]
cont=[("03","Nine boxes"),("04","One big picture"),("05","Pictures: money"),("06","Pictures: glow up"),("07","Pictures: everything else"),("08","Words to cut out"),("09","What to do on Tuesday"),("10","Your board as a magazine")]
P.append(f'''<div class="page pad how">{head("Start here")}<div class=g><div class=ph style="background-image:url(img/write.jpg);background-position:50% 30%"></div><div><h1>Grab some scissors.</h1><p class=big>Most vision boards look great in January and end up behind the door by March. In this one you also pick one small thing to do for each picture.</p></div></div>
<div class=g2><ol>{"".join(f"<li><b>{i+1}</b><div><h3>{a}</h3><p>{b}</p></div></li>" for i,(a,b) in enumerate(steps))}</ol><div class=toc><div class=label>What’s inside</div>{"".join(f"<div class=r><span>{b}</span><span>{a}</span></div>" for a,b in cont)}</div></div>{foot("Start here",2)}</div>''')
# 3 nine boxes
def mini(c,items): return f'<div class=mw><div class="mini {c}">'+"".join(f'<i style="background-image:url(img/{x}.jpg);background-position:{y}"></i>' if x else f'<i class=w>{y}</i>' for x,y in items)+'</div><div class=label>Like this</div></div>'
lab=["Body","Money","Home","Love","","Work","Style","Travel","Rest"]
P.append(f'''<div class="page pad brd">{head("The board")}<div class=hd><div><h1>Nine boxes.</h1><p class=big>One picture for each part of your life. Your word for the year goes in the middle.</p></div>{mini("m9",[("gym","50% 12%"),("bags","50% 50%"),("closet","50% 50%"),("family","50% 40%"),("","yes"),("founder","70% 30%"),("rollers","60% 25%"),("jet","70% 20%"),("window","50% 30%")])}</div>
<div class=nine>{"".join(f'<div class="{"mid" if not l else ""}"><span class=label>{l or "My word"}</span></div>' for l in lab)}</div>{foot("Tape, glue or washi, whatever you have",3)}</div>''')
# 4 big picture
P.append(f'''<div class="page pad brd">{head("The board")}<div class=hd><div><h1>One big picture.</h1><p class=big>Put the thing you want most in the big box, then fill in around it.</p></div>{mini("mb",[("jet","60% 20%"),("corridor","50% 40%"),("champagne","60% 45%"),("closet","50% 50%"),("friends","30% 55%"),("walk","50% 50%")])}</div>
<div class=bigb><div class=a><span class=label>The one I want most</span></div><div></div><div></div><div></div><div></div><div></div></div><div class=three><span class=label>Three words for my year</span><i></i><i></i><i></i></div>{foot("Big dreams get the big box",4)}</div>''')
# 5-7 packs: big, land, land, land, slim, slim
packs=[("Money.","For the year you stop checking your balance before brunch.",[("sofa","50% 20%","Nowhere to be until noon."),("founder","50% 20%","We sold out again."),("bags","50% 10%","Rent’s paid. So is the bag."),("car","50% 50%","Yes, it’s mine."),("champagne","66% 50%","To the raise."),("ring","55% 50%","I bought it myself.")]),
("Glow up.","For the girl who’s finally booking the appointment.",[("hair","50% 60%","I went pink."),("rollers","50% 9%","Getting ready is the best part."),("pink","50% 32%","I don’t own a quiet jacket."),("coat","50% 40%","Cold night, great coat."),("red","50% 40%","Red liner on a Monday."),("shoulder","40% 0","Look at that posture.")]),
("Everything else.","Family, friends, home, trips, and mornings with no plans.",[("family","36% 50%","My favorite person."),("friends","50% 66%","We asked for this."),("closet","50% 55%","A whole room for my clothes."),("walk","50% 0","First day at the new job."),("corridor","50% 50%","Two nights away."),("window","40% 40%","No alarm.")])]
for n,(t,s,ph) in enumerate(packs,5):
    f=[f'<figure class="p{i}"><div class=cut style="background-image:url(img/{a}.jpg);background-position:{b}"></div><figcaption>{c}</figcaption></figure>' for i,(a,b,c) in enumerate(ph)]
    P.append(f'''<div class="page pad pack">{head("Pictures to cut out")}<div class=ph1><h1>{t}</h1><p class=big>{s}</p></div><div class=cols><div>{f[0]}<div class=two>{f[4]}{f[5]}</div></div><div>{f[1]}{f[2]}{f[3]}</div></div>{foot("Cut on the dotted lines",n)}</div>''')
# 8 words
W=[("When I’m dreaming",[("2027","xl k"),("I have big plans.","l"),("Dream life is on its way","m p"),("I am my own dream girl","m"),("Travel","l p"),("Home","l"),("Love","l k"),("Passport","m"),("2027 is the year I lifemaxx","m p")]),
("When I’m doing it",[("Lock in","xl p"),("My building era","l"),("I’m the girl who always makes it work","m k"),("Savings","m"),("Healthy","l"),("Protect my peace","m p"),("Rest","l"),("I’m the art director of my life.","m"),("Yes","l k"),("Friends","m")]),
("When it happens",[("It all worked out","xl"),("Glow up","xl k"),("Soft life","xl p"),("I wake up to money","m"),("Same girl, bigger dreams","m p"),("I am iconic","m"),("New chapter","l"),("My nervous system is calm","m k"),("Main character energy","m"),("My era","l p")])]
P.append(f'''<div class="page pad wd">{head("Words to cut out")}<div class=ph1><h1>Words.</h1><p class=big>Cut out the ones you’d actually say out loud.</p></div>'''+"".join(f'<div class=sec><div class=label>{a}</div><div class=chips>'+"".join(f'<span class="{c}">{w}</span>' for w,c in ws)+'</div></div>' for a,ws in W)+foot("Cut on the dotted lines",8)+'</div>')
# 9 tuesday
P.append(f'''<div class="page pad tue">{head("Next steps")}<h1>What does it look<br>like on Tuesday?</h1><div class=s>
<div><div class=ph style="background-image:url(img/wish.jpg);background-position:0 0"></div><div class=label>01 / The picture</div><h2>I feel strong again.</h2><p>She saved it because she remembers feeling like that.</p></div>
<div><div class=ph style="background-image:url(img/monday.jpg);background-position:0 100%"></div><div class=label>02 / Tuesday, 6am</div><h2>Pack the bag.</h2><p>Socks, headphones, and a matcha so there’s a reason to leave the house.</p></div>
<div><div class=ph style="background-image:url(img/gym.jpg);background-position:0 5%"></div><div class=label>03 / Tuesday, 7am</div><h2>Go to the gym.</h2><p>She only stayed 30 minutes. It still counts.</p></div></div>
<div class=you><div class=tape><div class=label>Your picture here</div></div><div><h2>Your turn.</h2><div class=label>I want to feel</div><div class=ln></div><div class=label>One small thing I can do</div><div class=ln></div><div class=label>The day I’ll do it</div><div class=d>{"".join(f"<span>{d}</span>" for d in "Mon Tue Wed Thu Fri Sat Sun".split())}</div></div></div>{foot("Print one for every picture",9)}</div>''')
# 10 back
P.append(f'''<div class="page pad bk">{head("Your board as a magazine")}<div class=mag><div class=mc><img src=img/logo-white.png><div class=mt><span class=label>The Tuesday issue</span><h2>I feel<br>strong<br>again.</h2><p>Six weeks of 30-minute mornings</p></div></div></div>
<h1>Want to see yours as a magazine?</h1><div class=bb><p class=big>ISSUE11 is an iPhone app. You add your vision board, do one small thing at a time, and it turns into a magazine about your life.</p><div><p class=big>It’s coming soon to the App Store.</p><a href="https://issue11.app/?utm_source=vision-board-kit&utm_medium=pdf">Get on the guest list at issue11.app</a></div></div>{foot("issue11.app",10)}</div>''')
H='<!doctype html><meta charset=utf-8><title>The 2027 Vision Board Kit, ISSUE11</title><link rel=stylesheet href=base.css>'
open('kit.html','w').write(H+"".join(P))
