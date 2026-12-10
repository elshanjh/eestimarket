// A1 units 1–5. Vocab rows: [estonian, english, forms, example, example_en]
// Drill rows: [sentence with ___, answer(s) "|"-separated, hint, english]
U({
id:"a1-01", level:"A1", title:"Hakkame pihta!", en:"Let's begin", topic:"Greetings, people, the verb olema",
src:["Tere! ch. 1–2","Teach Yourself unit 1","E nagu Eesti ch. 1"],
vocab:[
["tere","hello, hi","","Tere, Mari!","Hi, Mari!"],
["tere hommikust","good morning","","Tere hommikust! Kuidas läheb?","Good morning! How's it going?"],
["tere päevast","good afternoon","","Tere päevast, proua Tamm!","Good afternoon, Mrs Tamm!"],
["tere õhtust","good evening","","Tere õhtust! Palun astuge sisse.","Good evening! Please come in."],
["head aega","goodbye","","Head aega ja aitäh!","Goodbye and thank you!"],
["nägemist","bye, see you","","Nägemist! Homme näeme.","Bye! See you tomorrow."],
["head ööd","good night","","Head ööd, kallis!","Good night, dear!"],
["mina / ma","I","","Ma olen Ayan.","I am Ayan."],
["sina / sa","you (one person, informal)","","Kes sa oled?","Who are you?"],
["tema / ta","he, she","","Ta on minu õde.","She is my sister."],
["meie / me","we","","Me oleme Tallinnas.","We are in Tallinn."],
["teie / te","you (plural or polite)","","Kas te olete arst?","Are you a doctor?"],
["nemad / nad","they","","Nad on sõbrad.","They are friends."],
["olema","to be","olema, olla, olen","Ma olen kodus.","I am at home."],
["naine","woman; wife","naine, naise, naist","See naine on õpetaja.","This woman is a teacher."],
["mees","man; husband","mees, mehe, meest","Minu mees on arst.","My husband is a doctor."],
["laps","child","laps, lapse, last","Laps on väike.","The child is small."],
["inimene","person","inimene, inimese, inimest","Ta on tore inimene.","He is a nice person."],
["õpetaja","teacher","õpetaja, õpetaja, õpetajat","Õpetaja on klassis.","The teacher is in the classroom."],
["õpilane","student, pupil","õpilane, õpilase, õpilast","Ma olen õpilane.","I am a student."],
["sõber","friend","sõber, sõbra, sõpra","Ta on minu sõber.","He is my friend."],
["jah / jaa","yes","","Jah, ma olen eestlane.","Yes, I'm Estonian."],
["ei","no; not","","Ei, ma ei ole arst.","No, I'm not a doctor."],
["kes?","who?","","Kes see on?","Who is this?"]
],
grammar:[
{id:"pron", title:"Personal pronouns: long and short", body:`
<p>Every Estonian pronoun has a <b>long</b> and a <b>short</b> form. The meaning is the same. Use the short one in normal speech; use the long one when you stress <i>who</i> (“<i>I</i> am the teacher, not him”).</p>
<table><tr><th>long</th><th>short</th><th></th></tr>
<tr><td>mina</td><td>ma</td><td>I</td></tr><tr><td>sina</td><td>sa</td><td>you (sg.)</td></tr><tr><td>tema</td><td>ta</td><td>he / she</td></tr>
<tr><td>meie</td><td>me</td><td>we</td></tr><tr><td>teie</td><td>te</td><td>you (pl. / polite)</td></tr><tr><td>nemad</td><td>nad</td><td>they</td></tr></table>
<p><b>No he/she difference:</b> <i>ta</i> means both. <b>Teie</b> is also the polite “you” for one person — use it with strangers, officials, and at work until someone switches to <i>sina</i>.</p>`,
drills:[
["___ olen Ayan. (I, short)","ma","ma / mina","I'm Ayan."],
["___ on minu õde. (she, short)","ta","ta / tema","She is my sister."],
["___ oleme sõbrad. (we, short)","me","me / meie","We are friends."],
["Kes ___ olete? (polite you, short)","te","te / teie","Who are you?"],
["___ on õpilased. (they, short)","nad","nad / nemad","They are students."],
["Kes ___ oled? (you sg., short)","sa","sa / sina","Who are you?"]
]},
{id:"olema", title:"olema — to be (present and negative)", body:`
<p><b>olema</b> is the most important verb. Learn the present tense by heart:</p>
<table><tr><th>positive</th><th>negative</th></tr>
<tr><td>ma olen</td><td>ma ei ole</td></tr><tr><td>sa oled</td><td>sa ei ole</td></tr><tr><td>ta on</td><td>ta ei ole</td></tr>
<tr><td>me oleme</td><td>me ei ole</td></tr><tr><td>te olete</td><td>te ei ole</td></tr><tr><td>nad on</td><td>nad ei ole</td></tr></table>
<p><b>The negative is easy:</b> <i>ei</i> + the same form for everyone: <b>ei ole</b>. In speech it is often shortened to <b>pole</b>: <i>Ta pole kodus</i> = He isn't at home.</p>
<p>Note: <b>ta on</b> and <b>nad on</b> — the same form.</p>`,
drills:[
["Ma ___ õpetaja.","olen","olema","I am a teacher."],
["Sa ___ väga tore.","oled","olema","You are very nice."],
["Ta ___ arst.","on","olema","She is a doctor."],
["Me ___ Tallinnas.","oleme","olema","We are in Tallinn."],
["Te ___ õpilane?","olete","olema","Are you a student?"],
["Nad ___ kodus.","on","olema","They are at home."],
["Ma ___ ___ arst. (negative)","ei ole","ei + ...","I am not a doctor."],
["Nad ___ ___ eestlased. (negative)","ei ole","ei + ...","They are not Estonians."],
["Ta ___ kodus. (spoken negative, one word)","pole","short form","He isn't at home."]
]}
],
dialogue:{title:"First day in class", lines:[
["Õpetaja","Tere hommikust! Mina olen Kadri. Ma olen teie õpetaja.","Good morning! I'm Kadri. I'm your teacher."],
["Ayan","Tere! Mina olen Ayan.","Hello! I'm Ayan."],
["Õpetaja","Väga meeldiv, Ayan. Ja kes teie olete?","Nice to meet you, Ayan. And who are you?"],
["Elshan","Mina olen Elshan. Me oleme abikaasad.","I'm Elshan. We're husband and wife."],
["Õpetaja","Tore! Kas te olete mõlemad õpilased?","Great! Are you both students?"],
["Ayan","Jah, me oleme õpilased. Aga me ei ole veel head õpilased!","Yes, we're students. But we're not good students yet!"],
["Õpetaja","Pole hullu. Hakkame pihta!","No worries. Let's begin!"]
], qs:[
["Who is Kadri?",["the teacher","a student","Ayan's friend"],0],
["Ayan and Elshan are…",["husband and wife","brother and sister","teachers"],0],
["What does “Hakkame pihta!” mean?",["Let's begin!","Goodbye!","Nice to meet you!"],0]
]},
phrases:[["Väga meeldiv!","Nice to meet you!"],["Saame tuttavaks!","Let's get acquainted!"],["Pole hullu.","No worries / never mind."],["Kuidas palun?","Sorry? (didn't hear)"],["Kuidas läheb?","How's it going?"],["Hästi, aitäh!","Fine, thanks!"]]
});

