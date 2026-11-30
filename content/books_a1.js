// Book-based additions for A1 units. X(id, {...}) merges into the unit.
// qw: [sentence with *asked part*, correct question, [wrong questions]]   (Tere!: "Esitage paksus kirjas oleva sõna kohta küsimus")
// reply: [what you hear, [options], correctIndex]                      (Tere!/E nagu Eesti: choose the right reply)
// odd: [[4 words], indexOfOddOne, why]                                   (E nagu Eesti: odd one out)
// tr: [source sentence, target answer(s) "|", instruction, english]      (transformation drills)
// talk: [question, sample answer]                                        (speaking prompts from the books)
// read: {title, text, en?, qs:[[q, options, correct]]}                   (short reading texts modelled on the books)
X("a1-01", {
src:["Tere! ch. 1","E nagu Eesti pp. 2–13","Teach Yourself unit 1"],
vocabAdd:[
["tervist","hi (also: bless you!)","","Tervist! Kuidas läheb?","Hi! How's it going?"],
["nägemiseni","see you","","Nägemiseni! Homme näeme.","See you! See you tomorrow."],
["kohtumiseni","see you (until we meet)","","Kohtumiseni reedel!","See you on Friday!"],
["kõike head","all the best","","Kõike head ja nägemist!","All the best and bye!"],
["head päeva","have a nice day","","Aitäh ja head päeva!","Thanks and have a nice day!"],
["head õhtut","have a nice evening","","Head õhtut!","Have a nice evening!"],
["sekretär","secretary","sekretär, sekretäri, sekretäri","Ta on sekretär.","She's a secretary."],
["kuulama","to listen","kuulama, kuulata, kuulan","Kuulake ja korrake!","Listen and repeat!"],
["tõesti","really","","Kas tõesti?","Really?"],
["sündima","to be born","sündima, sündida, sünnin","Ma olen sündinud Bakuus.","I was born in Baku."]
],
phrasesAdd:[["Kuulake ja korrake!","Listen and repeat! (classroom)"],["Homseni!","See you tomorrow!"],["Kas tõesti?","Really?"],["Kus te olete sündinud?","Where were you born?"]],
qw:[["*Kadri* on õpetaja.","Kes on õpetaja?",["Mis on õpetaja?","Kus on õpetaja?"]],
["Ma olen *Tallinnas*.","Kus sa oled?",["Kes sa oled?","Kuidas sa oled?"]],
["Nad on *õpilased*.","Kes nad on?",["Kus nad on?","Kuidas nad on?"]]],
reply:[["Tere hommikust!",["Tere hommikust!","Head ööd!","Pole midagi."],0],
["Kuidas läheb?",["Hästi, aitäh!","Tere!","Ma olen Elshan."],0],
["Väga meeldiv!",["Minul samuti!","Head isu!","Ei ole."],0],
["Head aega!",["Nägemist!","Tere päevast!","Kuidas palun?"],0]],
odd:[[["hommik","päev","õhtu","õpetaja"],3,"the others are times of day"],[["mees","naine","laps","tere"],3,"the others are people"]],
tr:[["Ma olen õpetaja. (→ negative)","Ma ei ole õpetaja.|Ma pole õpetaja.","ei ole / pole","I'm not a teacher."],
["Ta on kodus. (→ negative, spoken)","Ta pole kodus.","pole","He's not at home."],
["Sina oled õpilane. (→ short pronoun)","Sa oled õpilane.","long → short","You are a student."]],
talk:[["Tere! Kes sa oled?","Tere! Mina olen Elshan."],["Kus sa elad?","Ma elan Tallinnas."],["Kus sa oled sündinud?","Ma olen sündinud Bakuus."],["Kas sa oled õpetaja või õpilane?","Ma olen õpilane."]],
read:{title:"Laine tutvustab ennast", text:"Tere! Minu nimi on Laine. Ma elan Põlvas. Põlva asub Lõuna-Eestis. Põlva on ilus linn, aga ma ei ole siin sündinud. Ma olen sündinud Haapsalus. Haapsalu asub Lääne-Eestis. Ma olen õpetaja.",
en:"Hi! My name is Laine. I live in Põlva. Põlva is in southern Estonia. Põlva is a beautiful town, but I wasn't born here. I was born in Haapsalu. Haapsalu is in western Estonia. I'm a teacher.",
qs:[["Where does Laine live?",["in Põlva","in Haapsalu","in Tallinn"],0],["Where was she born?",["in Haapsalu","in Põlva","in Võru"],0],["What is she?",["a teacher","a student","a doctor"],0]]}
});

