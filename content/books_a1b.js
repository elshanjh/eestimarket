// Book-based additions, Tere! chapters 11–20 (+ E nagu Eesti, Teach Yourself)
X("a1-11", {
src:["Tere! ch. 11","E nagu Eesti pp. 20–24","Teach Yourself unit 3"],
vocabAdd:[
["kassa","ticket office, till","kassa, kassa, kassat","Pileteid müüakse kassas.","Tickets are sold at the ticket office."],
["täispilet","full-price ticket","täispilet, -pileti, -piletit","Palun üks täispilet Tartusse.","One full ticket to Tartu, please."],
["sooduspilet","discount ticket","sooduspilet, -pileti, -piletit","Üliõpilastele on sooduspilet.","Students get a discount ticket."],
["pensionär","pensioner","pensionär, pensionäri, pensionäri",null,null],
["eelkooliealine","pre-school child","",
"Eelkooliealine laps sõidab tasuta.","A pre-school child travels free."],
["sularaha","cash","sularaha, -raha, -raha","Meil saab maksta ainult sularahas.","You can only pay cash here."],
["kokku","in total; together","","Kokku kaksteist eurot.","Twelve euros in total."],
["lähim","nearest","lähim, lähima, lähimat","Millal läheb lähim buss?","When does the next (nearest) bus go?"],
["järgmine","next","järgmine, järgmise, järgmist","Järgmine buss väljub kell 16.35.","The next bus leaves at 16:35."],
["välja müüdud","sold out","","Piletid on välja müüdud.","Tickets are sold out."],
["autojuht","driver","autojuht, -juhi, -juhti",null,null],
["siit / sinna","from here / to there","","Kui kaua siit Pärnusse sõita on?","How long is it from here to Pärnu?"]
],
phrasesAdd:[["Kas Tartusse on pileteid?","Are there tickets to Tartu?"],["Kas kaardiga saab maksta? — Ei saa.","Can I pay by card? — No."],["Nii kallis pilet!","Such an expensive ticket!"],["See buss täna ei välju.","This bus doesn't leave today."],["Aitäh info eest!","Thanks for the info!"],["16.35 Pärnu, üks üliõpilane, palun.","16:35 to Pärnu, one student, please. (ticket-office shorthand)"]],
grammarAdd:[{id:"towns", title:"To Pärnu = Pärnusse, to Narva = Narva (town names)", body:`
<p>Town names take <b>kuhu?</b> forms you mostly have to learn. The book's list:</p>
<table><tr><th>-sse</th><th>short (stem change)</th><th>-le</th></tr>
<tr><td>Tartu<b>sse</b>, Pärnu<b>sse</b>, Viljandi<b>sse</b>, Paide<b>sse</b>, Tallinna<b>sse</b></td><td>Kuressaar<b>de</b>, Rakver<b>re</b>, Haapsal<b>lu</b>, Narva, Valka</td><td>Jõgeva<b>le</b>, Kohtla-Järve<b>le</b>, Saaremaa<b>le</b>, Hiiumaa<b>le</b>, Sillamäe<b>le</b></td></tr></table>
<p>From there: <i>Tartu<b>st</b>, Narva<b>st</b>, Saaremaa<b>lt</b>, Sillamäe<b>lt</b></i>. At someone's: <b>juurde</b> (to) · <b>juures</b> (at) · <b>juurest</b> (from): <i>Ma tulen arsti juurest.</i></p>`,
drills:[["Palun üks pilet ___. (Pärnu)","Pärnusse","-sse","One ticket to Pärnu, please."],["Millal läheb buss ___? (Haapsalu)","Haapsallu","short form","When does the bus to Haapsalu go?"],["Me sõidame ___. (Saaremaa)","Saaremaale","-le","We're driving to Saaremaa."],["Ma tulen just arsti ___.","juurest","juurest = from","I'm just coming from the doctor's."],["Buss ___ hilineb. (from Narva)","Narvast","-st","The bus from Narva is late."],["Ta sõitis ___. (Rakvere)","Rakverre","short form","She went to Rakvere."]]}],
qw:[["Buss väljub *kell 16.35*.","Mis kell buss väljub?",["Kust buss väljub?","Kuhu buss sõidab?"]],
["Täispilet maksab *kaheksa eurot*.","Kui palju täispilet maksab?",["Kus täispilet on?","Kellele on täispilet?"]],
["Buss väljub *kolmandalt platvormilt*.","Kust buss väljub?",["Kuhu buss läheb?","Millal buss väljub?"]],
["Ma tulen *töölt*.","Kust sa tuled?",["Kuhu sa lähed?","Kus sa oled?"]]],
reply:[["Kas kaardiga saab maksta?",["Kahjuks ei saa, ainult sularahas.","Jah, kaart on siin.","Kaardiga sõidan."],0],["Kas Tartusse on veel pileteid?",["Kahjuks on kõik välja müüdud.","Tartu on suur linn.","Ma sõidan Tartusse."],0],["Mis kell läheb järgmine buss Narva?",["Kell 14.20.","Narvas.","Narvast."],0]],
tf:[["Eelkooliealine laps maksab täispileti.",false,"In the book's dialogue the pre-school child travels free (tasuta)."],["Üliõpilane saab sooduspileti.",true,"Students get a discount ticket."]],
odd:[[["rong","buss","tramm","pilet"],3,"pilet is not a vehicle"]],
tr:[["Ma olen tööl. (→ coming from there)","Ma tulen töölt.","-l → -lt","I'm coming from work."],["Ma olen poes. (→ coming from there)","Ma tulen poest.","-s → -st","I'm coming from the shop."],["Ma lähen arsti juurde. (→ coming back)","Ma tulen arsti juurest.","juurde → juurest","I'm coming from the doctor's."]],
talk:[["Osta piletiautomaadi asemel kassast pilet Tartusse.","Tere! Palun üks täispilet Tartusse, kell 15.00. Kas kaardiga saab maksta?"],["Küsi, millal läheb järgmine buss Pärnusse.","Vabandage, millal läheb järgmine buss Pärnusse?"],["Kust sa praegu tuled?","Ma tulen praegu töölt / poest."]],
read:{title:"Bussijaamas", text:"Ivo on bussijuht. Ta sõidab iga päev Tallinnast Pärnusse ja tagasi. Täna on tema bussis palju inimesi. Mart on üliõpilane, tal on sooduspilet. Vanaema Linda on pensionär ja tal on ka sooduspilet. Linda lapselaps Raul on viieaastane — eelkooliealine laps sõidab tasuta. Buss väljub kolmandalt platvormilt kell 16.35.",
en:"Ivo is a bus driver. He drives every day from Tallinn to Pärnu and back. Today there are many people on his bus. Mart is a university student; he has a discount ticket. Grandma Linda is a pensioner and she also has a discount ticket. Linda's grandson Raul is five — a pre-school child travels free. The bus leaves from platform three at 16:35.",
qs:[["Where does Ivo drive?",["Tallinn–Pärnu","Tallinn–Tartu","Pärnu–Narva"],0],["Who travels free?",["Raul","Linda","Mart"],0],["Which platform?",["third","first","fifth"],0]]}
});

