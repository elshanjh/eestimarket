// Original practice material in the format of the Harno A2 exam (reading, listening, writing, speaking).
EXAM = {
reading:[
{title:"Kuulutus: korter üürile", text:`ANNAN ÜÜRILE
Kahetoaline korter Kristiines, 3. korrus (lift olemas). 52 m², värske remont, mööbliga.
Üür 600 €/kuu + kommunaalmaksed (talvel u 140 €). Tagatisraha ühe kuu üür.
Lemmikloomad ei ole lubatud. Vaba alates 1. jaanuarist.
Helistage õhtuti pärast kella 18: 5551 2345, Mart.`,
qs:[["How many rooms does the apartment have?",["two","three","one"],0],
["Is there a lift?",["yes","no","not mentioned"],0],
["How much is the deposit?",["one month's rent","two months' rent","140 €"],0],
["Can you keep a cat?",["no","yes","only a small one"],0],
["When should you call?",["in the evening after 6","in the morning","any time"],0]]},
{title:"Teade trepikojas", text:`LUGUPEETUD ELANIKUD!
Neljapäeval, 12. detsembril kella 9.00–15.00 on majas sooja vee katkestus torutööde tõttu.
Palume sel ajal mitte kasutada pesumasinat.
Küsimuste korral helistage korteriühistu esimehele: 5512 3456.
Vabandame ebamugavuste pärast!
Korteriühistu juhatus`,
qs:[["What happens on Thursday?",["no hot water","no electricity","the lift is repaired"],0],
["For how long?",["9:00–15:00","the whole day","from 15:00"],0],
["What shouldn't residents use?",["the washing machine","the lift","the oven"],0],
["Who wrote the notice?",["the housing association board","the city","a neighbour"],0]]},
{title:"E-kiri sõbralt", text:`Tere, Ayan!
Aitäh kutse eest! Me tuleme laupäeval hea meelega teie poole õhtusöögile. Kahjuks jääme natuke hiljaks, sest Martinil on kuni kella kuueni trenn. Kas pool seitse sobib?
Ma võin kaasa võtta salati või magustoidu — ütle, mida sa eelistad. Ja kas teie maja uksekood on ikka sama?
Kohtumiseni!
Kati`,
qs:[["Why will Kati be late?",["Martin has training until 6","she's working","the bus is late"],0],
["What time does she suggest?",["6:30","6:00","7:30"],0],
["What does she offer to bring?",["salad or dessert","wine","flowers"],0],
["What does she ask about?",["the door code","the address","parking"],0]]},
{title:"Raamatukogu lahtiolekuajad", text:`TALLINNA KESKRAAMATUKOGU — KADRIORU HARUKOGU
E–R 11.00–19.00
L 11.00–17.00
P ja riigipühadel suletud
Lastele: muinasjututund igal kolmapäeval kell 17.
Eesti keele vestlusklubi täiskasvanutele: teisipäeviti kell 18.00, tasuta, eelregistreerimine ei ole vajalik.`,
qs:[["Is the library open on Sunday?",["no","yes, 11–17","only in the morning"],0],
["When is the Estonian conversation club?",["Tuesdays at 18","Wednesdays at 17","Saturdays"],0],
["Do you need to register in advance for the club?",["no","yes","only first time"],0],
["How much does the club cost?",["it's free","5 euros","depends"],0]]},
{title:"Lühike artikkel: talv Eestis", text:`Eesti talv on pikk ja pime. Detsembris on päev ainult umbes kuus tundi pikk. Paljud inimesed tunnevad end sel ajal väsinult. Arstid soovitavad talvel võtta D-vitamiini, käia iga päev õues ja liikuda. Populaarsed talvised tegevused on suusatamine, uisutamine ja saunas käimine. Kui talv on külm, saab mõnikord jalutada isegi jäätunud mere peal — aga seda tohib teha ainult siis, kui see on ametlikult lubatud.`,
qs:[["How long is the day in December?",["about 6 hours","about 8 hours","about 4 hours"],0],
["What do doctors recommend?",["vitamin D and going outside","sleeping more","eating more"],0],
["When can you walk on the frozen sea?",["only when officially allowed","always in January","never"],0]]}
],
listening:[
{title:"Telefonikõne arstile", lines:[
["Registraator","Perearstikeskus, tere!"],["Patsient","Tere! Minu poeg on haige, tal on palavik ja köha. Kas me saaksime täna arsti juurde?"],["Registraator","Täna on kõik ajad kahjuks täis. Homme kell kümme sobib?"],["Patsient","Homme kell kümme sobib. Poja nimi on Oliver Kask."],["Registraator","Selge. Kui palavik on väga kõrge, helistage perearsti nõuandeliinile 1220."]],
qs:[["Who is sick?",["the son","the daughter","the caller"],0],["When is the appointment?",["tomorrow at 10","today at 10","tomorrow at 2"],0],["What number to call if the fever is high?",["1220","112","1212"],0]]},
{title:"Teadaanne rongis", lines:[
["Diktor","Lugupeetud reisijad! Rong Tallinnast Tartusse saabub järgmisena Tapa jaama. Tehnilistel põhjustel hilineb rong umbes viisteist minutit. Vabandame! Kohvikvagun asub rongi keskel. Soovime teile meeldivat reisi!"]],
qs:[["Where is the train going?",["Tallinn → Tartu","Tartu → Tallinn","Tallinn → Narva"],0],["How late is the train?",["about 15 minutes","about 50 minutes","on time"],0],["Where is the café car?",["in the middle","at the front","at the end"],0]]},
{title:"Sõbrad planeerivad nädalavahetust", lines:[
["Mari","Kas sa tuled laupäeval meiega Lahemaale matkama?"],["Toomas","Tahaksin küll, aga laupäeval pean töötama. Kas pühapäev ei sobi?"],["Mari","Pühapäeval lubatakse vihma. Aga võime minna järgmisel nädalal."],["Toomas","Hea mõte! Järgmine laupäev olen vaba. Ma võtan auto."]],
qs:[["Why can't Toomas go on Saturday?",["he has to work","he's sick","he has no car"],0],["Why not Sunday?",["rain is forecast","Mari is busy","it's a holiday"],0],["What will Toomas bring?",["a car","food","a tent"],0]]}
],
writing:[
{task:"Your friend invited you to their birthday party on Saturday, but you can't come. Write a message (30–40 words): thank them, say why you can't come, and suggest another time to meet.",
model:`Tere, Kati!
Suur aitäh kutse eest! Kahjuks ma ei saa laupäeval tulla, sest me sõidame nädalavahetuseks Tartusse. Palju õnne sünnipäevaks! Kas saame järgmisel nädalal kokku? Näiteks kolmapäeval kohvikus?
Kallistan,
Ayan`,
check:["Greeting and signature","Thanks for the invitation (aitäh kutse eest)","Reason with sest","A suggestion with a day (-l: kolmapäeval)","Past/present tense used correctly"]},
{task:"You found an apartment listing. Write an email to the owner (40–50 words): introduce yourself, ask about the rent, utilities, pets, and when you could see the apartment.",
model:`Tere!
Minu nimi on Elshan ja ma nägin teie kuulutust internetis. Kas korter on veel vaba? Kui suur on üür ja kas kommunaalmaksed on hinna sees? Meil on kass — kas lemmikloomad on lubatud? Millal me saaksime korterit vaatama tulla?
Lugupidamisega
Elshan Jabrayilzade`,
check:["Polite greeting and closing (Lugupidamisega)","At least 3 questions with kas / kui / millal","Conditional for politeness (saaksime)","Partitive after numbers / negation if used"]},
{task:"Write about your last weekend (40–50 words): where you were, what you did, with whom, and how it was.",
model:`Eelmisel nädalavahetusel olime naisega kodus Tallinnas. Laupäeval käisime turul ja ostsime köögivilju. Õhtul tegime koos õhtusööki ja vaatasime filmi. Pühapäeval käisime mere ääres jalutamas. Ilm oli külm, aga päikseline. See oli väga tore ja rahulik nädalavahetus.`,
check:["Past tense (-sin, -sime, -s)","Time expressions (laupäeval, õhtul)","käima + -mas or -l/-s cases","Adjectives agreeing with nouns"]},
{task:"You are sick and can't come to your Estonian lesson. Write to your teacher (25–35 words): apologise, say what's wrong, and ask about homework.",
model:`Tere, õpetaja!
Vabandust, ma ei saa täna tundi tulla, sest olen haige. Mul on palavik ja kurk valus. Palun öelge, mis on kodutöö järgmiseks korraks.
Tänan!
Elshan`,
check:["Apology (vabandust)","Health phrases (mul on palavik / kurk valus)","Polite imperative (öelge)","Translative -ks (järgmiseks korraks)"]},
{task:"Fill in this form about yourself in full sentences: name, where you're from, where you live, how long you've lived in Estonia, what you do, what languages you speak, why you're learning Estonian.",
model:`Minu nimi on Ayan. Ma olen pärit Aserbaidžaanist. Ma elan Tallinnas, Mustamäel. Ma olen Eestis elanud kaks aastat. Ma õpin doktorantuuris ja olen teadlane. Ma räägin aserbaidžaani, vene ja inglise keelt. Ma õpin eesti keelt, sest tahan suhelda kolleegidega ja tunda end Eestis nagu kodus.`,
check:["pärit + -st","Perfect tense (olen elanud)","Languages with keelt","sest + reason","Elative/inessive for places"]}
],
speaking:[
{q:"Rääkige endast. (Tell about yourself.)", model:"Minu nimi on Elshan. Ma olen pärit Aserbaidžaanist ja elan Tallinnas koos naisega. Ma töötan turundusspetsialistina. Vabal ajal käin jõusaalis ja loen raamatuid."},
{q:"Kus te elate? Kirjeldage oma kodu.", model:"Me elame Tallinnas kahetoalises korteris. Korter on neljandal korrusel. Meil on väike köök, elutuba ja magamistuba. Maja lähedal on pood ja bussipeatus."},
{q:"Kuidas te eesti keelt õpite? Miks?", model:"Ma õpin eesti keelt iga päev umbes tund aega. Ma kasutan õpikuid ja rakendusi. Ma tahan eesti keelt osata, sest elan Eestis ja tahan rääkida inimestega nende emakeeles."},
{q:"Mida te eelmisel nädalavahetusel tegite?", model:"Eelmisel nädalavahetusel käisin sõpradega kinos. Pühapäeval koristasime kodu ja õhtul tegime koos süüa."},
{q:"Missugune on teie tavaline päev?", model:"Ma ärkan kell seitse. Hommikul joon kohvi ja söön hommikusööki. Siis töötan kodus. Lõunal lähen jalutama. Õhtul õpin eesti keelt või lähen trenni."},
{q:"Situation: You're at the pharmacy. You have a headache and a sore throat. Ask for medicine.", model:"Tere! Mul valutab pea ja kurk on valus. Kas teil on midagi peavalu ja kurguvalu vastu? Kas seda saab osta ilma retseptita? Kuidas ma pean seda võtma?"},
{q:"Situation: Call a restaurant and book a table for four people on Friday evening.", model:"Tere! Ma sooviksin laua broneerida neljale inimesele reedeks, kella seitsmeks õhtul. Kas teil on vaba laud? Minu nimi on Jabrayilzade. Aitäh!"},
{q:"Situation: Your neighbour plays loud music at night. Talk to them politely.", model:"Tere! Vabandage, ma elan teie all. Eile öösel oli muusika väga vali ja me ei saanud magada. Kas te võiksite öösel muusika vaiksemaks keerata? Aitäh!"},
{q:"Mis aastaaeg teile kõige rohkem meeldib ja miks?", model:"Mulle meeldib kõige rohkem suvi, sest siis on soe ja päevad on pikad. Suvel saab käia rannas ja matkamas. Talv on minu jaoks liiga pime."},
{q:"Rääkige oma perekonnast.", model:"Minu perekond ei ole väga suur. Minu sugulased elavad Aserbaidžaanis. Eestis elan ma koos naise ja meie kassiga. Kassi nimi on Agla."}
]
};