X("a1-02", {
src:["Tere! ch. 2","E nagu Eesti pp. 2–5","Teach Yourself unit 1"],
vocabAdd:[
["pole tänu väärt","don't mention it","","— Aitäh! — Pole tänu väärt.","— Thanks! — Don't mention it."],
["võta heaks / võtke heaks","you're welcome","","— Tänan! — Võtke heaks!","— Thank you! — You're welcome!"],
["anna andeks / andke andeks","forgive me, sorry","","Anna andeks, ma hilinesin.","Sorry, I was late."],
["võtma","to take","võtma, võtta, võtan","Võta palun!","Take it, please!"],
["tore","great, nice","tore, toreda, toredat","Väga tore!","Very nice!"],
["midagi","something, anything","","Kas veel midagi?","Anything else?"],
["isu","appetite","isu, isu, isu","Head isu!","Enjoy your meal!"]
],
phrasesAdd:[["Pole tänu väärt.","Don't mention it."],["Võtke heaks!","You're welcome!"],["Andke andeks!","Forgive me!"],["Tervist! (after a sneeze)","Bless you!"]],
reply:[["Aitäh!",["Palun! / Pole midagi.","Head isu!","Tervist!"],0],["Atsihh!",["Tervist!","Aitäh!","Head ööd!"],0],["Anna andeks!",["Pole midagi.","Head aega!","Kuidas palun?"],0],["Head isu!",["Aitäh!","Pole tänu väärt.","Vabandust!"],0]],
odd:[[["rääkima","tegema","andma","aitäh"],3,"the others are verbs"]],
tr:[["Ma räägin. (→ negative)","Ma ei räägi.","ei + stem","I don't speak."],["Nad teevad. (→ negative)","Nad ei tee.","ei + stem","They don't do it."],["Ma saan aru. (→ negative)","Ma ei saa aru.","ei + stem","I don't understand."],["rääkima → rääkida → ?  (I-form)","räägin","3 key forms","I speak"],["andma → anda → ?  (I-form)","annan","3 key forms","I give"]],
talk:[["Kuidas on eesti keeles 'thank you very much'?","Suur tänu! / Suur aitäh!"],["Mida sa ütled, kui sa ei saa aru?","Vabandust, ma ei saa aru. Palun korrake!"],["Mida sa ütled, kui keegi aevastab (sneezes)?","Tervist!"]]
});

X("a1-03", {
src:["Tere! ch. 3","E nagu Eesti pp. 6–13","Teach Yourself unit 2"],
vocabAdd:[
["vabalt","fluently","","Ma räägin vabalt inglise keelt.","I speak English fluently."],
["veidi","a little (= natuke)","","Ma räägin veidi eesti keelt.","I speak a little Estonian."],
["alles","only (just), still","","Ma alles õpin.","I'm only learning."],
["halvasti","badly, poorly","","Ma saan aru, aga väga halvasti.","I understand, but very poorly."],
["kerge","easy","kerge, kerge, kerget","Vene keel on nii kerge!","Russian is so easy!"],
["muidugi","of course","","Jah, muidugi!","Yes, of course!"],
["ise","myself, yourself","","Ma ise õpetan vene keelt.","I teach Russian myself."],
["emakeel","mother tongue","emakeel, emakeele, emakeelt","Minu emakeel on aserbaidžaani keel.","My mother tongue is Azerbaijani."],
["pealinn","capital","pealinn, pealinna, pealinna","Eesti pealinn on Tallinn.","Estonia's capital is Tallinn."],
["rahvus","nationality","rahvus, rahvuse, rahvust","Mis rahvusest sa oled?","What nationality are you?"],
["kahju","pity","","Oi, kui kahju!","Oh, what a pity!"]
],
phrasesAdd:[["Räägime parem eesti keeles.","Let's speak in Estonian instead."],["Oi, kui kahju!","Oh, what a pity!"],["Ma saan aru, aga ei räägi.","I understand but don't speak."],["Kuidas on eesti keeles …?","How do you say … in Estonian?"],["Eriti raske on grammatika.","Grammar is especially hard."]],
qw:[["Ma räägin *inglise keelt*.","Mis keelt sa räägid?",["Kus sa räägid?","Kes räägib?"]],
["Ta on pärit *Soomest*.","Kust ta pärit on?",["Kus ta elab?","Kuhu ta läheb?"]],
["Ma elan *Tartus*.","Kus sa elad?",["Kust sa oled?","Mis sa teed?"]],
["*Jah*, ma oskan saksa keelt.","Kas sa oskad saksa keelt?",["Kes oskab saksa keelt?","Mis keelt sa oskad?"]]],
reply:[["Kas te räägite eesti keelt?",["Jah, natuke räägin.","Ma elan Tallinnas.","Tere!"],0],["Kas te oskate vene keelt?",["Kahjuks ei oska.","Aitäh!","See on vene keel."],0],["Kust te pärit olete?",["Aserbaidžaanist.","Aserbaidžaanis.","Aserbaidžaani."],0]],
odd:[[["Eesti","Läti","Leedu","Pariis"],3,"Paris is a city, the others are countries"],[["eestlane","soomlane","rootslane","keel"],3,"keel is not a nationality"]],
tr:[["Sa räägid eesti keelt. (→ question)","Kas sa räägid eesti keelt?","kas …?","Do you speak Estonian?"],["Ta oskab soome keelt. (→ question)","Kas ta oskab soome keelt?","kas …?","Does she know Finnish?"]],
talk:[["Mis keeli sa räägid?","Ma räägin aserbaidžaani, türgi ja inglise keelt. Eesti keelt ma räägin natuke."],["Kust sa pärit oled?","Ma olen pärit Aserbaidžaanist."],["Mis on sinu emakeel?","Minu emakeel on aserbaidžaani keel."],["Kas eesti keel on raske?","Jah, eriti raske on grammatika, aga eesti keel on ilus."]],
read:{title:"Inge ja Mauno", text:"Tere päevast! Mina olen Inge Tamm. Ma olen sekretär. Eesti keelt ma räägin vabalt, sest see on minu emakeel. Vene keelt ma ei oska hästi: ma saan aru, aga ei räägi. Inglise keeles ma kirjutan, loen ja räägin vabalt. Minu kolleeg Mauno õpetab soome keelt. Vene keelt ta oskab natuke, sest ta alles õpib.",
en:"Good afternoon! I'm Inge Tamm. I'm a secretary. I speak Estonian fluently, because it's my mother tongue. I don't know Russian well: I understand but don't speak. In English I write, read and speak fluently. My colleague Mauno teaches Finnish. He knows a little Russian, because he's only learning.",
qs:[["Why does Inge speak Estonian fluently?",["it's her mother tongue","she studied it at school","her colleague taught her"],0],["How is Inge's Russian?",["she understands but doesn't speak","fluent","she doesn't understand anything"],0],["What does Mauno teach?",["Finnish","Russian","English"],0]]}
});