X("a1-12", {
src:["Tere! ch. 12","E nagu Eesti pp. 113–120","Teach Yourself unit 3"],
vocabAdd:[
["raudteejaam","railway station","raudteejaam, -jaama, -jaama",null,null],
["bussijaam","bus station","bussijaam, -jaama, -jaama",null,null],
["peenraha","small change","peenraha, -raha, -raha","Mul ei ole peenraha.","I don't have small change."],
["võlgnema","to owe","võlgnema, võlgneda, võlgnen","Kui palju ma võlgnen?","How much do I owe?"],
["kohal","here, present (arrived)","","Takso on kohe kohal.","The taxi will be there right away."],
["nimele","in the name of","","Kelle nimele?","In whose name?"],
["täpselt","exactly","","Siin on täpselt.","Here's the exact amount."],
["kena","nice, kind","kena, kena, kena","Väga kena!","Very kind!"],
["kilomeeter","kilometre","kilomeeter, kilomeetri, kilomeetrit",null,null],
["vaba","free (not occupied)","vaba, vaba, vaba","Kas te olete vaba?","Are you free? (to a taxi driver)"]
],
phrasesAdd:[["Soovin taksot tellida.","I'd like to order a taxi."],["Kelle nimele? — Elshani nimele.","In whose name? — For Elshan."],["Takso tuleb kümne minuti pärast. Kas sobib?","The taxi will come in 10 minutes. OK?"],["Teile tuleb kollane Toyota, number 456 NGY.","A yellow Toyota, number 456 NGY, is coming for you."],["Kui palju ma võlgnen?","How much do I owe?"],["Tagasi pole vaja.","Keep the change."],["Kas teil väiksemat raha ei ole?","Don't you have smaller money?"]],
qw:[["Takso tuleb *kümne minuti pärast*.","Millal takso tuleb?",["Kuhu takso tuleb?","Mis takso tuleb?"]],
["Ma sõidan *lennujaama*.","Kuhu te sõidate?",["Kus te olete?","Kust te tulete?"]],
["Sõit maksab *15 eurot*.","Kui palju sõit maksab?",["Kui kaua sõit kestab?","Kuhu sõit on?"]]],
reply:[["Taksofirma, tere!",["Tere! Soovin taksot tellida.","Tere! Kas te olete takso?","Aitäh, head aega!"],0],["Mis aadressile?",["Punane tänav 37.","Punasel tänaval.","Punaselt tänavalt."],0],["Kui palju ma võlgnen?",["Kaksteist eurot, palun.","Teil on võlg.","Ei, aitäh."],0],["Palun, 20 eurot.",["Aitäh! Tagasi pole vaja.","Väga meeldiv!","Pole midagi."],0]],
tr:[["Sa ootad. (→ command, sa)","Oota!","I-form − n","Wait!"],["Te ootate. (→ command, te)","Oodake!","-ke/-ge","Wait!"],["Oota! (→ negative)","Ära oota!","ära + sa-command","Don't wait!"],["Oodake! (→ negative)","Ärge oodake!","ärge + -ge/-ke","Don't wait!"],["Sa lähed. (→ command)","Mine!","irregular","Go!"],["Te kirjutate. (→ command, te)","Kirjutage!","-ge","Write!"]],
order:{title:"Taxi from start to finish (order the steps)", steps:["Võta telefon ja helista taksofirmasse!","Ütle oma nimi ja aadress!","Oota, kuni takso tuleb!","Istu taksosse ja ütle, kuhu sa sõidad!","Küsi, kui palju sa võlgned!","Maksa ja ütle: \"Tagasi pole vaja!\""]},
talk:[["Helista taksofirmasse ja telli takso kella kuueks.","Tere! Soovin taksot tellida kella kuueks. Aadress on …"],["Küsi taksojuhilt hinda lennujaama.","Kui palju maksab sõit lennujaama?"],["Sa tahad, et juht sõidaks aeglasemalt. Mida sa ütled?","Palun sõitke aeglasemalt!"]]
});