U({
id:"a1-02", level:"A1", title:"Palun ja aitäh!", en:"Please and thank you", topic:"Politeness, verbs in the present tense",
src:["Tere! ch. 2","Teach Yourself unit 1","E nagu Eesti ch. 1"],
vocab:[
["palun","please; here you are; you're welcome","","Üks kohv, palun.","One coffee, please."],
["aitäh","thanks","","Aitäh, väga lahke!","Thanks, very kind!"],
["tänan","thank you","","Tänan abi eest!","Thank you for the help!"],
["suur tänu","thank you very much","","Suur tänu, see oli väga hea.","Thanks a lot, that was very good."],
["pole midagi","it's nothing, no problem","","— Aitäh! — Pole midagi.","— Thanks! — No problem."],
["vabandust","sorry; excuse me","","Vabandust, ma ei saa aru.","Sorry, I don't understand."],
["vabandage","excuse me (polite)","","Vabandage, kus on bussipeatus?","Excuse me, where is the bus stop?"],
["head isu!","enjoy your meal!","","Head isu! Supp on valmis.","Enjoy your meal! The soup is ready."],
["terviseks!","cheers! / bless you!","","Terviseks!","Cheers!"],
["rääkima","to speak, to talk","rääkima, rääkida, räägin","Ma räägin natuke eesti keelt.","I speak a little Estonian."],
["tegema","to do, to make","tegema, teha, teen","Mida sa teed?","What are you doing?"],
["andma","to give","andma, anda, annan","Anna palun sool!","Pass the salt, please!"],
["aru saama","to understand","aru saama, aru saada, saan aru","Kas sa saad aru?","Do you understand?"],
["teadma","to know (a fact)","teadma, teada, tean","Ma ei tea.","I don't know."],
["oskama","to know how, can (skill)","oskama, osata, oskan","Ma oskan ujuda.","I can swim."],
["nägema","to see","nägema, näha, näen","Ma näen sind.","I see you."],
["elama","to live","elama, elada, elan","Me elame Tallinnas.","We live in Tallinn."],
["töötama","to work","töötama, töötada, töötan","Ta töötab kodus.","She works from home."],
["õppima","to study, to learn","õppima, õppida, õpin","Ma õpin eesti keelt.","I'm learning Estonian."],
["lugema","to read","lugema, lugeda, loen","Ta loeb raamatut.","She is reading a book."],
["kirjutama","to write","kirjutama, kirjutada, kirjutan","Kirjuta oma nimi!","Write your name!"],
["natuke","a little","","Ma räägin natuke.","I speak a little."],
["kahjuks","unfortunately","","Kahjuks ma ei tea.","Unfortunately I don't know."]
],
grammar:[
{id:"pres", title:"Present tense: one stem + six endings", body:`
<p>Every verb has three forms you should learn together (the books print them like <i>rääkima – rääkida – räägin</i>):</p>
<ol><li><b>ma-infinitive</b> (dictionary form): rääki<b>ma</b></li><li><b>da-infinitive</b>: rääki<b>da</b></li><li><b>“I” form</b> (present): rää<b>gin</b></li></ol>
<p>Take the <b>“I” form</b>, remove <b>-n</b> → you get the present stem (<i>räägi-</i>). Then add the endings:</p>
<table><tr><th></th><th>ending</th><th>räägi-</th><th>ela-</th></tr>
<tr><td>ma</td><td>-n</td><td>räägin</td><td>elan</td></tr><tr><td>sa</td><td>-d</td><td>räägid</td><td>elad</td></tr><tr><td>ta</td><td>-b</td><td>räägib</td><td>elab</td></tr>
<tr><td>me</td><td>-me</td><td>räägime</td><td>elame</td></tr><tr><td>te</td><td>-te</td><td>räägite</td><td>elate</td></tr><tr><td>nad</td><td>-vad</td><td>räägivad</td><td>elavad</td></tr></table>
<p>Exception to remember: <b>olema</b> (ta <i>on</i>, nad <i>on</i>).</p>`,
drills:[
["Ma ___ eesti keelt. (rääkima)","räägin","räägin → stem räägi-","I speak Estonian."],
["Sa ___ hästi. (rääkima)","räägid","stem räägi-","You speak well."],
["Ta ___ Tartus. (elama)","elab","stem ela-","He lives in Tartu."],
["Me ___ eesti keelt. (õppima)","õpime","õpin → õpi-","We study Estonian."],
["Te ___ raamatut. (lugema)","loete","loen → loe-","You are reading a book."],
["Nad ___ kontoris. (töötama)","töötavad","töötan → tööta-","They work in an office."],
["Mida sa ___? (tegema)","teed","teen → tee-","What are you doing?"],
["Ma ___ aru. (saama)","saan","saan","I understand."],
["Kas te ___ inglise keelt? (oskama)","oskate","oskan → oska-","Do you know English?"],
["Nad ___ kirja. (kirjutama)","kirjutavad","kirjutan → kirjuta-","They are writing a letter."]
]},
{id:"neg", title:"Negative present: ei + stem", body:`
<p>The negative is the same for all persons: <b>ei + present stem</b> (the “I” form without -n).</p>
<table><tr><th>positive</th><th>negative</th></tr>
<tr><td>ma räägin</td><td>ma ei räägi</td></tr><tr><td>sa elad</td><td>sa ei ela</td></tr><tr><td>nad teevad</td><td>nad ei tee</td></tr><tr><td>me saame aru</td><td>me ei saa aru</td></tr></table>
<p>So: <i>Ma ei tea</i> (I don't know), <i>Ma ei saa aru</i> (I don't understand) — two phrases you will use every day.</p>`,
drills:[
["Ma ___ ___. (teadma, negative)","ei tea","ei + stem","I don't know."],
["Ma ___ ___ aru. (saama, negative)","ei saa","ei + stem","I don't understand."],
["Ta ___ ___ vene keelt. (rääkima, negative)","ei räägi","ei + räägi","She doesn't speak Russian."],
["Nad ___ ___ Tallinnas. (elama, negative)","ei ela","ei + ela","They don't live in Tallinn."],
["Me ___ ___ täna. (töötama, negative)","ei tööta","ei + tööta","We don't work today."],
["Sa ___ ___ midagi. (tegema, negative)","ei tee","ei + tee","You aren't doing anything."]
]}
],
dialogue:{title:"At a café counter", lines:[
["Klient","Tere! Üks kohv, palun.","Hello! One coffee, please."],
["Müüja","Palun. Kas veel midagi?","Here you go. Anything else?"],
["Klient","Vabandust, ma ei saa aru. Ma räägin natuke eesti keelt.","Sorry, I don't understand. I speak a little Estonian."],
["Müüja","Pole midagi! Kas veel midagi? Anything else?","No problem! Anything else?"],
["Klient","Ei, aitäh. Ainult kohv.","No, thanks. Just coffee."],
["Müüja","Kolm eurot, palun. Head päeva!","Three euros, please. Have a nice day!"],
["Klient","Suur tänu! Head aega!","Thanks a lot! Goodbye!"]
], qs:[
["What did the customer order?",["one coffee","two teas","a sandwich"],0],
["“Kas veel midagi?” means…",["Anything else?","How much?","Where are you from?"],0],
["How much does it cost?",["3 euros","2 euros","5 euros"],0]
]},
phrases:[["Ma ei saa aru.","I don't understand."],["Palun korrake!","Please repeat!"],["Palun rääkige aeglasemalt.","Please speak more slowly."],["Mida see tähendab?","What does this mean?"],["Kuidas on eesti keeles …?","How do you say … in Estonian?"],["Head päeva!","Have a nice day!"]]
});