X("a1-04", {
src:["Tere! ch. 4","E nagu Eesti pp. 14–19","Teach Yourself unit 2"],
vocabAdd:[
["tuttav","acquaintance","tuttav, tuttava, tuttavat","See on minu hea tuttav.","This is a good acquaintance of mine."],
["töökaaslane","colleague","töökaaslane, töökaaslase, töökaaslast","Saage tuttavaks, see on minu töökaaslane.","Let me introduce my colleague."],
["kolleeg","colleague","kolleeg, kolleegi, kolleegi",null,null],
["naaber","neighbour","naaber, naabri, naabrit","Meie naaber on väga tore.","Our neighbour is very nice."],
["ülemus","boss","ülemus, ülemuse, ülemust","Minu ülemus on Janno.","My boss is Janno."],
["sõbranna","(female) friend","sõbranna, sõbranna, sõbrannat",null,null],
["kott","bag","kott, koti, kotti","Kelle kott see on?","Whose bag is this?"],
["pank","bank","pank, panga, panka",null,null],
["meeldiv","pleasant, nice","meeldiv, meeldiva, meeldivat","Väga meeldiv!","Nice to meet you!"],
["tänav","street","tänav, tänava, tänavat","Mis tänavas sa elad?","What street do you live on?"],
["oma","own; (see on X-i oma) it's X's","","See on arsti oma.","It's the doctor's."]
],
phrasesAdd:[["Saage tuttavaks, see on …","Let me introduce …"],["Minul samuti!","Me too!"],["Teie nimi, palun?","Your name, please?"],["Kelle oma see on?","Whose is it?"],["Kuidas seda kirjutatakse?","How is it spelled?"]],
qw:[["See on *ema* kott.","Kelle kott see on?",["Mis kott see on?","Kus kott on?"]],
["Minu nimi on *Liina*.","Mis su nimi on?",["Kes sa oled?","Kus su nimi on?"]],
["Need on *minu sõbrad*.","Kes need on?",["Mis need on?","Kus nad on?"]],
["Minu perekonnanimi on *Saar*.","Mis on sinu perekonnanimi?",["Kes on Saar?","Kus on Saar?"]]],
reply:[["Saage tuttavaks, see on minu kolleeg Tiina.",["Väga meeldiv!","Head aega!","Pole viga."],0],["Väga meeldiv!",["Minul samuti!","Palun!","Kuidas palun?"],0],["Kelle telefon see on?",["See on minu oma.","See on telefon.","Jah, on küll."],0]],
odd:[[["naaber","ülemus","kolleeg","kontor"],3,"kontor is a place, not a person"]],
tr:[["See on kott. (→ plural)","Need on kotid.","see → need; -d","These are bags."],["See on arsti oma. (→ plural owner: arstid)","See on arstide oma.","plural genitive","It's the doctors'."],["Kelle raamat see on? (→ plural)","Kelle raamatud need on?","see → need","Whose books are these?"]],
talk:[["Mis su nimi on? Kuidas seda kirjutatakse?","Minu nimi on Elshan. E-L-S-H-A-N."],["Tutvusta oma sõpra või kolleegi!","Saage tuttavaks, see on minu kolleeg Laura. Ta on väga tore."],["Mis on sinu aadress?","Minu aadress on … tänav …"]]
});