X("a1-13", {
src:["Tere! ch. 13","E nagu Eesti pp. 107–113"],
vocabAdd:[
["vajutama","to press","vajutama, vajutada, vajutan","Vajutage nuppu ja võtke pilet!","Press the button and take a ticket!"],
["nupp","button","nupp, nupu, nuppu",null,null],
["keelatud","forbidden","","Läbisõit keelatud.","No through traffic."],
["lubatud","allowed","","Parkimine lubatud klientidele 30 minutit.","Parking allowed for customers for 30 minutes."],
["tasuline","paid, with a fee","tasuline, tasulise, tasulist","Parkimine on tasuline.","Parking is paid."],
["kohalik elanik","local resident","","Välja arvatud kohalik elanik.","Except local residents."],
["ettevaatust","caution, careful","","Ettevaatust! Libe!","Caution! Slippery!"],
["ohtlik","dangerous","ohtlik, ohtliku, ohtlikku","Ohtlik ala!","Danger zone!"],
["uks","door","uks, ukse, ust","Uks on lahti.","The door is open."],
["parkima","to park","parkima, parkida, pargin","Kus ma saan parkida?","Where can I park?"],
["kõigepealt","first of all","","Kõigepealt pean ma poodi minema.","First I have to go to the shop."],
["seejärel","after that","",null,null],
["õnneks","luckily","",null,null],
["proovima","to try","proovima, proovida, proovin",null,null]
],
phrasesAdd:[["Tõmmake! / Lükake!","Pull! / Push!"],["Sisse / Välja","Entrance / Exit"],["Lõuna 12–13","Lunch break 12–1"],["Maksmine kassas","Pay at the till"],["Parkimine tasuta","Free parking"],["Hoia vahet!","Keep your distance!"]],
signs:[["Tõmmake","Pull"],["Lükake","Push"],["Avatud","Open"],["Suletud","Closed"],["Sissepääs","Entrance"],["Väljapääs","Exit"],["Läbisõit keelatud","No through traffic"],["Parkimine tasuline","Paid parking"],["Ettevaatust!","Caution!"],["Ohtlik ala","Danger zone"],["Lõuna 12–13","Lunch break 12–13"],["Kaalutakse kassas","Weighed at the till"]],
reply:[["Kas pood on lahti?",["Ei, praegu on lõuna, kell üks avatakse.","Pood on suur.","Jah, ma lähen poodi."],0]],
odd:[[["avatud","lahti","suletud","sisse"],3,"the others describe open/closed"],[["tahtma","soovima","oskama","pidama"],3,"pidama takes the ma-infinitive"]],
tr:[["Ma tahan lugeda. (→ pean)","Ma pean lugema.","pidama + ma","I have to read."],["Ta peab sööma. (→ tahab)","Ta tahab süüa.","tahtma + da","He wants to eat."],["Ma lähen ujuma. (→ oskan)","Ma oskan ujuda.","oskama + da","I can swim."]],
talk:[["Mida sa pead täna tegema?","Kõigepealt pean ma tööle minema, seejärel pean poodi minema ja õhtul pean süüa tegema."],["Mida sa tahad nädalavahetusel teha?","Ma tahan puhata ja raamatut lugeda."],["Mida tähendab silt \"Lükake\"?","See tähendab, et ust tuleb lükata (push)."]]
});