U({
id:"a1-03", level:"A1", title:"Kas te räägite eesti keelt?", en:"Do you speak Estonian?", topic:"Countries, languages, questions",
src:["Tere! ch. 3","E nagu Eesti ch. 2","Teach Yourself unit 2"],
vocab:[
["eesti keel","Estonian (language)","","Eesti keel on ilus.","Estonian is beautiful."],
["inglise keel","English","","Ma räägin inglise keelt.","I speak English."],
["vene keel","Russian","","Ta oskab vene keelt.","She knows Russian."],
["türgi keel","Turkish","","Türgi keel on lihtne.","Turkish is easy."],
["soome keel","Finnish","","Soome keel on sarnane.","Finnish is similar."],
["saksa keel","German","","Saksa keel on raske.","German is difficult."],
["Eesti","Estonia","","Eesti on väike riik.","Estonia is a small country."],
["Aserbaidžaan","Azerbaijan","","Ma olen pärit Aserbaidžaanist.","I'm from Azerbaijan."],
["Soome","Finland","","Soome on Eesti naaber.","Finland is Estonia's neighbour."],
["Venemaa","Russia","","Venemaa on suur.","Russia is big."],
["Türgi","Turkey","","Türgis on soe.","It's warm in Turkey."],
["eestlane","Estonian (person)","eestlane, eestlase, eestlast","Ta on eestlane.","She is Estonian."],
["riik","country, state","riik, riigi, riiki","Mis riigist sa oled?","What country are you from?"],
["keel","language; tongue","keel, keele, keelt","Mis keelt sa räägid?","What language do you speak?"],
["pärit olema","to be from","","Kust te pärit olete?","Where are you from?"],
["mis?","what?","","Mis see on?","What is this?"],
["kus?","where?","","Kus sa elad?","Where do you live?"],
["kust?","where from?","","Kust sa tuled?","Where are you coming from?"],
["kuidas?","how?","","Kuidas sa elad?","How are you doing?"],
["kas","(yes/no question word)","","Kas sa räägid eesti keelt?","Do you speak Estonian?"],
["hästi","well","","Sa räägid hästi!","You speak well!"],
["raske","difficult","","Grammatika on raske.","Grammar is hard."],
["lihtne","easy, simple","","See on lihtne.","That's easy."],
["üldse mitte","not at all","","Ma ei räägi üldse.","I don't speak at all."]
],
grammar:[
{id:"kas", title:"Yes/no questions with kas", body:`
<p>To make a yes/no question, simply put <b>kas</b> at the start. Word order stays the same.</p>
<p>Sa räägid eesti keelt. → <b>Kas</b> sa räägid eesti keelt?</p>
<p>Short answers repeat the verb: <i>Jah, räägin.</i> / <i>Ei, ei räägi.</i></p>
<p>Questions with a question word (<b>kes, mis, kus, kust, kuidas</b>) do <b>not</b> use kas: <i>Kus sa elad?</i></p>`,
drills:[
["___ te olete eestlane?","kas","yes/no question","Are you Estonian?"],
["___ sa elad? — Tallinnas.","kus","where","Where do you live?"],
["___ te pärit olete? — Bakuust.","kust","where from","Where are you from?"],
["___ see on? — See on Mari.","kes","who","Who is this?"],
["___ see on? — See on raamat.","mis","what","What is this?"],
["___ läheb? — Hästi!","kuidas","how","How is it going?"]
]},
{id:"keelt", title:"“I speak Estonian” = räägin eesti keelt", body:`
<p>Languages are <b>adjective + keel</b>: <i>eesti keel, inglise keel, vene keel</i>. The first word never changes.</p>
<p>After verbs like <b>rääkima, oskama, õppima</b>, use the form <b>keelt</b> (partitive — you'll learn this case properly in unit 5):</p>
<p>Ma räägin eesti <b>keelt</b>. · Ta õpib soome <b>keelt</b>. · Kas sa oskad türgi <b>keelt</b>?</p>
<p>But as a subject: <i>Eesti <b>keel</b> on raske.</i></p>
<p>Where you are <b>from</b>: <b>pärit + -st</b> (or -lt): <i>Ma olen pärit Eesti<b>st</b>, Türgi<b>st</b>, Soome<b>st</b>.</i></p>`,
drills:[
["Ma räägin eesti ___.","keelt","after rääkima","I speak Estonian."],
["Eesti ___ on ilus.","keel","subject","Estonian is beautiful."],
["Kas sa oskad inglise ___?","keelt","after oskama","Do you know English?"],
["Ma olen pärit ___. (Türgi)","Türgist","-st","I'm from Turkey."],
["Ta on pärit ___. (Soome)","Soomest","-st","She's from Finland."],
["Me õpime eesti ___ iga päev.","keelt","after õppima","We study Estonian every day."]
]}
],
dialogue:{title:"Meeting a neighbour", lines:[
["Naaber","Tere! Kas te elate siin?","Hello! Do you live here?"],
["Ayan","Jah, me elame kolmandal korrusel.","Yes, we live on the third floor."],
["Naaber","Kust te pärit olete?","Where are you from?"],
["Ayan","Ma olen pärit Aserbaidžaanist.","I'm from Azerbaijan."],
["Naaber","Te räägite hästi eesti keelt!","You speak Estonian well!"],
["Ayan","Aitäh! Ma õpin iga päev. Aga grammatika on raske.","Thanks! I study every day. But grammar is hard."],
["Naaber","Jah, eesti keel ei ole lihtne. Aga te räägite väga hästi!","Yes, Estonian isn't easy. But you speak very well!"]
], qs:[
["Where does Ayan live?",["on the third floor","in Tartu","on the first floor"],0],
["What does Ayan say is hard?",["grammar","pronunciation","the neighbours"],0],
["“Kust te pärit olete?” asks…",["where you are from","where you live","what you do"],0]
]},
phrases:[["Kust te pärit olete?","Where are you from?"],["Ma olen pärit …","I'm from …"],["Ma räägin natuke eesti keelt.","I speak a little Estonian."],["Kas te räägite inglise keelt?","Do you speak English?"],["Ma õpin eesti keelt.","I'm learning Estonian."]]
});