X("a1-05", {
src:["Tere! ch. 5","E nagu Eesti pp. 20–24, 36–40","Teach Yourself unit 3"],
vocabAdd:[
["tulema","to come","tulema, tulla, tulen","Mis kell sa tuled?","What time are you coming?"],
["kohtuma","to meet","kohtuma, kohtuda, kohtun","Millal me kohtume?","When shall we meet?"],
["arvama","to think","arvama, arvata, arvan","Ma arvan, et umbes kell kaks.","I think around two."],
["umbes / kuskil","about, around","","Kell on umbes kaks.","It's about two."],
["ainult","only","","Ainult mina tulen.","Only I am coming."],
["alles","only (= not until)","","Ma tulen alles kell kümme.","I'm only coming at ten."],
["juba","already","","Kell on juba üks!","It's already one!"],
["veel","else, more, still","","Kes veel tuleb?","Who else is coming?"],
["olgu","OK, all right","","Olgu, teeme nii.","OK, let's do that."],
["armastama","to love","armastama, armastada, armastan","Ma armastan ainult sind.","I love only you."],
["mind / sind / teda","me / you / him-her (partitive)","","Kas sa näed teda?","Do you see him?"]
],
phrasesAdd:[["Ma ei tea.","I don't know."],["Alles üks!","Only one o'clock!"],["Kell on juba üks!","It's already one!"],["Kes veel tuleb? — Ainult mina.","Who else is coming? — Only me."],["Kui vana sa oled?","How old are you?"]],
qw:[["Me tuleme *kell viis*.","Mis kell te tulete?",["Kus te tulete?","Kes tuleb?"]],
["Mul on *neli* pastakat.","Mitu pastakat sul on?",["Kelle pastakad need on?","Kus pastakad on?"]],
["Ma olen *28 aastat* vana.","Kui vana sa oled?",["Mitu aastat sa elad?","Millal sa oled?"]],
["Ma saan *pool seitse* kokku.","Mis kell sa kokku saad?",["Kellega sa kokku saad?","Kus sa kokku saad?"]]],
reply:[["Vabandage, mis kell on?",["Kell on veerand kolm.","Kell kolm.","Ma ei ole kell."],0],["Mis kell me kohtume?",["Kohtume pool kuus.","Kell on pool kuus.","Ma ei kohtu."],0],["Kes veel tuleb?",["Ainult mina.","Ainult kell kaks.","Alles mina."],0]],
odd:[[["veerand","pool","kolmveerand","kell"],3,"the others are parts of an hour"]],
tr:[["Mul on kaks pastakat. (→ one)","Mul on üks pastakas.","1 → nominative","I have one pen."],["Mul on auto. (→ negative)","Mul ei ole autot.|Mul pole autot.","negative → partitive","I don't have a car."],["Sekretär on siin. (→ negative)","Sekretäri ei ole siin.|Sekretäri pole siin.","negative → partitive","The secretary isn't here."]],
talk:[["Mis kell praegu on?","Kell on pool kuus."],["Mis kell sa hommikul tööle lähed?","Ma lähen tööle kell üheksa."],["Kui vana sa oled?","Ma olen … aastat vana."],["Mitu last / venda / õde sul on?","Mul ei ole lapsi. Mul on üks vend."]]
});

X("a1-06", {
src:["Tere! ch. 6","E nagu Eesti pp. 133–140","Teach Yourself unit 2"],
vocabAdd:[
["suurepäraselt","great, excellently","","— Kuidas läheb? — Suurepäraselt!","— How's it going? — Great!"],
["korras","in order, OK","","Kõik on korras.","Everything is OK."],
["enam-vähem","more or less","",null,null],
["nagu alati","as always","","Nagu alati!","As always!"],
["õigus","right (to be right)","õigus, õiguse, õigust","Teil on õigus.","You are right."],
["hea meel","glad (lit. good mood)","","Mul on hea meel!","I'm glad!"],
["palavik","fever","palavik, palaviku, palavikku","Mul on palavik.","I have a fever."],
["köha","cough","köha, köha, köha",null,null],
["nohu","cold, runny nose","nohu, nohu, nohu",null,null],
["valutama","to ache","valutama, valutada, valutab","Mul valutab pea.","I have a headache."],
["kurk","throat","kurk, kurgu, kurku","Mul valutab kurk.","I have a sore throat."],
["kliendikaart","loyalty card","kliendikaart, -kaardi, -kaarti","Kas teil kliendikaart on?","Do you have a loyalty card?"]
],
phrasesAdd:[["Aitäh küsimast, hästi!","Thanks for asking, fine!"],["Kõik on korras.","Everything's fine."],["Mis sul viga on?","What's wrong with you?"],["Kas teil partnerkaart / kliendikaart on?","Do you have a loyalty card? (at the till)"],["Teil on õigus.","You're right."]],
qw:[["*Mul* on palavik.","Kellel on palavik?",["Kus on palavik?","Mis on palavik?"]],
["Mul läheb *hästi*.","Kuidas sul läheb?",["Kus sa lähed?","Kellel läheb hästi?"]],
["*Õhtul* me õpime eesti keelt.","Millal te eesti keelt õpite?",["Kus te õpite?","Mis keelt te õpite?"]]],
reply:[["Kuidas teil läheb?",["Aitäh küsimast, pole viga.","Mul on kaks last.","Ma lähen koju."],0],["Mis sul viga on?",["Mul valutab pea.","Mul on viga.","Pole tänu väärt."],0],["Kas teil kliendikaart on?",["Jah, on küll!","Jah, kaardiga.","Ei, aitäh."],0],["Ma olen täna haige.",["Oi, kui kahju!","Väga meeldiv!","Tore!"],0]],
odd:[[["palavik","köha","nohu","õigus"],3,"the others are illnesses"]],
tr:[["Minul on raha. (→ short form)","Mul on raha.","minul → mul","I have money."],["Arst on haige. (→ 'the doctor has a fever')","Arstil on palavik.","arst → arstil","The doctor has a fever."],["Meil on aega. (→ negative)","Meil ei ole aega.|Meil pole aega.","ei ole + partitive","We don't have time."]],
talk:[["Kuidas sul täna läheb?","Aitäh küsimast, pole viga! Aga sinul?"],["Mis sul on (näiteks kotis või kodus)?","Mul on kodus kass, arvuti ja palju raamatuid."],["Millal sa tavaliselt õpid?","Ma õpin tavaliselt õhtul."]],
read:{title:"Kohvikus", text:"Maire: Tere! Head isu!\nPaula: Oi, tere! Aitäh!\nMaire: Kuidas läheb?\nPaula: Aitäh küsimast, pole viga. Aga ma olen veel natuke haige. Atsihh!\nMaire: Tervist! Kas sul on palavik?\nPaula: Ei ole, aga mul on nohu ja köha.\nMaire: Kas sa tead, mis kell praegu on?\nPaula: Täpselt ei tea, aga ma arvan, et umbes pool üks.\nMaire: Juba? Head aega!",
en:"Maire: Hi! Enjoy your meal! / Paula: Oh hi! Thanks! / Maire: How's it going? / Paula: Thanks for asking, not bad. But I'm still a bit ill. Achoo! / Maire: Bless you! Do you have a fever? / Paula: No, but I have a runny nose and a cough. / Maire: Do you know what time it is? / Paula: Not exactly, but I think about half past twelve. / Maire: Already? Bye!",
qs:[["What's wrong with Paula?",["runny nose and cough","fever","headache"],0],["What does Maire say after the sneeze?",["Tervist!","Head isu!","Pole viga!"],0],["What time is it about?",["12:30","13:30","11:30"],0]]}
});