X("a1-14", {
src:["Tere! ch. 14","E nagu Eesti pp. 126–133","Teach Yourself unit 8"],
vocabAdd:[
["tülitama","to bother","tülitama, tülitada, tülitan","Vabandust, et tülitan.","Sorry to bother you."],
["eksima","to be mistaken, err","eksima, eksida, eksin","Te eksisite vist numbriga.","I think you've got the wrong number."],
["juhtuma","to happen","juhtuma, juhtuda, juhtub","Mis juhtus?","What happened?"],
["kuulutus","advertisement","kuulutus, kuulutuse, kuulutust","Helistan kuulutuse peale.","I'm calling about the ad."],
["mõte","idea, thought","mõte, mõtte, mõtet","See on väga hea mõte!","That's a great idea!"],
["vist","probably, I think","",null,null],
["sellepärast","because of that","","Sellepärast ma helistasingi.","That's why I called."],
["hõivatud","busy, engaged","","Number on hetkel hõivatud.","The number is busy right now."],
["välja lülitatud","switched off","",null,null],
["hilinema","to be late","hilinema, hilineda, hilinen","Vabandust, et ma hilinesin.","Sorry I was late."]
],
phrasesAdd:[["Kas ma saaksin Toomas Kasega rääkida?","Could I speak to Toomas Kask?"],["Kas teil on hetk aega?","Do you have a moment?"],["Teid tülitab Inge Kotkas.","This is Inge Kotkas (formal, lit. 'Inge K. is bothering you')."],["Asi on selles, et …","The thing is that …"],["Kas te saate praegu rääkida? — Hästi ei saa.","Can you talk now? — Not really."],["Jään ootama.","I'll wait (for your call)."],["Aitäh, et helistasite!","Thanks for calling!"],["Number ei ole kasutusel.","The number is not in use."],["Teile vastatakse esimesel võimalusel.","You'll be answered as soon as possible."]],
reply:[["Kas ma saaksin Toomasega rääkida?",["Üks hetk, kohe kutsun.","Ma saan rääkida.","Toomas on nimi."],0],["Kas te saate praegu rääkida?",["Hästi ei saa, ma helistan tagasi.","Ma räägin eesti keelt.","Jah, ma sain."],0],["Kas Mari on kodus?",["Te eksisite vist numbriga, siin ei ole Marit.","Mari on kodu.","Ma olen Mari juures."],0],["Lähme reedel teatrisse!",["Teater on väga hea mõte!","Teater oli eile.","Ma ei läinud."],0]],
odd:[[["helistasin","vaatasin","ostsin","ostan"],3,"ostan is present, the others are past"]],
tr:[["Ma helistan. (→ past)","Ma helistasin.","-si-","I called."],["Ta vaatab filmi. (→ past)","Ta vaatas filmi.","-s","He watched a film."],["Ma maksan. (→ negative past)","Ma ei maksnud.","maksta → maksnud","I didn't pay."],["Nad ootavad. (→ negative past)","Nad ei oodanud.","oodata → oodanud","They didn't wait."],["Me õpime. (→ past)","Me õppisime.","-si-","We studied."]],
talk:[["Helista kuulutuse peale ja küsi, kas korter on veel vaba.","Tere! Helistan kuulutuse peale. Kas korter on veel vaba?"],["Sul ei ole praegu aega rääkida. Mida sa ütled?","Vabandust, ma ei saa praegu rääkida. Ma helistan sulle kohe tagasi."],["Mida sa eile tegid?","Eile ma töötasin, siis käisin poes ja õhtul vaatasin filmi."]]
});