U({
id:"a1-04", level:"A1", title:"Minu nimi on…", en:"My name is…", topic:"Genitive case, plural, possession",
src:["Tere! ch. 4","Teach Yourself unit 2","E nagu Eesti ch. 2–3"],
vocab:[
["nimi","name","nimi, nime, nime","Mis su nimi on?","What's your name?"],
["eesnimi","first name","eesnimi, eesnime, eesnime","Minu eesnimi on Ayan.","My first name is Ayan."],
["perekonnanimi","surname","perekonnanimi, -nime, -nime","Kirjutage oma perekonnanimi.","Write your surname."],
["maja","house","maja, maja, maja","See on meie maja.","This is our house."],
["korter","apartment","korter, korteri, korterit","Meie korter on väike.","Our apartment is small."],
["kontor","office","kontor, kontori, kontorit","Kus on sinu kontor?","Where's your office?"],
["raamat","book","raamat, raamatu, raamatut","See on minu raamat.","This is my book."],
["telefon","phone","telefon, telefoni, telefoni","Kelle telefon see on?","Whose phone is this?"],
["arst","doctor","arst, arsti, arsti","Arsti kabinet on siin.","The doctor's office is here."],
["kass","cat","kass, kassi, kassi","Meie kassi nimi on Agla.","Our cat's name is Agla."],
["koer","dog","koer, koera, koera","Naabri koer on suur.","The neighbour's dog is big."],
["auto","car","auto, auto, autot","Kelle auto see on?","Whose car is this?"],
["linn","town, city","linn, linna, linna","Tallinn on ilus linn.","Tallinn is a beautiful city."],
["tänav","street","tänav, tänava, tänavat","Mis tänaval sa elad?","What street do you live on?"],
["aadress","address","aadress, aadressi, aadressi","Mis on teie aadress?","What's your address?"],
["number","number","number, numbri, numbrit","Mis on sinu telefoninumber?","What's your phone number?"],
["töö","work, job","töö, töö, tööd","Minu töö on huvitav.","My job is interesting."],
["kelle?","whose?","","Kelle raamat see on?","Whose book is this?"],
["see","this, it","","See on minu kass.","This is my cat."],
["need","these","","Need on minu sõbrad.","These are my friends."],
["oma","own (my own, your own…)","","Ütle oma nimi.","Say your name."],
["ilus","beautiful","","Ilus nimi!","Beautiful name!"]
],
grammar:[
{id:"gen", title:"Genitive (omastav): whose? — kelle? mille?", body:`
<p>The <b>genitive</b> shows possession and is the base for almost all other cases. It answers <b>kelle?</b> (whose?) and <b>mille?</b> (of what?).</p>
<p>The genitive singular <b>always ends in a vowel</b>. Sometimes it's the same as the basic form, sometimes the word changes. That's why books list it: <i>sõber – <b>sõbra</b></i>, <i>mees – <b>mehe</b></i>.</p>
<table><tr><th>basic (nimetav)</th><th>genitive (omastav)</th></tr>
<tr><td>maja</td><td>maja</td></tr><tr><td>korter</td><td>korteri</td></tr><tr><td>arst</td><td>arsti</td></tr><tr><td>nimi</td><td>nime</td></tr><tr><td>naine</td><td>naise</td></tr><tr><td>mees</td><td>mehe</td></tr><tr><td>sõber</td><td>sõbra</td></tr><tr><td>laps</td><td>lapse</td></tr></table>
<p>The owner comes <b>first</b>: <i><b>Mari</b> auto</i> (Mari's car), <i><b>arsti</b> kabinet</i> (the doctor's office), <i><b>naabri</b> koer</i> (the neighbour's dog). Names ending in a consonant get <b>-i</b>: <i>Ayan<b>i</b> raamat</i>, <i>Elshan<b>i</b> telefon</i>.</p>`,
drills:[
["See on ___ auto. (mees)","mehe","mees → mehe","This is the man's car."],
["___ nimi on Agla. (kass)","kassi","kass → kassi","The cat's name is Agla."],
["See on ___ kabinet. (arst)","arsti","arst → arsti","This is the doctor's office."],
["Kus on ___ raamat? (õpetaja)","õpetaja","same form","Where is the teacher's book?"],
["___ koer on suur. (naaber)","naabri","naaber → naabri","The neighbour's dog is big."],
["See on ___ telefon. (naine)","naise","naine → naise","This is the woman's phone."],
["See on ___ raamat. (Ayan)","Ayani","name + i","This is Ayan's book."],
["___ ema on arst. (sõber)","sõbra","sõber → sõbra","My friend's mother is a doctor."],
["Mis on ___ number? (korter)","korteri","korter → korteri","What's the apartment number?"]
]},
{id:"poss", title:"minu, sinu, tema… — my, your, his/her", body:`
<p>Possessive words are simply the <b>genitive of the pronouns</b>:</p>
<table><tr><th>long</th><th>short</th><th></th></tr>
<tr><td>minu</td><td>mu</td><td>my</td></tr><tr><td>sinu</td><td>su</td><td>your (sg.)</td></tr><tr><td>tema</td><td>ta</td><td>his / her</td></tr>
<tr><td>meie</td><td>me</td><td>our</td></tr><tr><td>teie</td><td>te</td><td>your (pl./polite)</td></tr><tr><td>nende</td><td>—</td><td>their</td></tr></table>
<p><i>Mis su nimi on?</i> · <i>Minu nimi on Elshan.</i> · <i>See on nende maja.</i></p>`,
drills:[
["___ nimi on Ayan. (my, long)","minu","my","My name is Ayan."],
["Mis ___ nimi on? (your sg., short)","su","your, short","What's your name?"],
["See on ___ maja. (their)","nende","their","This is their house."],
["Kas see on ___ auto? (your, polite, long)","teie","polite your","Is this your car?"],
["___ kass on väga ilus. (our, long)","meie","our","Our cat is very beautiful."]
]},
{id:"plur", title:"Plural: genitive + -d", body:`
<p>The basic plural is easy: take the <b>genitive singular</b> and add <b>-d</b>.</p>
<table><tr><th>sg.</th><th>genitive</th><th>plural</th></tr>
<tr><td>maja</td><td>maja</td><td>maja<b>d</b></td></tr><tr><td>sõber</td><td>sõbra</td><td>sõbra<b>d</b></td></tr><tr><td>mees</td><td>mehe</td><td>mehe<b>d</b></td></tr><tr><td>laps</td><td>lapse</td><td>lapse<b>d</b></td></tr><tr><td>arst</td><td>arsti</td><td>arsti<b>d</b></td></tr></table>
<p>The verb goes plural too: <i>Laps on väike → Lapse<b>d</b> on väikse<b>d</b>.</i> (adjectives agree!)</p>`,
drills:[
["Need on minu ___. (sõber, plural)","sõbrad","sõbra + d","These are my friends."],
["___ on väikesed. (laps, plural)","lapsed","lapse + d","The children are small."],
["Kus on ___? (arst, plural)","arstid","arsti + d","Where are the doctors?"],
["Need ___ on uued. (maja, plural)","majad","maja + d","These houses are new."],
["___ räägivad. (mees, plural)","mehed","mehe + d","The men are talking."],
["Me oleme ___. (õpilane, plural)","õpilased","õpilase + d","We are students."]
]}
],
dialogue:{title:"At the reception", lines:[
["Administraator","Tere! Kuidas on teie nimi?","Hello! What is your name?"],
["Ayan","Minu nimi on Ayan Shamchiyeva.","My name is Ayan Shamchiyeva."],
["Administraator","Vabandust, kuidas palun? Mis on teie perekonnanimi?","Sorry? What is your surname?"],
["Ayan","Shamchiyeva. Ma kirjutan selle teile üles.","Shamchiyeva. I'll write it down for you."],
["Administraator","Aitäh. Ja teie telefoninumber?","Thank you. And your phone number?"],
["Ayan","Viis-kaks-kolm, neli-kuus, üks-null-üheksa.","5-2-3, 4-6, 1-0-9."],
["Administraator","Väga hea. Arsti kabinet on teisel korrusel.","Very good. The doctor's office is on the second floor."]
], qs:[
["What does the receptionist ask first?",["her name","her address","her age"],0],
["Where is the doctor's office?",["second floor","first floor","next door"],0]
]},
phrases:[["Mis su nimi on?","What's your name? (informal)"],["Kuidas on teie nimi?","What's your name? (polite)"],["Kuidas seda kirjutatakse?","How is that spelled?"],["Kelle … see on?","Whose … is this?"]]
});