X("a1-07", {
src:["Tere! ch. 7","E nagu Eesti pp. 30–32, 40–45","Teach Yourself unit 6"],
vocabAdd:[
["argipäev","weekday","argipäev, -päeva, -päeva",null,null],
["puhkepäev","day off","puhkepäev, -päeva, -päeva","Pühapäev on puhkepäev.","Sunday is a day off."],
["üleeile","the day before yesterday","",null,null],
["ülehomme","the day after tomorrow","","Ülehomme on laupäev.","The day after tomorrow is Saturday."],
["kinni","busy; closed","","Ma olen jälle kinni.","I'm busy again."],
["algama","to begin","algama, alata, algab","Mis kell tund algab?","What time does the lesson start?"],
["lõppema","to end","lõppema, lõppeda, lõpeb","Tund lõpeb kell 17.30.","The lesson ends at 5:30."],
["toimuma","to take place","toimuma, toimuda, toimub","Mis päeval see üritus toimub?","On which day is the event?"],
["üritus","event","üritus, ürituse, üritust",null,null],
["koolitus","training (course)","koolitus, koolituse, koolitust",null,null],
["mõni","some","mõni, mõne, mõnda","Saame mõni päev kokku!","Let's meet some day!"],
["näiteks","for example","","Näiteks reedel.","On Friday, for example."]
],
phrasesAdd:[["Mida sa järgmisel nädalal teed? — Mitte midagi.","What are you doing next week? — Nothing."],["Millal sa vaba oled?","When are you free?"],["Esmaspäeval ma ei saa.","I can't on Monday."],["Teeme nii!","Let's do that!"],["Mis päeviti meil eesti keel on?","On which days do we have Estonian?"]],
grammarAdd:[{id:"ti", title:"On Mondays = esmaspäeviti (habit)", body:`
<p>For something that happens <b>regularly</b> on a day or time of day, add <b>-ti</b> to the basic form:</p>
<table><tr><th>once</th><th>regularly</th></tr>
<tr><td>esmaspäeval (on Monday)</td><td>esmaspäev<b>iti</b> (on Mondays)</td></tr><tr><td>reedel</td><td>reede<b>ti</b></td></tr><tr><td>hommikul</td><td>hommiku<b>ti</b> (in the mornings)</td></tr><tr><td>õhtul</td><td>õhtu<b>ti</b></td></tr><tr><td>nädalavahetusel</td><td>nädalavahetuse<b>ti</b></td></tr><tr><td>suvel</td><td>suvi<b>ti</b></td></tr></table>
<p><i>Esmaspäeviti ja kolmapäeviti on meil eesti keel.</i> — We have Estonian on Mondays and Wednesdays.</p>`,
drills:[["___ on meil eesti keel. (on Mondays)","esmaspäeviti","habit: -ti","We have Estonian on Mondays."],["Ma käin ___ jooksmas. (in the mornings)","hommikuti","habit: -ti","I go running in the mornings."],["___ ma ei tööta. (on Saturdays)","laupäeviti","habit: -ti","I don't work on Saturdays."],["Ma kohtun temaga ___. (this Friday, once)","reedel","once: -l","I'm meeting him on Friday."],["Ta töötab ___. (in the evenings)","õhtuti","habit: -ti","She works in the evenings."]]}],
qw:[["Täna on *kolmapäev*.","Mis päev täna on?",["Millal täna on?","Mitmes täna on?"]],
["See üritus algab *kell seitse*.","Mis kell see üritus algab?",["Kus see üritus algab?","Mis päeval see üritus on?"]],
["Mul on inglise keel *reedeti*.","Mis päeviti sul inglise keel on?",["Mis kell sul inglise keel on?","Kus sul inglise keel on?"]],
["Eile oli *pühapäev*.","Mis päev eile oli?",["Mis päev homme on?","Millal oli eile?"]]],
reply:[["Saame mõni päev kokku!",["Hea mõte! Millal sa vaba oled?","Täna on reede.","Nägemist!"],0],["Kas reede sobib?",["Jah, reedel sobib.","Jah, reede on.","Täna on reede."],0],["Mida sa nädalavahetusel teed?",["Mitte midagi erilist.","Nädalavahetus on laupäev ja pühapäev.","Ma ei ole nädalavahetus."],0]],
odd:[[["esmaspäev","reede","pühapäev","mai"],3,"mai is a month"],[["esimene","teine","kolmas","neli"],3,"neli is not an ordinal"]],
tr:[["Täna on neljapäev. (→ yesterday)","Eile oli kolmapäev.","eile oli …","Yesterday was Wednesday."],["Ma töötan esmaspäeval. (→ every Monday)","Ma töötan esmaspäeviti.","-ti","I work on Mondays."]],
talk:[["Mis päev täna on? Aga homme?","Täna on … Homme on …"],["Mis päeviti sa töötad?","Ma töötan esmaspäevast reedeni. Nädalavahetuseti ma puhkan."],["Millal sa vaba oled? Saame kokku!","Ma olen vaba laupäeval. Saame kokku kell kaks!"]],
read:{title:"Hansu nädal", text:"Tere! Mina olen Hans ja ma olen sakslane. Ma olen saksa keele õpetaja, aga ma olen ka õpilane — ma õpin eesti keelt. Kolmapäeval ja neljapäeval õpetan ma saksa keelt. Esmaspäeviti, teisipäeviti ja reedeti õpin ise eesti keelt. Laupäeviti ja pühapäeviti ma ei tee midagi, siis ma olen vaba. Täna on reede ja mul on eesti keel, aga ma istun kahjuks kodus, sest ma olen haige.",
en:"Hi! I'm Hans and I'm German. I'm a German teacher, but I'm also a student — I'm learning Estonian. On Wednesday and Thursday I teach German. On Mondays, Tuesdays and Fridays I learn Estonian myself. On Saturdays and Sundays I do nothing, then I'm free. Today is Friday and I have Estonian, but unfortunately I'm sitting at home because I'm ill.",
qs:[["When does Hans teach German?",["Wednesday and Thursday","Mondays and Fridays","at the weekend"],0],["When is he free?",["Saturdays and Sundays","Wednesdays","Fridays"],0],["Why isn't he in class today?",["he's ill","it's the weekend","he's teaching"],0]]}
});