X("a1-15", {
title:"Vaata hinda!", en:"Look at the price! (supermarket & shopping)",
src:["Tere! ch. 15 (pp. 141–149)","E nagu Eesti pp. 50–55","Teach Yourself unit 6"],
vocabAdd:[
["toidupood","grocery shop","toidupood, -poe, -poodi",null,null],
["kontrollkaal","check scale","",null,null],
["maitseained","spices","",
"Sool on seal, kus on maitseained.","The salt is where the spices are."],
["küpsised","biscuits","küpsis, küpsise, küpsist",null,null],
["karastusjook","soft drink","karastusjook, -joogi, -jooki",null,null],
["maiustused","sweets","",null,null],
["kommid","candies","komm, kommi, kommi",null,null],
["jäätis","ice cream","jäätis, jäätise, jäätist",null,null],
["konservid","canned food","konserv, konservi, konservi","Vaata, kui odavad konservid!","Look how cheap the tins are!"],
["jahu","flour","jahu, jahu, jahu",null,null],
["sool","salt","sool, soola, soola","Vabandage, kus teil sool on?","Excuse me, where's the salt?"],
["parim enne","best before","","Vaata, kas \"parim enne\" ei ole möödas.","Check whether the best-before date has passed."],
["möödas","past, over","",null,null],
["pakkumine","offer","pakkumine, pakkumise, pakkumist","Nädalalõpu pakkumine!","Weekend offer!"],
["külmkapp","fridge","külmkapp, külmkapi, külmkappi","Piim on külmkapis.","The milk is in the fridge."],
["kilogramm / gramm","kilo / gram","",
"Üks kilogramm kartuleid, palun.","A kilo of potatoes, please."]
],
phrasesAdd:[["Kaalutakse kassas.","Weighed at the till."],["Pöörduge järgmisse kassasse.","Please go to the next till."],["Palun võtke järjekorranumber.","Please take a queue number."],["Hullud päevad / Allahindlus","Crazy days / Sale"],["Mis kus on? — Kapis on …, laual on …","What's where? — In the cupboard is …, on the table is …"]],
qw:[["Sool on *seal, kus on maitseained*.","Kus sool on?",["Mis sool on?","Kui palju sool maksab?"]],["Piim maksab *üks euro*.","Kui palju piim maksab?",["Kus piim on?","Mis piim see on?"]]],
reply:[["Vabandage, kus teil köögiviljad on?",["Seal, vasakul, puuviljade kõrval.","Köögiviljad on tervislikud.","Jah, on küll."],0],["Kas teil kilekotti on vaja?",["Ei, aitäh, mul on oma kott.","Kott on kilekott.","Jah, ma olen."],0]],
odd:[[["sool","suhkur","jahu","jope"],3,"jope is clothing, the others are groceries"],[["kapis","laual","külmkapis","kapp"],3,"kapp is basic form, the others say 'where'"]],
tr:[["Ma teen süüa. (→ negative past)","Ma ei teinud süüa.","tegema → teinud","I didn't cook."],["Ta tuleb. (→ negative past)","Ta ei tulnud.","tulema → tulnud","She didn't come."],["Me sööme. (→ negative past)","Me ei söönud.","sööma → söönud","We didn't eat."],["Ma joon. (→ negative past)","Ma ei joonud.","jooma → joonud","I didn't drink."]],
talk:[["Mida sa tavaliselt poest ostad?","Ma ostan tavaliselt leiba, piima, juustu, köögivilju ja puuvilju."],["Mis sinu külmkapis praegu on?","Külmkapis on piim, juust, munad ja natuke salatit."],["Küsi poes, kus on riis.","Vabandage, kus teil riis on?"]],
read:{title:"Miina sünnipäev", text:"Täna saab Miina kolmkümmend. Hommikul läks ta toidupoodi ja ostis palju: leiba, juustu, köögivilju, puuvilju, jäätist ja kooki. Kogu päeva helistasid sõbrad ja ütlesid: \"Palju õnne!\" Miina ei jõudnud süüa teha, sest telefon helises kogu aeg. Kell kuus helises uksekell — külalised olid kohal, aga toit oli veel kottides!",
en:"Today Miina turns thirty. In the morning she went to the grocery shop and bought a lot: bread, cheese, vegetables, fruit, ice cream and cake. All day friends called and said 'Happy birthday!' Miina didn't manage to cook, because the phone was ringing all the time. At six the doorbell rang — the guests had arrived, but the food was still in the bags!",
qs:[["How old is Miina today?",["30","20","40"],0],["Why didn't she cook?",["the phone kept ringing","she was ill","she had no food"],0],["Where was the food at six?",["still in the bags","on the table","in the oven"],0]]}
});