U({
id:"a1-05", level:"A1", title:"Mis kell on?", en:"What time is it?", topic:"Numbers, time, partitive case",
src:["Tere! ch. 5","Teach Yourself unit 1 & 3","E nagu Eesti ch. 3"],
vocab:[
["null","zero"],["üks","one","üks, ühe, üht(e)"],["kaks","two","kaks, kahe, kaht(e)"],["kolm","three","kolm, kolme, kolme"],["neli","four","neli, nelja, nelja"],["viis","five","viis, viie, viit"],["kuus","six","kuus, kuue, kuut"],["seitse","seven","seitse, seitsme, seitset"],["kaheksa","eight","kaheksa, kaheksa, kaheksat"],["üheksa","nine","üheksa, üheksa, üheksat"],["kümme","ten","kümme, kümne, kümmet"],
["üksteist","eleven","","Kell on üksteist.","It's eleven o'clock."],
["kakskümmend","twenty","","Mul on kakskümmend eurot.","I have twenty euros."],
["sada","hundred","sada, saja, sadat","Sada eurot on palju.","A hundred euros is a lot."],
["tuhat","thousand","tuhat, tuhande, tuhandet","Tuhat inimest.","A thousand people."],
["kell","clock; o'clock; time","kell, kella, kella","Mis kell on?","What time is it?"],
["pool","half","","Kell on pool kolm.","It's half past two (2:30)."],
["veerand","quarter","","Kell on veerand viis.","It's quarter past four (4:15)."],
["kolmveerand","three quarters","","Kell on kolmveerand kuus.","It's quarter to six (5:45)."],
["minut","minute","minut, minuti, minutit","Viis minutit, palun!","Five minutes, please!"],
["tund","hour; lesson","tund, tunni, tundi","Tund kestab kaks tundi.","The lesson lasts two hours."],
["euro","euro","euro, euro, eurot","See maksab viis eurot.","It costs five euros."],
["mitu?","how many?","","Mitu last teil on?","How many children do you have?"],
["palju","much, many, a lot","","Palju õnne!","Congratulations! / Happy birthday!"],
["täpselt","exactly","","Kell on täpselt kaheksa.","It's exactly eight."],
["läbi","past (time)","","Viis minutit kolm läbi.","Five past three."]
],
grammar:[
{id:"part", title:"Partitive (osastav): keda? mida? mitu?", body:`
<p>The <b>partitive</b> is the most common case in Estonian. Three main uses at A1:</p>
<ol><li><b>After numbers 2 and up</b>: <i>kaks <b>eurot</b>, viis <b>minutit</b>, kolm <b>last</b></i>. (After <i>üks</i> use the basic form: <i>üks euro</i>.)</li>
<li><b>After many verbs</b> — the object of an ongoing action or of “love, like, want, need”: <i>Ma armastan <b>sind</b>. Ma loen <b>raamatut</b>. Ma õpin eesti <b>keelt</b>.</i></li>
<li><b>In negative sentences</b>, the object is always partitive: <i>Mul ei ole <b>autot</b>.</i></li></ol>
<p>The singular partitive ends in <b>-t, -d</b>, or <b>a vowel</b>. It's often unpredictable — learn it as the 3rd word in each list (<i>raamat, raamatu, <b>raamatut</b></i>).</p>
<table><tr><th>basic</th><th>genitive</th><th>partitive</th></tr>
<tr><td>maja</td><td>maja</td><td>maja</td></tr><tr><td>euro</td><td>euro</td><td>euro<b>t</b></td></tr><tr><td>raamat</td><td>raamatu</td><td>raamatu<b>t</b></td></tr><tr><td>töö</td><td>töö</td><td>töö<b>d</b></td></tr><tr><td>laps</td><td>lapse</td><td>las<b>t</b></td></tr><tr><td>tund</td><td>tunni</td><td>tund<b>i</b></td></tr></table>`,
drills:[
["See maksab kaks ___. (euro)","eurot","partitive after 2+","It costs two euros."],
["Oota viis ___! (minut)","minutit","after number","Wait five minutes!"],
["Mul on kaks ___. (laps)","last","laps → last","I have two children."],
["Ta loeb ___. (raamat)","raamatut","object of reading","She's reading a book."],
["Ma armastan ___. (sina)","sind","pronoun partitive","I love you."],
["Ma ei tea ___. (see)","seda","negation","I don't know that."],
["Tund kestab kaks ___. (tund)","tundi","tund → tundi","The lesson lasts two hours."],
["Ma otsin ___. (töö)","tööd","töö → tööd","I'm looking for work."],
["Mul ei ole ___. (auto)","autot","negation → partitive","I don't have a car."]
]},
{id:"time", title:"Telling the time", body:`
<p><b>Mis kell on?</b> — <b>Kell on</b> + number.</p>
<ul><li>3:00 — kell on <b>kolm</b></li><li>3:30 — kell on <b>pool neli</b> (“half <i>four</i>” — count towards the next hour, like in German/Russian!)</li><li>3:15 — kell on <b>veerand neli</b> (“a quarter of four”)</li><li>3:45 — kell on <b>kolmveerand neli</b></li><li>3:10 — <b>kümme minutit kolm läbi</b> (ten minutes past three)</li><li>3:50 — <b>kümne minuti pärast neli</b> (in ten minutes it's four)</li></ul>
<p><b>At</b> what time? — <b>kell</b> + number: <i>Tund algab kell kuus.</i> (The lesson starts at six.) Use the genitive for “at half”: <i>kell pool kaheksa.</i></p>`,
drills:[
["14:30 → Kell on pool ___.","kolm","next hour","It's half past two."],
["9:30 → Kell on pool ___.","kümme","next hour","It's half past nine."],
["7:15 → Kell on veerand ___.","kaheksa","next hour","It's quarter past seven."],
["5:45 → Kell on ___ kuus.","kolmveerand","three quarters","It's quarter to six."],
["8:00 → Kell on ___.","kaheksa","on the hour","It's eight o'clock."],
["4:05 → Viis minutit ___ läbi.","neli","past this hour","Five past four."]
]}
],
dialogue:{title:"Running late", lines:[
["Ayan","Elshan, mis kell on?","Elshan, what time is it?"],
["Elshan","Kell on veerand kaheksa.","It's quarter past seven."],
["Ayan","Oi! Tund algab kell pool kaheksa!","Oh! The lesson starts at half past seven!"],
["Elshan","Pole hullu. Buss tuleb viie minuti pärast.","No worries. The bus comes in five minutes."],
["Ayan","Kas sul on pilet?","Do you have a ticket?"],
["Elshan","Jah, mul on kaks piletit. Lähme!","Yes, I have two tickets. Let's go!"]
], qs:[
["What time is it now?",["7:15","7:30","8:15"],0],
["When does the lesson start?",["7:30","8:30","6:30"],0],
["How many tickets does Elshan have?",["two","one","none"],0]
]},
phrases:[["Mis kell on?","What time is it?"],["Mis kell tund algab?","What time does the lesson start?"],["Kui palju see maksab?","How much does it cost?"],["Oota natuke!","Wait a moment!"]]
});