X("a1-08", {
src:["Tere! ch. 8","E nagu Eesti pp. 30–32, 40–45","Teach Yourself unit 6"],
vocabAdd:[
["aastaaeg","season","aastaaeg, -aja, -aega","Mis aastaaeg praegu on?","What season is it now?"],
["puhkama","to rest, to have a holiday","puhkama, puhata, puhkan","Millal sa puhkad?","When do you have your holiday?"],
["puhkus","holiday, vacation","puhkus, puhkuse, puhkust","Mul on puhkus augustis.","My holiday is in August."],
["tavaliselt","usually","",null,null],
["sageli / tihti","often","",null,null],
["harva","rarely","",null,null],
["mitte kunagi","never (with ei)","","Ma ei puhka mitte kunagi jaanuaris.","I never take holiday in January."],
["kord aastas / kuus / nädalas","once a year / month / week","","Ma käin kinos kord kuus.","I go to the cinema once a month."],
["välismaa","abroad","välismaa, välismaa, välismaad","Ma puhkan välismaal.","I holiday abroad."],
["turg","market","turg, turu, turgu","Ma käin laupäeviti turul.","I go to the market on Saturdays."],
["juures","at (someone's place)","","Ma olen arsti juures.","I'm at the doctor's."]
],
phrasesAdd:[["Mis kuus on sinu sünnipäev?","What month is your birthday in?"],["Mitu nädalat sa puhkad?","How many weeks' holiday do you take?"],["Kui kaua sa puhkad?","How long is your holiday?"],["Kus sa iga päev käid?","Where do you go every day?"]],
grammarAdd:[{id:"kaima", title:"käima + where (Ma käin tööl)", body:`
<p><b>käima</b> = to go somewhere regularly (and come back). It takes the <b>where?</b> case (-s / -l), not "where to":</p>
<p><i>Ma käin iga päev <b>tööl</b>.</i> (I go to work every day.) · <i>Ta käib <b>poes</b>.</i> · <i>Me käime laupäeviti <b>turul</b>.</i> · <i>Kas sa käid <b>trennis</b>?</i></p>
<p>Compare: <i>Ma lähen <b>tööle</b>.</i> (I'm going to work — right now.)</p>
<p>At someone's place: <b>X juures</b> — <i>Ma olen arsti juures. Ta on Aleksandri juures.</i></p>
<p>How often: <i>iga päev, kord nädalas, kaks korda kuus, harva, sageli, mitte kunagi</i>.</p>`,
drills:[["Ma käin iga päev ___. (töö)","tööl","käima + kus?","I go to work every day."],["Ta käib laupäeviti ___. (turg)","turul","käima + kus?","She goes to the market on Saturdays."],["Kas sa käid tihti ___? (kino)","kinos","käima + kus?","Do you often go to the cinema?"],["Ma olen praegu arsti ___.","juures","X juures","I'm at the doctor's now."],["Ma lähen praegu ___. (pood, short)","poodi","minema + kuhu?","I'm going to the shop now."]]}],
qw:[["Minu sünnipäev on *aprillis*.","Mis kuus on sinu sünnipäev?",["Mis päeval on sinu sünnipäev?","Kus on sinu sünnipäev?"]],
["Ma puhkan tavaliselt *suvel*.","Millal sa tavaliselt puhkad?",["Kus sa puhkad?","Kui kaua sa puhkad?"]],
["Anu on *arsti juures*.","Kus Anu on?",["Kuhu Anu läheb?","Kelle juures Anu on?"]],
["Suvel ma puhkan *kolm nädalat*.","Mitu nädalat sa suvel puhkad?",["Millal sa puhkad?","Kus sa puhkad?"]]],
reply:[["Millal on sinu sünnipäev?",["Märtsis.","Märts.","Märtsi."],0],["Kui tihti sa kinos käid?",["Umbes kord kuus.","Kinos.","Kino on kesklinnas."],0]],
odd:[[["talv","kevad","suvi","detsember"],3,"detsember is a month"],[["sageli","tihti","harva","täna"],3,"täna is not a frequency"]],
tr:[["Ma lähen tööle. (→ every day: käima)","Ma käin iga päev tööl.","käima + -l","I go to work every day."],["Jaanuar (→ in January)","jaanuaris","month + -s","in January"]],
talk:[["Millal on sinu sünnipäev?","Minu sünnipäev on …"],["Millal sa tavaliselt puhkad? Kus?","Ma puhkan tavaliselt suvel. Me sõidame Istanbuli või maale."],["Kus sa iga päev käid? Aga kord kuus?","Iga päev käin ma tööl. Kord kuus käin ma kinos."],["Mis aastaaeg sulle meeldib?","Mulle meeldib suvi, sest siis on soe."]]
});