X("a1-16", {
src:["Tere! ch. 16","E nagu Eesti pp. 61–78","Teach Yourself units 4 & 7"],
vocabAdd:[
["hapukoor","sour cream","hapukoor, -koore, -koort","Mulle maitseb hapukoor.","I like sour cream."],
["kohupiim","curd (quark)","kohupiim, -piima, -piima",null,null],
["kohuke","curd snack bar","kohuke, kohukese, kohukest",null,null],
["vahukoor","whipped cream","",null,null],
["pirukas","pie, pasty","pirukas, piruka, pirukat",null,null],
["pannkook","pancake","pannkook, -koogi, -kooki",null,null],
["kana","chicken","kana, kana, kana",null,null],
["lõhe","salmon","lõhe, lõhe, lõhet",null,null],
["kilu","sprat","kilu, kilu, kilu",null,null],
["maasikas","strawberry","maasikas, maasika, maasikat",null,null],
["mustikas","blueberry","mustikas, mustika, mustikat",null,null],
["pirn","pear","pirn, pirni, pirni","Mulle maitsevad pirnid.","I like pears."],
["kapsas","cabbage","kapsas, kapsa, kapsast",null,null],
["porgand","carrot","porgand, porgandi, porgandit",null,null],
["sibul","onion","sibul, sibula, sibulat",null,null],
["küüslauk","garlic","küüslauk, -laugu, -lauku",null,null],
["mesi","honey","mesi, mee, mett","Tee meega.","Tea with honey."],
["jalgsi / jala","on foot","","Ma käin tööl jala.","I walk to work."]
],
phrasesAdd:[["Mulle maitsevad pirnid. (plural → plural verb)","I like pears."],["Mulle üldse ei maitse õunad.","I don't like apples at all."],["Vesi gaasiga või gaasita?","Sparkling or still water?"],["Kallis! Mine palun poodi ja osta …","Darling! Please go to the shop and buy …"]],
qw:[["Ma käin tööl *bussiga*.","Millega sa tööl käid?",["Kellega sa tööl käid?","Kus sa tööl käid?"]],["Ma lähen kinno *sõbraga*.","Kellega sa kinno lähed?",["Millega sa kinno lähed?","Kuhu sa lähed?"]],["Ma joon kohvi *piimaga*.","Millega sa kohvi jood?",["Kellega sa kohvi jood?","Kus sa kohvi jood?"]]],
reply:[["Kas sa võtad kohvi suhkruga?",["Ei, ilma suhkruta, aitäh.","Jah, suhkur.","Kohv on kuum."],0],["Mis sulle maitseb?",["Mulle maitsevad kala ja köögiviljad.","Mulle maitseb kala ja köögiviljad.","Ma maitsen kala."],0]],
odd:[[["kapsas","pirn","porgand","peet"],1,"pirn is a fruit, the others are vegetables"],[["lõhe","kilu","räim","kana"],3,"kana is not a fish"]],
tr:[["kohv + koor (→ coffee with cream)","kohv koorega","-ga","coffee with cream"],["vesi + gaas (→ still water)","vesi gaasita","-ta","still water"],["Ma ei saa elada sina. (→ correct)","Ma ei saa elada sinuta.","-ta","I can't live without you."]],
talk:[["Mis sulle maitseb? Mis ei maitse?","Mulle maitsevad kala ja köögiviljad. Mulle ei maitse kohupiim."],["Mida sa hommikuks sööd?","Ma söön putru ja joon teed meega."],["Millega sa tööl või koolis käid?","Ma käin tööl bussiga / jala."]],
read:{title:"Hommikusöök", text:"Imbi pere hommikusöök on alati lõbus. Abikaasa Peeter tahab kohvi koorega ja võileiba juustuga. Tütar Liisa sööb ainult jogurtit ja mustikaid. Poeg Martin joob kakaod ja sööb pannkooke moosiga. Imbi ise joob teed sidruniga. Siis lähevad kõik: Peeter sõidab tööle autoga, Liisa läheb kooli jala ja Martin sõidab ülikooli bussiga.",
en:"Imbi's family breakfast is always fun. Her husband Peeter wants coffee with cream and a cheese sandwich. Daughter Liisa eats only yoghurt and blueberries. Son Martin drinks cocoa and eats pancakes with jam. Imbi herself drinks tea with lemon. Then everyone goes: Peeter drives to work by car, Liisa walks to school and Martin takes the bus to the university.",
qs:[["How does Peeter take his coffee?",["with cream","with sugar","black"],0],["What does Liisa eat?",["yoghurt and blueberries","pancakes","a sandwich"],0],["How does Martin get to university?",["by bus","on foot","by car"],0]]}
});

X("a1-17", {
src:["Tere! ch. 17","E nagu Eesti pp. 86–90","Teach Yourself units 4 & 13"],
vocabAdd:[
["päevapakkumine","daily special","",
"Kas teil päevapakkumine ka on?","Do you have a daily special?"],
["majavein","house wine","",null,null],
["kartulisalat","potato salad","",null,null],
["seapraad","roast pork","",null,null],
["vaarikakook","raspberry cake","",null,null],
["välja tegema","to treat (pay for others)","","Ma teen täna välja!","It's on me today!"],
["eraldi","separately","","Kas maksate koos või eraldi?","Are you paying together or separately?"],
["koos","together","",null,null],
["kaasa","to take away","","Kas kaasa või siin?","Take away or eat in?"],
["tualett","toilet","tualett, tualeti, tualetti","Kus siin tualett on?","Where's the toilet here?"],
["pigem","rather","","Ma jooks pigem kohvi kui teed.","I'd rather drink coffee than tea."],
["hea meelega","gladly","","Ma joon teed hea meelega.","I'll gladly have tea."]
],
phrasesAdd:[["Kas teil vabu kohti on?","Do you have free tables?"],["Palun tooge menüü.","Please bring the menu."],["Me mõtleme veel natuke.","We're still thinking."],["Kes tellis kana?","Who ordered the chicken?"],["Kui palju meil läks?","How much did it come to?"],["Las mina jätan jootraha.","Let me leave the tip."],["Külastage meid jälle!","Visit us again!"]],
reply:[["Kas toon kohe midagi juua?",["Jah, palun kaks klaasi vett.","Jah, kohe.","Ma ei joo kunagi."],0],["Kas kaasa või siin?",["Siin, palun.","Kaasa on hea.","Ma olen siin."],0],["Kas maksate koos või eraldi?",["Koos, mina teen välja.","Eraldi on kallis.","Jah, maksame."],0],["Kes tellis seapraadi?",["Mina, aitäh!","Seapraad on maitsev.","Ta tellis."],0]],
odd:[[["eelroog","pearoog","magustoit","ettekandja"],3,"ettekandja is a person"]],
tr:[["Ma tahan puhata. (→ would)","Ma tahaks puhata.","-ks","I'd like to rest."],["Me ostame selle maja. (→ would)","Me ostaks selle maja.","-ks","We'd buy this house."],["Ma tulen, kui ma saan. (→ would)","Ma tuleks, kui ma saaks.","-ks","I'd come if I could."]],
talk:[["Telli kohvikus jook ja kook.","Palun üks kohv koorega ja vaarikakook vahukoorega."],["Küsi arvet ja maksa kaardiga.","Palun arve. Kas kaardiga saab maksta?"],["Mida sa jooks pigem — kohvi või teed?","Ma jooks pigem teed."]]
});

X("a1-18", {
src:["Tere! ch. 18","E nagu Eesti pp. 36–40","Teach Yourself unit 6"],
vocabAdd:[
["vend","brother","vend, venna, venda",null,null],
["õde","sister","õde, õe, õde",null,null],
["lapselaps","grandchild","lapselaps, -lapse, -last",null,null],
["tädipoeg / täditütar","cousin (m/f)","",null,null],
["ämm","mother-in-law","ämm, ämma, ämma",null,null],
["äi","father-in-law","äi, äia, äia",null,null],
["minia","daughter-in-law","minia, minia, miniat",null,null],
["väimees","son-in-law","",null,null],
["mõlemad","both","","Mõlemad lapsed elavad Tartus.","Both children live in Tartu."],
["lahku minema","to split up","","Nad läksid eelmisel aastal lahku.","They split up last year."],
["koristaja","cleaner","",null,null],
["politseinik","police officer","",null,null],
["nunnu","cute","","Neil on väike nunnu tütar.","They have a cute little daughter."]
],
phrasesAdd:[["Kalle naise nimi on Deivi.","Kalle's wife's name is Deivi."],["Kuidas su vend elab?","How's your brother doing?"],["Ta oli lapsena palju haige.","He was ill a lot as a child."]],
qw:[["Ta töötab *müüjana*.","Kellena ta töötab?",["Kus ta töötab?","Kellega ta töötab?"]],["Kalle naise nimi on *Deivi*.","Mis on Kalle naise nimi?",["Kes on Kalle?","Kelle naine on Deivi?"]],["Minu vend elab *Bakuus*.","Kus sinu vend elab?",["Kuhu sinu vend läheb?","Kes elab Bakuus?"]]],
reply:[["Kas sul on vendi või õdesid?",["Mul on üks vend ja kaks õde.","Mul on vend ja õde on.","Vend on mees."],0],["Liisul ja Svenil sündis tütar!",["Oi, kui tore! Palju õnne!","Kahju!","Pole viga."],0]],
odd:[[["ema","isa","vend","naaber"],3,"naaber is not a relative"]],
tr:[["Ta on õpetaja. (→ works as)","Ta töötab õpetajana.","-na","She works as a teacher."],["Kalle naine; nimi on Deivi. (→ one sentence)","Kalle naise nimi on Deivi.","genitive chain","Kalle's wife's name is Deivi."]],
talk:[["Räägi oma perest.","Minu pere on väike: mina, mu naine ja meie kass Agla. Minu vanemad elavad Aserbaidžaanis."],["Kellena sa töötad?","Ma töötan turundusspetsialistina."],["Kes sinu sugulastest elab kõige kaugemal?","Minu sugulased elavad Aserbaidžaanis."]]
});