X("a1-09", {
title:"Kus sa praegu oled?", en:"Where are you now?",
src:["Tere! ch. 9 (pp. 81–89)","E nagu Eesti pp. 8–9, 14–16","Teach Yourself unit 5"],
vocabAdd:[
["kesklinn","city centre","kesklinn, kesklinna, kesklinna","Ma töötan kesklinnas.","I work in the city centre."],
["kaubamaja","department store","kaubamaja, -maja, -maja",null,null],
["ülikool","university","ülikool, ülikooli, ülikooli",null,null],
["keeltekool","language school","keeltekool, -kooli, -kooli","Ma õpin keeltekoolis eesti keelt.","I study Estonian at a language school."],
["üliõpilane","university student","üliõpilane, üliõpilase, üliõpilast",null,null],
["ettekandja","waiter, waitress","ettekandja, ettekandja, ettekandjat",null,null],
["töötu","unemployed","","Ta on hetkel töötu.","He's unemployed at the moment."],
["koduperenaine","housewife","",null,null],
["asuma","to be located","asuma, asuda, asub","Kus see kohvik asub?","Where is this café located?"],
["koosolek","meeting","koosolek, koosoleku, koosolekut","Ta on koosolekul.","She's at a meeting."],
["samal ajal","at the same time","","Ma õpin ja samal ajal töötan.","I study and work at the same time."]
],
phrasesAdd:[["Kas sa töötad või õpid?","Do you work or study?"],["Aga sina ise?","And you yourself?"],["Kus see asub?","Where is it located?"],["Nüüd on teie kord.","Now it's your turn."],["Ma ütlen talle edasi.","I'll pass it on to him/her."]],
qw:[["Ma elan *Lasnamäel*.","Kus sa elad?",["Kuhu sa elad?","Kust sa elad?"]],
["Ta töötab *haiglas*.","Kus ta töötab?",["Kellena ta töötab?","Kuhu ta läheb?"]],
["Ma helistan *emale*.","Kellele sa helistad?",["Kellega sa räägid?","Kus sa helistad?"]]],
reply:[["Kas sa töötad või õpid?",["Ma töötan ja samal ajal õpin.","Ma elan Tallinnas.","Jah, töötan või õpin."],0],["Kus see kohvik asub?",["Kesklinnas, Viru tänaval.","See on kohvik.","Kohvik on lahti."],0]],
odd:[[["Tallinnas","Tartus","Narvas","Saaremaal"],3,"Saaremaal uses -l, the others -s"]],
tr:[["Ma elan Tartu. (→ correct ending)","Ma elan Tartus.","-s","I live in Tartu."],["Ma elan Lasnamäe. (→ correct ending)","Ma elan Lasnamäel.","-l (mägi-places)","I live in Lasnamäe."]],
talk:[["Kus sa elad? Mis linnaosas?","Ma elan Tallinnas, …"],["Kus sa töötad või õpid?","Ma töötan kodus. Ma olen vabakutseline."],["Kus sa praegu oled?","Ma olen praegu kodus."]],
read:{title:"Uus õpetaja", text:"Õpetaja: Tere! Kas kõik on kohal? Mina olen teie uus eesti keele õpetaja ja ma töötan keeltekoolis. Nüüd on teie kord.\nAlan: Mina olen Alan. Ma töötan haiglas ja olen arst.\nJenny: Minu nimi on Jenny. Ma töötan kohvikus, olen ettekandja.\nMari: Mina hetkel ei tööta. Ma olen koduperenaine.\nMaks: Mina olen Maks. Ma töötan ülikoolis, ma õpetan inglise keelt.",
en:"Teacher: Hello! Is everyone here? I'm your new Estonian teacher and I work at the language school. Now it's your turn. / Alan: I'm Alan. I work at a hospital and I'm a doctor. / Jenny: My name is Jenny. I work at a café, I'm a waitress. / Mari: I'm not working at the moment. I'm a housewife. / Maks: I'm Maks. I work at the university, I teach English.",
qs:[["Where does the teacher work?",["at a language school","at the university","at a hospital"],0],["Who is a waitress?",["Jenny","Mari","Alan"],0],["What does Maks teach?",["English","Estonian","nothing"],0]]}
});