X("a1-19", {
src:["Tere! ch. 19","E nagu Eesti pp. 14–19, 100–106","Teach Yourself unit 11"],
vocabAdd:[
["trükitähed","block capitals","trükitäht, -tähe, -tähte","Täitke trükitähtedega!","Fill in in block capitals!"],
["tähthaaval","letter by letter","","Palun öelge oma nimi tähthaaval.","Please spell your name."],
["sugu","sex, gender (on forms)","sugu, soo, sugu",null,null],
["postiindeks","postcode","",null,null],
["maakond","county","maakond, maakonna, maakonda",null,null],
["vald","rural municipality","vald, valla, valda",null,null],
["kontaktisik","contact person","",null,null],
["perekonnaseis","marital status","",null,null],
["haridus","education","haridus, hariduse, haridust",null,null],
["pangakonto","bank account","",null,null],
["kuupäev","date","kuupäev, -päeva, -päeva",null,null],
["vabaabielus","in a civil partnership","",null,null],
["lahutatud","divorced","",null,null],
["ät","@ (at sign)","","elshan ät mail punkt ee","elshan@mail.ee"]
],
phrasesAdd:[["Palun öelge tähthaaval: J nagu Jaan, A nagu Ants …","Please spell it: J as in Jaan, A as in Ants …"],["Palun korrake!","Please repeat!"],["Pidin teile tagasi helistama.","I was supposed to call you back."],["Kohe räägin teiega edasi.","I'll be right with you."]],
form:{title:"Fill in the form (in capitals!)", fields:[["Eesnimi","first name"],["Perekonnanimi","surname"],["Sünniaeg","date of birth"],["Sünnikoht","place of birth"],["Kodakondsus","citizenship"],["Postiaadress","postal address"],["Postiindeks","postcode"],["E-post","e-mail"],["Amet","occupation"],["Perekonnaseis","marital status"],["Kuupäev","date"],["Allkiri","signature"]]},
match:[["sünni","aeg"],["isiku","kood"],["posti","indeks"],["panga","konto"],["perekonna","seis"],["kontakt","isik"]],
scramble:["maja","kodakondsus","haridus","allkiri","postiindeks"],
reply:[["Teie nimi, palun?",["Elshan. E nagu Eesti, L nagu Liis …","Minu nimi on hea.","Jah, palun."],0],["Mis on teie perekonnaseis?",["Abielus.","Eesti.","Kõrgharidus."],0],["Mis haridus teil on?",["Kõrgharidus.","Abielus.","Tallinnas."],0]],
talk:[["Öelge oma nimi tähthaaval.","E nagu Eesti, L nagu Liis, S nagu Sass, H nagu Hans, A nagu Ants, N nagu Nora."],["Mis on teie e-posti aadress?","… ät gmail punkt com"],["Mis on teie perekonnaseis?","Ma olen abielus."]]
});

X("a1-20", {
src:["Tere! ch. 20","E nagu Eesti pp. 30–32, 40–45","Teach Yourself unit 13"],
vocabAdd:[
["jõululaupäev","Christmas Eve","",null,null],
["emadepäev","Mother's Day","",null,null],
["sõbrapäev","Valentine's/Friendship Day (14.02)","",null,null],
["Kivi kotti!","Good luck! (lit. a stone in the bag)","",null,null],
["pöialt hoidma","to keep fingers crossed","","Hoian sulle pöialt!","I'll keep my fingers crossed for you!"],
["tervitama","to greet, say hi","tervitama, tervitada, tervitan","Tervitage Antonit! — Tervitan kindlasti.","Say hi to Anton! — I will."],
["armas","dear, sweet","armas, armsa, armsat","Aitäh, armsad sõbrad!","Thanks, dear friends!"],
["edu","success","edu, edu, edu","Soovin sulle edu!","I wish you success!"],
["kelleks?","(to become) what?","","Kelleks sa tahtsid lapsena saada?","What did you want to be as a child?"]
],
phrasesAdd:[["Head uut aastat! — Sulle ka!","Happy New Year! — You too!"],["Häid jõule!","Merry Christmas!"],["Head iseseisvuspäeva! (24.02)","Happy Independence Day!"],["Ilusat jaanipäeva!","Happy Midsummer!"],["Palju õnne sünnipäevaks!","Happy birthday!"],["Tere tulemast!","Welcome!"]],
reply:[["Kivi kotti!",["Aitäh!","Sulle ka!","Kivi on kotis."],0],["Tervitage Antonit!",["Tervitan kindlasti!","Tere, Anton!","Pole viga."],0],["Häid pühi!",["Aitäh, teile ka!","Pühad on detsembris.","Head isu!"],0],["Mul on homme eksam.",["Hoian sulle pöialt!","Head uut aastat!","Väga meeldiv!"],0]],
odd:[[["jõulud","jaanipäev","uusaasta","sünnipäev"],3,"birthday is personal, the others are public holidays"]],
tr:[["Pood on lahti kella seitse. (→ until)","Pood on lahti kella seitsmeni.","-ni","The shop is open until seven."],["Ma töötan esmaspäev … reede. (from … to)","Ma töötan esmaspäevast reedeni.","-st … -ni","I work Monday to Friday."],["Ma pean tööl olema kell kaheksa. (→ by)","Ma pean kella kaheksaks tööl olema.","-ks","I have to be at work by eight."]],
talk:[["Mida sa ütled sõbrale sünnipäeval?","Palju õnne sünnipäevaks! Soovin sulle palju tervist ja edu!"],["Mis on sinu lemmikpüha ja miks?","Mulle meeldib uusaasta, sest siis on terve pere koos."],["Kelleks sa tahtsid lapsena saada?","Lapsena tahtsin ma saada …ks."]]
});