X("a1-10", {
title:"Hallo! Kas Pille on kodus?", en:"Hello! Is Pille at home?",
src:["Tere! ch. 10 (pp. 90–103)","E nagu Eesti pp. 20–22","Teach Yourself unit 8"],
vocabAdd:[
["kutsuma","to call (someone over), invite","kutsuma, kutsuda, kutsun","Üks hetk, kohe kutsun.","One moment, I'll call her."],
["kuulma","to hear","kuulma, kuulda, kuulen","Jah, ma kuulen.","Yes, speaking (lit. I hear)."],
["küsima","to ask","küsima, küsida, küsin","Kes teda küsib?","Who's asking for him?"],
["väljas","out, outside","","Ta on hetkel väljas.","He's out at the moment."],
["tagasi helistama","to call back","","Ma helistan sulle hiljem tagasi.","I'll call you back later."],
["võib-olla","maybe","","Võib-olla umbes kell neli.","Maybe around four."],
["panema","to put","panema, panna, panen","Kuhu ma panen?","Where shall I put it?"],
["raamatukogu","library","raamatukogu, -kogu, -kogu",null,null],
["selge","clear; I see","","Selge, aitäh!","I see, thanks!"]
],
phrasesAdd:[["Kas Pille kuuleb? — Jah, ma kuulen.","Is that Pille? — Yes, speaking."],["Kes küsib?","Who's asking?"],["Üks hetk, kohe kutsun.","One moment, I'll get him/her."],["Teda ei ole. Ta on veel tööl.","He's not here. He's still at work."],["Las ta helistab mulle.","Let him/her call me."],["Kas ma ütlen midagi edasi?","Can I take a message?"],["Ei midagi erilist.","Nothing special."]],
qw:[["Ma lähen *kinno*.","Kuhu sa lähed?",["Kus sa oled?","Kust sa tuled?"]],
["Ma lähen *arsti juurde*.","Kelle juurde sa lähed?",["Kus sa oled?","Kellega sa lähed?"]],
["Pille on *kodus*.","Kus Pille on?",["Kuhu Pille läheb?","Kellel on Pille?"]]],
reply:[["Hallo! Kas Pille on kodus?",["Ei ole, ta on veel tööl.","Pille on hallo.","Jah, ma lähen koju."],0],["Kas ma ütlen midagi edasi?",["Ei, aitäh, ma helistan hiljem.","Jah, edasi.","Ma ütlen."],0],["Kes küsib?",["Elshan siin.","Mina küsin teda.","Kes on kodus?"],0],["Mida sa täna õhtul teed?",["Ei midagi erilist.","Täna on õhtu.","Ma teen õhtu."],0]],
odd:[[["kinno","linna","kooli","kodus"],3,"kodus = at home; the others are 'to'"]],
tr:[["Ma olen kinos. (→ going there)","Ma lähen kinno.","kus → kuhu","I'm going to the cinema."],["Ma olen tööl. (→ going there)","Ma lähen tööle.","-l → -le","I'm going to work."],["Ma olen kodus. (→ going there)","Ma lähen koju.","irregular","I'm going home."]],
talk:[["Helista sõbrale ja küsi, kas ta on kodus.","Tere! Kas Pille on kodus?"],["Sõber ei saa praegu rääkida. Mida sa ütled?","Selge, ma helistan hiljem tagasi."],["Kuhu sa täna lähed?","Täna ma lähen poodi ja õhtul jõusaali."]]
});
