{
/* ---------- data ---------- */
const UNITS = window.__UNITS;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
// if this browser/window can't actually reach the speech service, remember it and hide speaking exercises here
const SR_OFF = "eesti-sr-off";
const srOk = () => { try { return !!SR && !localStorage.getItem(SR_OFF); } catch { return !!SR; } };
const srFail = err => { if (["network", "service-not-allowed", "language-not-supported"].includes(err)) try { localStorage.setItem(SR_OFF, err); } catch { } };
(window.__X || []).forEach(([id, x]) => {
  const u = UNITS.find(v => v.id === id); if (!u) return;
  const have = new Set(u.vocab.map(r => r[0].toLowerCase()));
  (x.vocabAdd || []).forEach(r => { if (!have.has(r[0].toLowerCase())) { have.add(r[0].toLowerCase()); u.vocab.push(r); } });
  const hp = new Set((u.phrases || []).map(r => r[0])); u.phrases = u.phrases || [];
  (x.phrasesAdd || []).forEach(r => { if (!hp.has(r[0])) u.phrases.push(r); });
  (x.grammarAdd || []).forEach(g => { if (!u.grammar.some(h => h.id === g.id)) u.grammar.push(g); });
  ["src", "title", "en"].forEach(k => { if (x[k]) u[k] = x[k]; });
  u.book = Object.assign(u.book || {}, x);
});
UNITS.forEach(u => { u.dialogues = [u.dialogue, ...(window.__D || []).filter(d => d[0] === u.id).map(d => d[1])]; });

/* ---------- tap-a-word dictionary ---------- */
const LEXM = new Map(), STEM = new Map(), VSTEM = new Map();
const FUNC = { ma: "I", mina: "I", sa: "you", sina: "you", ta: "he / she", tema: "he / she", me: "we", meie: "we", te: "you (plural / polite)", teie: "you (plural / polite)", nad: "they", nemad: "they", mu: "my", minu: "my, of me", su: "your", sinu: "your", tema: "he / she; his / her", meie: "we; our", teie: "you; your", nende: "their", mul: "I have (at me)", minul: "I have", sul: "you have", sinul: "you have", tal: "he/she has", temal: "he/she has", meil: "we have", teil: "you have", neil: "they have", mulle: "to me", sulle: "to you", talle: "to him / her", meile: "to us", teile: "to you", neile: "to them", mind: "me", sind: "you", teda: "him / her", meid: "us", teid: "you", neid: "them", minust: "from / about me", sinust: "from / about you", temast: "from / about him / her", minuga: "with me", sinuga: "with you", temaga: "with him / her", ja: "and", ning: "and", aga: "but", või: "or", et: "that (conjunction)", kui: "when; if; how (+adj); than", sest: "because", siis: "then", ka: "also, too", ei: "not, no", pole: "isn't (= ei ole)", jah: "yes", on: "is, are", ole: "be (ei ole = isn't)", oli: "was", olid: "were", olin: "I was", olnud: "been", see: "this, it", need: "these", selle: "this (gen.)", seda: "this, it (part.)", seal: "there", siin: "here", sinna: "(to) there", siia: "(to) here", kes: "who", mis: "what", kus: "where", kuhu: "where to", kust: "where from", millal: "when", miks: "why", kuidas: "how", kas: "question word (yes/no question)", kelle: "whose", keda: "whom", mida: "what (part.)", mitu: "how many", palju: "a lot, much", väga: "very", natuke: "a little", veel: "still, more, else", juba: "already", ainult: "only", ka: "also", kõik: "everything, all", iga: "every", oma: "own", ise: "oneself", nii: "so", ju: "after all, you know", küll: "indeed", vist: "probably", isegi: "even", ära: "don't (sa); away/off (particle)", ärge: "don't (te)", ilma: "without", koos: "together", pärast: "after", enne: "before", kuni: "until", ilma: "without", tagasi: "back", edasi: "forward, on", kokku: "together, in total", üles: "up", alla: "down", sisse: "in", välja: "out", läbi: "through, over" };
const FORMSOF = new Map(); let lexBooks = false;
function lexAdd(word, base, en) { word = word.toLowerCase(); if (word && !LEXM.has(word)) LEXM.set(word, { base, en }); }
function lexEntry(et, forms, en) {
  et.split("/").map(x => x.trim().toLowerCase()).filter(Boolean).forEach(w => {
    const base = w.replace(/\s*\(.*?\)/g, "").trim(); if (!base) return;
    lexAdd(base, base, en);
    const f = (forms || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    if (f.length >= 3 && !FORMSOF.has(base) && !lexBooks && f.every(x => /^[a-zõäöüšž]+$/.test(x))) FORMSOF.set(base, f);
    if (base.includes(" ")) { base.split(" ").forEach(x => { if (x.length > 3 && !LEXM.has(x)) lexAdd(x, base, en + " (part of: " + base + ")"); }); return; }
    if (/m[a]$/.test(base) && f.length >= 3 && /(da|ta|a)$/.test(f[1])) {      // verb: ma, da, I-form
      const pres = f[2].replace(/n$/, ""), mast = base.slice(0, -2), dast = f[1].replace(/(da|ta|a)$/, "");
      f.forEach(x => lexAdd(x, base, en));
      VSTEM.set(pres, { base, en }); VSTEM.set(mast, { base, en }); if (dast) VSTEM.set(dast, { base, en });
    } else { f.forEach(x => lexAdd(x, base, en)); [base, f[1], f[2]].filter(Boolean).forEach(x => { if (!STEM.has(x)) STEM.set(x, { base, en }); }); }
  });
}
UNITS.forEach(u => u.vocab.forEach(r => lexEntry(r[0], r[2], r[1])));
lexBooks = true;   // the book glossaries are OCR'd: use them for meanings, not for generating answer options
(window.__LEX || []).forEach(r => lexEntry(r[0], r[1], r[2]));
Object.entries(FUNC).forEach(([w, en]) => lexAdd(w, w, en));
const IRR = { minema: "lähen läheb lähed läheme lähete lähevad lähme läks läksin läksid läksime läksite mine minge läinud mindi", tegema: "teen teeb teed teeme teete teevad tegin tegi tegid tegime tegite teinud tehakse tehti tehtud tee tehke teeks", nägema: "näen näeb näed näeme näete näevad nägin nägi nägid nägime näinud nähakse nähti näha", olema: "olen oled oleme olete olin olime olite oleks oleksin olla olge", tulema: "tulen tuleb tuled tuleme tulete tulevad tulin tuli tulid tulime tulnud tullakse tule tulge tulla", sööma: "söön sööb sööme sõin sõi sõid sõime söönud süüakse söödi süüa", jooma: "joon joob joome jõin jõi jõid jõime joonud juuakse joodi juua", panema: "panen paneb pani panin pannud pane pange panna", pidama: "pean peab peame peate peavad pidin pidi pidid pidanud pidi", võtma: "võtan võtab võtsin võttis võtnud võta võtke võtta", jääma: "jään jääb jäin jäi jäänud jää jääge jääda", saama: "saan saab saad saame saate saavad sain sai saanud saaks saaksin saada", käima: "käin käib käisin käis käinud käi käige käia" };
Object.entries(IRR).forEach(([b, fs]) => { const h = LEXM.get(b); if (h) fs.split(" ").forEach(f => lexAdd(f, b, h.en)); });
const PLACES = { tallinn: "Tallinn (capital of Estonia)", tartu: "Tartu (city)", pärnu: "Pärnu (city)", narva: "Narva (city)", haapsalu: "Haapsalu (town)", eesti: "Estonia; Estonian", soome: "Finland; Finnish", läti: "Latvia", leedu: "Lithuania", rootsi: "Sweden", saksamaa: "Germany", venemaa: "Russia", türgi: "Turkey; Turkish", aserbaidžaan: "Azerbaijan", istanbul: "Istanbul", ankara: "Ankara", baku: "Baku", itaalia: "Italy", inglismaa: "England", kristiine: "Kristiine (district of Tallinn)", lasnamäe: "Lasnamäe (district of Tallinn)", saaremaa: "Saaremaa (island)", hiiumaa: "Hiiumaa (island)" };
Object.entries(PLACES).forEach(([w, en]) => { lexAdd(w, w, en); if (!STEM.has(w)) STEM.set(w, { base: w, en }); });
Object.entries({ oi: "oh!", aa: "ah!", super: "super, great", eriti: "especially", sel: "this (short for selle)", sellel: "on this", selles: "in this", sellest: "about / from this", sellele: "to this", homseks: "for tomorrow", homseni: "until tomorrow", end: "oneself (= ennast)", ennast: "oneself", majja: "into the house (maja)" }).forEach(([w, en]) => lexAdd(w, w, en));
const NEND = ["iti", "ti", "dega", "tega", "desse", "tesse", "dest", "test", "dele", "tele", "delt", "telt", "del", "tel", "des", "tes", "deks", "teks", "deni", "teni", "dena", "tena", "deta", "teta", "sse", "ga", "ta", "ks", "ni", "na", "st", "lt", "le", "de", "te", "id", "s", "l", "d", "i", ""];
const VEND = ["ksime", "ksite", "ksid", "ksin", "sime", "site", "takse", "dakse", "tud", "dud", "nud", "mata", "mast", "mas", "mine", "vad", "sid", "sin", "ksin", "ks", "me", "te", "ma", "is", "ti", "di", "n", "d", "b", "s", "ge", "ke", "da", "ta", ""];
function lookup(w) {
  w = w.toLowerCase(); if (LEXM.has(w)) return LEXM.get(w);
  for (const e of NEND) if (w.endsWith(e) && w.length - e.length >= 2) { const st = w.slice(0, w.length - e.length); const h = STEM.get(st) || (e && LEXM.get(st)); if (h) return { ...h, form: true }; }
  for (const e of NEND) if (w.endsWith(e) && w.length - e.length >= 4) { const st = w.slice(0, w.length - e.length); if (/[aeiu]$/.test(st)) { const h = LEXM.get(st.slice(0, -1)) || STEM.get(st.slice(0, -1)); if (h) return { ...h, form: true }; } }
  for (const c of ["m", "ma", "mad", "mat", "maid", "mate", "mal", "mas", "mast", "maks"]) if (w.endsWith(c) && w.length > c.length + 3) { const st = w.slice(0, -c.length); const h = STEM.get(st) || STEM.get(st.replace(/e$/, "a")) || STEM.get(st.replace(/e$/, "")); if (h) return { ...h, form: true, en: h.en + " (comparative: more …)" }; }
  for (const e of VEND) if (w.endsWith(e) && w.length - e.length >= 2) { const h = VSTEM.get(w.slice(0, w.length - e.length)); if (h) return { ...h, form: true }; }
  const p = w.split("-"); if (p.length > 1) return lookup(p[p.length - 1]);
  return null;
}
const WORD_RE = /[A-Za-zÕÄÖÜŠŽõäöüšž]+(?:-[A-Za-zÕÄÖÜŠŽõäöüšž]+)*/g;
const EN_WORDS = new Set("the to you your my his her its our their is are was were be been am i he she it they we this that these those of and with from for at by an not do does did have has had will would can could should what who where when why how which there here into onto about than then also very just only some any every all no yes".split(" "));
const looksEnglish = t => (t.toLowerCase().match(/[a-z']+/g) || []).some(w => EN_WORDS.has(w)) && !/[õäöüšž]/i.test(t);
function wrapWords(root) {
  root.querySelectorAll(".tw").forEach(el => {
    const sel = el.dataset.twsel; const scopes = sel ? el.querySelectorAll(sel) : [el];
    scopes.forEach(sc => {
      const tw = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("button,.en,.w,input,textarea,summary,.sp") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
      nodes.forEach(n => {
        const t = n.nodeValue; if (!WORD_RE.test(t)) return; WORD_RE.lastIndex = 0;
        if (looksEnglish(t)) return;      // don't "translate" English text (to me, the house …) as if it were Estonian
        const frag = document.createDocumentFragment(); let last = 0, m;
        while ((m = WORD_RE.exec(t))) {
          const hit = lookup(m[0]); if (!hit) continue;
          frag.append(t.slice(last, m.index)); const sp = document.createElement("span"); sp.className = "w"; sp.textContent = m[0]; frag.append(sp); last = m.index + m[0].length;
        }
        if (last) { frag.append(t.slice(last)); n.replaceWith(frag); }
      });
    });
  });
}
function wordPop(sp) {
  closePop(); const w = sp.textContent, h = lookup(w); if (!h) return;
  const d = document.createElement("div"); d.className = "wpop";
  d.innerHTML = `<b>${esc(w)}</b>${h.form || h.base !== w.toLowerCase() ? ` <span class="mute small">← ${esc(h.base)}</span>` : ""}<div>${esc(h.en)}</div><button class="say" data-say="${esc(w)}" aria-label="Listen">🔊</button>`;
  document.body.append(d); sp.classList.add("on");
  const r = sp.getBoundingClientRect(), pw = d.offsetWidth;
  d.style.left = Math.max(8, Math.min(innerWidth - pw - 8, r.left + r.width / 2 - pw / 2)) + "px";
  d.style.top = (r.top + scrollY - d.offsetHeight - 8 < scrollY + 4 ? r.bottom + scrollY + 8 : r.top + scrollY - d.offsetHeight - 8) + "px";
}
function closePop() { document.querySelectorAll(".wpop").forEach(x => x.remove()); document.querySelectorAll(".w.on").forEach(x => x.classList.remove("on")); }
document.addEventListener("toggle", ev => { if (ev.target.classList && ev.target.classList.contains("ctx") && P) P.ctxClosed = !ev.target.open; }, true);
document.addEventListener("click", ev => { const sp = ev.target.closest(".w"); if (sp) { ev.stopPropagation(); wordPop(sp); } else if (!ev.target.closest(".wpop")) closePop(); }, true);
addEventListener("scroll", closePop, { passive: true });
window.__dbg = { get enEesti() { return enEesti; }, UNITS, lookup, WORD_RE, get mcFor() { return mcFor; }, get item() { return item; }, get clozeFor() { return clozeFor; } };
const UMAP = Object.fromEntries(UNITS.map(u => [u.id, u]));
const LEVELS = ["A1", "A2"];
const DAY = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
const INT = [0, 1, 2, 4, 8, 16, 32, 60];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

/* item access: v|unit|i (vocab), p|unit|i (phrase), g|unit|gid|i (grammar drill) */
function item(key) {
  const [t, uid, a, b] = key.split("|"); const u = UMAP[uid]; if (!u) return null;
  if (t === "v") { const r = u.vocab[+a]; if (!r) return null; return { t, key, u, et: r[0], en: r[1], forms: r[2] || "", ex: r[3] || "", exen: r[4] || "" }; }
  if (t === "p") { const r = u.phrases[+a]; if (!r) return null; return { t, key, u, et: r[0], en: r[1], forms: "", ex: "", exen: "" }; }
  if (t === "g") { const g = u.grammar.find(x => x.id === a); const d = g && g.drills[+b]; if (!d) return null; return { t, key, u, g, d }; }
  return null;
}
const vocabKeys = u => u.vocab.map((_, i) => `v|${u.id}|${i}`);
const phraseKeys = u => (u.phrases || []).map((_, i) => `p|${u.id}|${i}`);
const drillKeys = (u, g) => g.drills.map((_, i) => `g|${u.id}|${g.id}|${i}`);

function lessonsOf(u) {
  const half = Math.ceil(u.vocab.length / 2), L = [];
  L.push({ id: "w1", type: "words", title: "Words 1", sub: `${half} words`, keys: vocabKeys(u).slice(0, half) });
  u.grammar.forEach((g, i) => {
    if (i === 1) L.push({ id: "w2", type: "words", title: "Words 2", sub: `${u.vocab.length - half} words`, keys: vocabKeys(u).slice(half) });
    L.push({ id: "g:" + g.id, type: "grammar", title: g.title, sub: "Grammar", g });
  });
  if (u.grammar.length < 2) L.push({ id: "w2", type: "words", title: "Words 2", sub: `${u.vocab.length - half} words`, keys: vocabKeys(u).slice(half) });
  L.push({ id: "dlg", type: "dialogue", title: "Dialogue & phrases", sub: u.dialogue.title });
  const b = u.book || {};
  if (bookPractice(u).length) L.push({ id: "bk", type: "book", title: "Workbook practice", sub: "Questions, replies, transformations — exercise types from the books" });
  const talk = !!(srOk() && !muted("speak") && (b.talk || []).length);
  if (b.read || b.write || b.form || talk) L.push({ id: "rws", type: "rws", title: talk ? "Read, write & speak" : "Read & write", sub: [b.read && "reading", b.write && "writing", b.form && "form", talk && "speaking 🎤"].filter(Boolean).join(" · ") });
  L.push({ id: "test", type: "test", title: "Unit test", sub: "Pass with 80% · or test out" });
  const blk = blockOf(u);
  if (blk && blk[blk.length - 1] === u) L.push({ id: "cp", type: "checkpoint", title: `🏁 Checkpoint: units ${blockLabel(blk)}`, sub: "Mixed exam of these units + your weakest words · pass with 80% to move on" });
  return L;
}
// units come in blocks of 3 per level; after each block there is a checkpoint exam
function blockOf(u) { const lv = UNITS.filter(x => x.level === u.level), i = lv.indexOf(u), b = Math.floor(i / 3); return lv.slice(b * 3, b * 3 + 3); }
function blockLabel(blk) { const lv = UNITS.filter(x => x.level === blk[0].level); return `${blk[0].level} ${lv.indexOf(blk[0]) + 1}–${lv.indexOf(blk[blk.length - 1]) + 1}`; }
function buildCheckpoint(u) {
  const blk = blockOf(u), Q = [], first = UNITS.indexOf(blk[0]);
  blk.forEach(x => {
    const vs = pick(vocabKeys(x), 2).map(item);
    if (vs[0]) Q.push(mcFor(vs[0], "et"));
    if (vs[1]) Q.push(vs[1].et.split(" ").length > 4 ? mcFor(vs[1], "en") : typeFor(vs[1]));
    pick(x.grammar.flatMap(g => drillKeys(x, g)), 2).forEach(k => { const c = clozeFor(k, "type"); if (c) Q.push(c); });
    const ex = pick(x.vocab.filter(r => r[3] && r[4]), 1)[0]; if (ex) Q.push(sentFor(ex[3], ex[4]));
    const wb = pick(bookPractice(x).filter(e => e.t === "mcq" || e.t === "type"), 1)[0]; if (wb) Q.push(wb);
  });
  // your weakest items: from earlier units first (so units 1–3 come back at the 4–6 checkpoint), then from this block
  const inUnits = set => k => set.has(k.split("|")[1]);
  const earlier = new Set(UNITS.slice(0, first).map(x => x.id)), here = new Set(blk.map(x => x.id));
  const weak = set => Object.entries(S.srs).filter(([k, r]) => inUnits(set)(k) && r[3] > 0 && item(k)).sort((a, b) => (b[1][3] - b[1][2]) - (a[1][3] - a[1][2])).map(([k]) => k);
  const w = [...weak(earlier).slice(0, 5), ...weak(here).slice(0, 3)];
  w.slice(0, 7).forEach(k => Q.push(srsExercise(k)));
  return shuffle(Q.filter(Boolean));
}

/* ---------- state & storage ---------- */
const blank = () => ({ v: 1, xp: {}, done: {}, tests: {}, srs: {}, writing: {}, goal: 100, started: DAY() });
let S = blank(), store = { mode: "local", ref: null, profile: null, all: { profiles: {} } }, saveT = null, saving = false, dirty = false;
const LS = "eesti-keel-v1";
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } }
function save() { dirty = true; clearTimeout(saveT); saveT = setTimeout(flush, 1500); }
async function flush() {
  if (!dirty || !store.profile) return;
  store.all.profiles[store.profile] = S; store.all.last = store.profile;
  if (store.mode === "local") { lsSet(LS, store.all); dirty = false; cloudPush(); return; }
  if (saving) { save(); return; }
  saving = true; dirty = false;
  try { await store.ref.set(JSON.parse(JSON.stringify(store.all))); lsSet(LS + "-cache-" + store.uid, store.all); }
  catch (e) { dirty = true; if (e && e.code === "quota_exceeded") toast("Storage is full — progress may not be saved."); else setTimeout(save, 4000); }
  saving = false;
}
window.addEventListener("pagehide", () => { flush(); });
const today = () => S.xp[DAY()] || 0;
function addXP(n) { const d = DAY(); S.xp[d] = (S.xp[d] || 0) + n; save(); }
function streak() { let d = DAY(), n = 0; if (!S.xp[d]) d--; while (S.xp[d]) { n++; d--; } return n; }

function srsGet(k) { return S.srs[k]; }
function srsMark(k, ok) {
  const r = S.srs[k] || [0, DAY(), 0, 0];
  if (ok) { r[0] = Math.min(r[0] + 1, INT.length - 1); r[2]++; } else { r[0] = 1; r[3]++; }
  r[1] = DAY() + (ok ? INT[r[0]] : 0); S.srs[k] = r; save();
}
function srsAdd(k, box) { if (!S.srs[k]) { S.srs[k] = [box, DAY() + INT[box], 0, 0]; } }
const dueKeys = () => Object.entries(S.srs).filter(([k, r]) => r[1] <= DAY() && item(k)).sort((a, b) => a[1][1] - b[1][1] || a[1][0] - b[1][0]).map(([k]) => k);

/* ---------- audio ---------- */
let tts = null, etVoice = null;
function initVoices() {
  try {
    const vs = speechSynthesis.getVoices(); etVoice = vs.find(v => /^et/i.test(v.lang)) || null; if (etVoice) render();
  } catch { }
}
try { speechSynthesis.onvoiceschanged = initVoices; initVoices(); } catch { }
const hasAudio = () => !!(tts || etVoice);
// Claude's voice (inside the Claude app) only plays when started straight from a tap, so never delay it;
// the browser's own voice can wait a moment so it doesn't overlap the sound effect
function speakSoon(text, ms) { if (tts) speak(text); else setTimeout(() => speak(text), ms); }
async function speak(text) {
  if (tts) { try { await tts.speak(text, { language: "et" }); return; } catch (e) { if (e && e.code === "not_granted") { tts = null; render(); } if (!etVoice) return; } }
  if (etVoice) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = etVoice; u.lang = etVoice.lang; u.rate = .9; speechSynthesis.speak(u); } catch { } }
}
// short original sound effects, made in the browser (no audio files)
let actx = null;
const sfxOn = () => { try { return localStorage.getItem("eesti-sfx") !== "off"; } catch { return true; } };
function tone(f0, f1, t0, dur, type, vol) {
  const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur * .8);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + .02);
}
function sfx(kind) {
  if (!sfxOn() || muted("listen")) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume();
    if (kind === "ok") { tone(784, 784, 0, .13, "triangle", .25); tone(1175, 1175, .09, .24, "triangle", .25); tone(2350, 2350, .09, .18, "sine", .05); }
    else if (kind === "almost") { tone(660, 660, 0, .14, "triangle", .2); tone(880, 880, .1, .18, "triangle", .18); }
    else if (kind === "bad") { tone(220, 160, 0, .2, "square", .07); tone(175, 120, .14, .26, "square", .07); }
    else if (kind === "done") { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, i * .11, .22, "triangle", .22)); tone(1568, 1568, .44, .35, "sine", .06); }
  } catch { }
}
const ICON_SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const sayBtn = t => hasAudio() ? `<button class="say" data-say="${esc(t)}" aria-label="Listen">${ICON_SPK}</button>` : "";

/* ---------- answer checking ---------- */
const norm = s => String(s).toLowerCase().replace(/[.,!?;:"«»„“”()…¿¡]/g, "").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
const flat = s => norm(s).replace(/õ/g, "o").replace(/[äà]/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/š/g, "s").replace(/ž/g, "z");
function variants(et) { const v = new Set([et]); et.split(/\s*\/\s*/).forEach(x => x && v.add(x)); return [...v]; }
// short and long pronouns mean the same thing (ma = mina, mul = minul …), so either is accepted
const PRON = { mina: "ma", sina: "sa", tema: "ta", meie: "me", teie: "te", nemad: "nad", minu: "mu", sinu: "su", minul: "mul", sinul: "sul", temal: "tal", minule: "mulle", sinule: "sulle", temale: "talle", minult: "mult", sinult: "sult", temalt: "talt", pole: "ei ole" };
const canon = s => norm(s).split(" ").map(w => PRON[w] || w).join(" ");
const MUTE = "eesti-mute-";
const muted = k => { try { return +localStorage.getItem(MUTE + k) > Date.now(); } catch { return false; } };
const setMuted = k => { try { localStorage.setItem(MUTE + k, Date.now() + 3600e3); } catch { } };
const MOVABLE = new Set("täna homme eile ülehomme üleeile praegu nüüd kohe siis alati tavaliselt sageli tihti harva mõnikord vahel juba veel ka ju küll vist alles hommikul õhtul päeval öösel lõunal siin seal kodus tööl sel nädalal kuul aastal suvel talvel kevadel sügisel".split(" "));
function check(input, answers) {
  const n = norm(input); if (!n) return "bad";
  // a synonym of the answer is right too (aitäh = tänan, vabandust = vabandage …)
  answers = [...answers]; answers.slice().forEach(a => SYN.forEach(g => { if (g.includes(norm(a))) g.forEach(w => { if (!answers.includes(w)) answers.push(w); }); }));
  if (answers.some(a => norm(a) === n || canon(a) === canon(n))) return "ok";
  // Estonian word order is flexible: time/place words like "täna", "homme", "praegu" can stand in several places
  // ("Mis kuupäev täna on?" = "Mis kuupäev on täna?"), so the same words with only those moved are right too
  const toks = x => canon(x).split(" ").filter(Boolean);
  const nt = toks(n), bag = t => [...t].sort().join(" ");
  if (nt.length > 2 && answers.some(a => { const at = toks(a); return bag(at) === bag(nt) && at.filter(w => !MOVABLE.has(w)).join(" ") === nt.filter(w => !MOVABLE.has(w)).join(" "); })) return "ok";
  // polite extras (palun, vabandust, oi…) left out or added don't make a sentence wrong
  const OPT = new Set(["palun", "vabandust", "vabandage", "oi", "aa", "noh", "no", "ah"]);
  const core = x => canon(x).split(" ").filter(w => w && !OPT.has(w)).join(" ");
  if (core(n) && answers.some(a => core(a) === core(n))) return "ok";
  // a sentence with one or two small typos is "almost"
  if (n.split(" ").length >= 3 && answers.some(a => { const x = canon(a), y = canon(n); return lev(x, y) <= Math.max(2, Math.round(x.length * .08)); })) return "almost";
  // "mina/ma", "mina, ma", "mina or ma": giving several accepted forms at once is fine too
  if (answers.length > 1 && /[\/,;]|\s(või|or|ja)\s/.test(String(input))) {
    const parts = String(input).split(/[\/,;]|\s(?:või|or|ja)\s/).map(norm).filter(Boolean);
    if (parts.length > 1 && parts.every(x => answers.some(a => norm(a) === x || canon(a) === canon(x)))) return "ok";
  }
  if (answers.some(a => flat(a) === flat(n))) return "almost";
  return "bad";
}

/* ---------- exercise builders ---------- */
function vocabPool(u) { const lvl = UNITS.filter(x => x.level === u.level); return lvl.flatMap(x => vocabKeys(x)).map(item).filter(Boolean); }
// words that mean the same thing must never appear together as "right" and "wrong" options
const SYN = [["aitäh", "tänan", "tänu", "suur tänu", "suur aitäh", "tänud"], ["tere", "tervist", "tere päevast", "hei"], ["head aega", "nägemist", "nägemiseni", "hüvasti", "head aega / nägemist"], ["vabandust", "vabandage", "andke andeks", "anna andeks", "vabanda"], ["natuke", "veidi", "pisut"], ["sageli", "tihti"], ["jala", "jalgsi"], ["kolleeg", "töökaaslane"], ["ilus", "kena"], ["tore", "kena", "vahva"], ["kohe", "kohe-kohe"], ["väga hea", "suurepärane", "super"], ["auto", "masin"], ["ülemus", "juhataja"], ["arst", "doktor"], ["abikaasa", "mees"], ["abikaasa", "naine"]];
const senses = en => String(en || "").toLowerCase().replace(/\(.*?\)/g, "").split(/[,;\/]| or /).map(x => x.replace(/^(to|a|an|the)\s+/, "").replace(/[!?.…]/g, "").trim()).filter(Boolean);
function sameMeaning(a, b) {
  const ea = a.et.toLowerCase().trim(), eb = b.et.toLowerCase().trim();
  if (SYN.some(g => g.includes(ea) && g.includes(eb))) return true;
  const sa = senses(a.en), sb = senses(b.en);
  return sa.some(x => sb.includes(x)) || sa.some(x => sb.some(y => x.length > 3 && y.length > 3 && (x === y + "s" || y === x + "s")));
}
// a whole sentence should only compete with other sentences (and a question with other questions), never with single words
const isSentence = x => { const n = x.et.trim().split(/\s+/).length; return n >= 3 || (n >= 2 && /[?!.]$/.test(x.et.trim())); };
const isQuestion = x => /\?$/.test(x.et.trim());
function mcFor(it, dir) {
  const lvl = UNITS.filter(x => x.level === it.u.level);
  const all = lvl.flatMap(x => vocabKeys(x).concat(phraseKeys(x))).map(item).filter(Boolean);
  const pool = all.filter(o => o.key !== it.key && norm(o.en) !== norm(it.en) && norm(o.et) !== norm(it.et) && !sameMeaning(o, it) && isSentence(o) === isSentence(it));
  const sameKind = isSentence(it) ? pool.filter(o => isQuestion(o) === isQuestion(it)) : pool;
  const base = sameKind.length >= 3 ? sameKind : pool;
  const same = base.filter(o => o.u.id === it.u.id);
  const dis = same.length >= 3 ? pick(same, 3) : [...same, ...pick(base.filter(o => o.u.id !== it.u.id), 3 - same.length)];
  const f = dir === "en" ? (o => o.en) : (o => o.et);
  return { t: "mc", key: it.key, dir, prompt: dir === "en" ? it.et : it.en, say: dir === "en" ? it.et : "", answer: f(it), options: shuffle([f(it), ...dis.map(f)]) };
}
const typeFor = it => ({ t: "type", key: it.key, prompt: it.en, answers: variants(it.et), say: it.et, forms: it.forms });
// write a whole sentence: English → Estonian
const sentFor = (et, en, key) => et && en ? { t: "type", kind: "Write the sentence in Estonian", sent: true, key, prompt: en, answers: [et], say: et } : null;
function lev(a, b) { const m = a.length, n = b.length, d = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= n; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[n]; }
// mark which words of the correct sentence the learner missed or misspelt
function sentDiff(mine, right) {
  const got = norm(mine).split(" ").map(flat);
  return right.split(/\s+/).map(w => { const f = flat(norm(w)); return got.includes(f) ? esc(w) : `<mark class="miss">${esc(w)}</mark>`; }).join(" ");
}
function listenFor(it) { const m = mcFor(it, "en"); m.t = "listen"; return m; }
function tilesFor(et, en, u) {
  // lowercase every sentence-initial word (not just the first) so capitals don't give the order away
  const words = []; let start = true;
  et.split(/\s+/).filter(Boolean).forEach(raw => {
    let w = raw.replace(/[.,!?;:"«»„“”]/g, "");
    if (w) { if (start && !/^(Eesti|Tallinn|Tartu|Elshan|Ayan|Mari|Kati|Laura|Pille|Kadri|Andres|Toomas|Rimi|PÖFF|Agla|Shamchiyeva|Jabrayilzade|Baku|Aserbaidžaan|Türgi|Soome)/.test(w)) w = w.toLowerCase(); words.push(w); }
    start = /[.!?]$/.test(raw);
  });
  if (words.length < 3 || words.length > 9) return null;
  const others = vocabPool(u).map(o => o.et).filter(w => !/\s/.test(w) && !words.map(norm).includes(norm(w)));
  return { t: "tiles", et, en, words, tiles: shuffle([...words, ...pick(others, 2)]) };
}
const FORMS = {};
UNITS.forEach(u => u.vocab.forEach(r => { if (r[2] && r[2].includes(",")) { const f = r[2].split(",").map(x => x.trim()).filter(x => x && !x.startsWith("-") && !/[()]/.test(x)); FORMS[r[0].toLowerCase()] = f; } }));
const FAM = [["n", "d", "b", "me", "te", "vad"], ["s", "st", "sse", "l", "lt", "le", "ks", "ni", "na", "ta", "ga"], ["sin", "sid", "s", "sime", "site"], ["ksin", "ksid", "ks", "ksime", "ksite"]];
function endingSwaps(a) {
  if (/\s/.test(a)) return [];
  let best = null;
  FAM.forEach((f, fi) => f.forEach(e => { if (a.endsWith(e) && a.length - e.length >= 4 && (!best || e.length > best.e.length)) best = { e, fi }; }));
  if (!best) return [];
  const stem = a.slice(0, -best.e.length);
  return FAM[best.fi].filter(e => e !== best.e).map(e => stem + e);
}
// other forms of the SAME word, so a grammar question tests the ending, not the vocabulary
const IRR_FORMS = { kodu: ["koju"], kino: ["kinno"], pood: ["poodi"], maja: ["majja"], linn: ["linna"], kool: ["kooli"], töö: ["tööle", "tööl", "töölt"], meri: ["merre"], mägi: ["mäkke"] };
const DIR_GROUPS = [["juurde", "juures", "juurest"], ["vasakule", "vasakul", "vasakult"], ["paremale", "paremal", "paremalt"], ["koju", "kodus", "kodust"], ["sinna", "seal", "sealt"], ["siia", "siin", "siit"], ["kuhu", "kus", "kust"], ["üles", "üleval", "ülevalt"], ["alla", "all", "alt"], ["sisse", "sees", "seest"], ["välja", "väljas", "väljast"], ["ette", "ees", "eest"], ["taha", "taga", "tagant"], ["peale", "peal", "pealt"], ["kaugele", "kaugel", "kaugelt"], ["lähedale", "lähedal", "lähedalt"], ["vastu", "vastas", "vastast"]];
function sameWordForms(w) {
  const lw = w.toLowerCase();
  if (/\s/.test(lw)) return [];
  const g = DIR_GROUPS.find(x => x.includes(lw)); if (g) return g.filter(x => x !== lw);
  const h = lookup(lw); if (!h) return [];
  const base = h.base, f = FORMSOF.get(base); const out = new Set();
  if (f && /ma$/.test(base) && /(da|ta|a)$/.test(f[1])) {           // verb
    const pres = f[2].replace(/n$/, ""), mast = base.slice(0, -2);
    [base, f[1], pres + "n", pres + "d", pres + "b", pres + "me", pres + "te", pres + "vad", pres, base + "s", base + "st", pres + "ksin", pres + "ks"].forEach(x => out.add(x));
  } else if (f) {                                                    // noun / adjective
    const [nom, gen, part] = f;
    [nom, gen, part, gen + "s", gen + "st", gen + "l", gen + "lt", gen + "le", gen + "ga", gen + "ks", gen + "ni", gen + "na", gen + "d"].forEach(x => out.add(x));
    (IRR_FORMS[nom] || []).forEach(x => out.add(x));
  } else if (/[aeiuõäöü]$/.test(base) && base.length >= 3 && !FUNC[base] && !/ma$/.test(base) && !base.includes(" ")) {   // simple noun without listed forms (ema, kodu)
    [base, base + "s", base + "st", base + "l", base + "lt", base + "le", base + "ga", base + "ks", base + "d", ...(IRR_FORMS[base] || [])].forEach(x => out.add(x));
  }
  out.delete(lw);
  // keep the capital letter if the answer had one
  return [...out].map(x => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? x[0].toUpperCase() + x.slice(1) : x);
}
function phraseSwaps(a) {
  const ws = a.split(/\s+/); if (ws.length < 2 || ws.length > 3) return [];
  const per = ws.map(w => { let best = null; FAM.forEach((fam, fi) => fam.forEach(e => { if (w.endsWith(e) && w.length - e.length >= 2 && (!best || e.length > best.e.length)) best = { e, fi }; })); return best; });
  if (per.some(x => !x) || new Set(per.map(x => x.fi)).size !== 1) return [];
  return FAM[per[0].fi].filter(e => !per.some(x => x.e === e)).map(e => ws.map((w, i) => w.slice(0, -per[i].e.length) + e).join(" "));
}
function clozeFor(key, mode) {
  const it = item(key); if (!it) return null;
  const ans = it.d[1].split("|");
  let options = null;
  if (mode === "mc") {
    const bad = new Set(ans.map(norm));
    const m = it.d[0].match(/\(([^),]+)/), base = m ? m[1].trim().toLowerCase() : "";
    const fm = (FORMS[base] || []);
    // wrong options are only other forms of the same word (kodu → kodus / kodust / koju), never different words
    const real = [...new Set([...sameWordForms(ans[0]), ...fm])].filter(a => !bad.has(norm(a)) && !a.startsWith("-") && a.slice(0, 2).toLowerCase() === ans[0].slice(0, 2).toLowerCase());
    // prefer forms that answer the same kind of question: a "where" answer gets other where/where-to/where-from forms
    const PLACE = /(s|st|sse|l|lt|le)$/, a0 = ans[0].toLowerCase(), irr = Object.values(IRR_FORMS).flat();
    const fam = x => irr.includes(x.toLowerCase()) || PLACE.test(x.toLowerCase());
    const pref = fam(a0) ? real.filter(fam) : [];
    const caseSwaps = a => { const fam = FAM[1], e = [...fam].sort((x, y) => y.length - x.length).find(x => a.endsWith(x) && a.length - x.length >= 4); return e ? fam.filter(x => x !== e).map(x => a.slice(0, -e.length) + x) : []; };
    const made = real.length >= 2 || DIR_GROUPS.some(g => g.includes(a0)) ? [] : [...new Set([...caseSwaps(ans[0]), ...phraseSwaps(ans[0])])].filter(a => !bad.has(norm(a)) && !real.includes(a));
    const dis = [...new Set([...pick(pref, 3), ...pick(real, 3), ...pick(made, 3)])].slice(0, 3);
    if (dis.length >= 2) options = shuffle([ans[0], ...dis]);
  }
  return { t: "cloze", key, mode: options ? "mc" : "type", options, answers: ans, d: it.d, answer: ans[0] };
}
function srsExercise(k) {
  const it = item(k); const box = (srsGet(k) || [0])[0];
  if (it.t === "g") return clozeFor(k, box <= 1 ? "mc" : "type");
  if (box >= 3 && it.et.split(" ").length >= 3) return sentFor(it.et, it.en, k);
  if (box <= 2 || it.et.split(" ").length > 4) return mcFor(it, Math.random() < .5 ? "en" : "et");
  return typeFor(it);
}

const TF = ["Õige (true)", "Vale (false)"];
/* ---------- more exercise types in the style of E nagu Eesti ---------- */
const VOW = "aeiouõäöüy";
function syllables(w) {           // Estonian rule of thumb: a consonant right before a vowel starts a new syllable
  const out = []; let cur = "";
  for (let i = 0; i < w.length; i++) {
    const c = w[i], nx = w[i + 1];
    if (cur && !VOW.includes(c) && nx && VOW.includes(nx) && [...cur].some(x => VOW.includes(x))) { out.push(cur); cur = ""; }
    cur += c;
  }
  if (cur) out.push(cur); return out;
}
const OPP = [["suur","väike"],["raske","kerge"],["vana","noor"],["vana","uus"],["kallis","odav"],["soe","külm"],["hea","halb"],["kiire","aeglane"],["pikk","lühike"],["lai","kitsas"],["ilus","kole"],["rõõmus","kurb"],["lahti","kinni"],["vara","hilja"],["palju","vähe"],["alati","mitte kunagi"],["sisse","välja"],["algama","lõppema"],["ostma","müüma"],["andma","võtma"],["lõbus","igav"],["täis","tühi"],["puhas","must"],["õige","vale"],["terve","haige"],["hele","tume"],["kõrge","madal"],["lähedal","kaugel"],["üles","alla"],["päev","öö"],["hommik","õhtu"],["talv","suvi"],["avama","sulgema"],["tulema","minema"],["paremale","vasakule"],["ees","taga"],["rikas","vaene"],["tark","rumal"],["paks","õhuke"],["märg","kuiv"]];
const MORE_SYN = [["väga suur","tohutu"],["kiiresti","ruttu"],["ilus","kaunis"],["soovitus","nõuanne"],["töökaaslane","kolleeg"],["alustama","hakkama"],["helistama","telefoneerima"],["korter","elamine"],["auto","masin"]];
const VERBCHOICE = [
 ["Ma ___ iga päev tööl.", "käin", ["lähen","tulen"], "käima = go regularly (and come back): käin tööl"],
 ["Homme ma ___ Tartusse.", "lähen", ["käin","tulen"], "minema = go (somewhere away from here)"],
 ["Tule siia! — Kohe ___!", "tulen", ["lähen","käin"], "tulema = come (towards the speaker)"],
 ["Kas sa ___ eile kinos?", "käisid", ["läksid","tulid"], "käima (past): käisid kinos = you went to the cinema (and came back)"],
 ["Tund ___ kell üheksa.", "algab", ["alustab","lõpetab"], "algama = something begins by itself (no object)"],
 ["Õpetaja ___ tundi kell üheksa.", "alustab", ["algab","lõpeb"], "alustama = someone starts something (+ object)"],
 ["Film ___ kell kümme.", "lõpeb", ["lõpetab","alustab"], "lõppema = ends by itself"],
 ["Ma ___ töö kell viis.", "lõpetan", ["lõpen","algan"], "lõpetama = finish something (+ object)"],
 ["Ma ___ eesti keelt juba aasta.", "õpin", ["õpetan","õpib"], "õppima = learn; õpetama = teach"],
 ["Kadri ___ lastele inglise keelt.", "õpetab", ["õpib","õpetan"], "õpetama = teach (someone something)"],
 ["Ma ei ___ sinust aru.", "saa", ["tea","oska"], "aru saama = understand"],
 ["Kas sa ___ ujuda?", "oskad", ["tead","saad aru"], "oskama + da-infinitive = can, know how to"],
 ["Ma ei ___, kus ta elab.", "tea", ["oska","saa"], "teadma = know (a fact)"],
 ["Kahjuks ma pean kohtumise ära ___.", "ütlema", ["rääkima","tegema"], "ära ütlema = cancel, decline"],
 ["Ma ___ sõbraga juttu.", "ajan", ["räägin","teen"], "juttu ajama = chat"]];
const PROHIBIT = [
 ["Ei tohi suitsetada! (→ command, sa)", "Ära suitseta!", "ära + sa-command"],
 ["Ei tohi kõnniteel jalgrattaga sõita! (→ command, te)", "Ärge sõitke kõnniteel jalgrattaga!", "ärge + -ge/-ke command"],
 ["Ei tohi siin parkida! (→ command, te)", "Ärge parkige siin!", "ärge + -ge/-ke command"],
 ["Ei tohi hilineda! (→ command, sa)", "Ära hiline!", "ära + sa-command"],
 ["Ei tohi telefoniga rääkida! (→ command, te)", "Ärge rääkige telefoniga!", "ärge + -ge/-ke"],
 ["Ei tohi muru peal käia! (→ command, sa)", "Ära käi muru peal!", "ära + sa-command"]];
const PERSONS = ["ema","isa","vend","õde","sõber","naaber","õpetaja","arst","laps","poeg","tütar","kolleeg","ülemus","vanaema","vanaisa"];
const THINGS = [["auto","car"],["telefon","phone"],["kott","bag"],["raamat","book"],["korter","flat"],["kass","cat"],["jope","jacket"],["arvuti","computer"]];
const NUMS = [["kaks","two"],["kolm","three"],["neli","four"],["viis","five"],["kuus","six"],["kümme","ten"]];
const hashU = u => [...u.id].reduce((a, c) => a + c.charCodeAt(0), 0);
const knownUpTo = u => { const ix = UNITS.indexOf(u); return new Set(UNITS.slice(0, ix + 1).flatMap(x => x.vocab.map(r => r[0].toLowerCase()))); };
function misspell(w) {
  const tries = [[/õ/, "ö"], [/ö/, "õ"], [/ä/, "a"], [/ü/, "u"], [/(kk|tt|pp|ll|ss|mm|nn)/, m => m[0]], [/(aa|ee|ii|oo|uu)/, m => m[0]], [/([aeiu])([^aeiouõäöü])/, "$1$1$2"]];
  for (const [re, to] of shuffle(tries)) { if (re.test(w)) { const x = w.replace(re, to); if (x !== w) return x; } }
  return null;
}
function enEesti(u) {
  const Q = [], h = hashU(u), known = knownUpTo(u);
  // 1 · syllables → word (kap-sa-pi-ru-kas)
  const longW = u.vocab.filter(r => !/[\s\/(]/.test(r[0]) && syllables(r[0]).length >= 3);
  if (longW.length) { const r = longW[h % longW.length], sy = syllables(r[0]); Q.push({ t: "tiles", join: "", kind: "Put the syllables together", en: `“${r[1]}”`, tiles: shuffle([...sy]), words: sy, et: r[0] }); }
  // 2 · find the spelling mistake
  const exs = u.vocab.filter(r => r[3] && r[3].split(" ").length >= 3 && r[3].split(" ").length <= 7);
  if (exs.length) {
    const r = exs[(h + 1) % exs.length], ws = r[3].replace(/[.,!?]/g, "").split(" "), cand = ws.map((w, i) => [w, i]).filter(([w]) => w.length >= 4);
    if (cand.length) { const [w, i] = cand[h % cand.length], bad = misspell(w);
      if (bad) { const shown = ws.map((x, j) => j === i ? bad : x);
        Q.push({ t: "mcq", kind: "Find the spelling mistake", prompt: shown.join(" ") + ".", options: shown, answer: shown[i], note: `Correct spelling: ${w} — ${r[3]}` }); } }
  }
  // 3 · opposites / same meaning
  const opp = OPP.filter(([a, b]) => known.has(a) && known.has(b));
  if (opp.length) { const [a, b] = opp[h % opp.length], wrong = pick(OPP.flat().filter(x => x !== a && x !== b && known.has(x)), 3);
    if (wrong.length >= 2) Q.push({ t: "mcq", kind: "Choose the opposite", prompt: a, say: a, options: shuffle([b, ...wrong]), answer: b, note: `${a} ↔ ${b}` }); }
  const syn = [...SYN.filter(g => g.length >= 2).map(g => [g[0], g[1]]), ...MORE_SYN].filter(([a, b]) => known.has(a) || known.has(b));
  if (syn.length && h % 2) { const [a, b] = syn[h % syn.length], wrong = pick([...known].filter(x => x !== a && x !== b && !x.includes(" ") && !SYN.some(g => g.includes(x) && (g.includes(a) || g.includes(b)))), 3);
    Q.push({ t: "mcq", kind: "Which word means the same?", prompt: a, say: a, options: shuffle([b, ...wrong]), answer: b, note: `${a} = ${b}` }); }
  // 4 · number + noun (kolm raamatut)
  if (UNITS.indexOf(u) >= 4) {
    const nouns = u.vocab.map(r => r[0].toLowerCase()).filter(w => FORMSOF.has(w) && !/ma$/.test(w) && !w.includes(" "));
    if (nouns.length) { const w = nouns[h % nouns.length], [nom, gen, part] = FORMSOF.get(w), [n, nen] = NUMS[h % NUMS.length], en = (u.vocab.find(r => r[0].toLowerCase() === w) || [])[1] || w;
      const opts = [...new Set([`${n} ${part}`, `${n} ${nom}`, `${n} ${gen}`, `${n} ${gen}d`])];
      if (opts.length >= 3) Q.push({ t: "mcq", kind: "How many? Choose the right form", prompt: `${nen} × ${en.split(/[,;(]/)[0].trim()}`, options: shuffle(opts), answer: `${n} ${part}`, note: `After numbers (2, 3, 4…) the noun is in the partitive singular: ${n} ${part}.` }); }
  }
  // 5 · whose? (minu venna auto)
  if (UNITS.indexOf(u) >= 3) {
    const ps = PERSONS.filter(w => FORMSOF.has(w)); if (ps.length) {
      const w = ps[h % ps.length], [nom, gen, part] = FORMSOF.get(w), [thing, ten] = THINGS[(h + 3) % THINGS.length];
      Q.push({ t: "mcq", kind: "Whose is it? Choose the form", prompt: `See on minu ___ ${thing}. (${nom})`, options: shuffle([...new Set([gen, nom, part, gen + "l"])]), answer: gen, note: `The owner goes into the genitive: minu ${gen} ${thing} = my ${((UNITS.flatMap(x => x.vocab).find(r => r[0].toLowerCase() === nom) || [0, nom])[1]).split(/[,;(/]/)[0].trim()}'s ${ten}.` });
    }
  }
  // 6 · which verb fits?
  const vc = VERBCHOICE[h % VERBCHOICE.length]; Q.push({ t: "mcq", kind: "Which verb fits?", prompt: vc[0], options: shuffle([vc[1], ...vc[2]]), answer: vc[1], note: vc[3] });
  // 7 · "it is forbidden" → command
  if (UNITS.indexOf(u) >= 12) { const pr = PROHIBIT[h % PROHIBIT.length]; Q.push({ t: "type", kind: "Turn the rule into a command", prompt: pr[0].replace(/\s*\(.*\)$/, ""), task: pr[0].match(/\((.*)\)/)[1], goal: "", hint: pr[2], answers: [pr[1]] }); }
  return Q;
}
function bookPractice(u) {
  const b = u.book || {}, Q = enEesti(u);
  (b.qw || []).forEach(([s, a, w]) => Q.push({ t: "mcq", kind: "Which question asks about the bold part?", html: esc(s).replace(/\*([^*]+)\*/g, "<b class=\"hl\">$1</b>"), options: shuffle([a, ...w]), answer: a }));
  (b.reply || []).forEach(([q, o, c]) => Q.push({ t: "mcq", kind: "Choose the right reply", prompt: "— " + q, say: q, options: shuffle(o), answer: o[c] }));
  (b.signs || []).length > 3 && pick(b.signs, 4).forEach(([et, en]) => Q.push({ t: "mcq", kind: "What does this sign mean?", html: `<span class="sign">${esc(et)}</span>`, options: shuffle([en, ...pick(b.signs.filter(x => x[1] !== en), 3).map(x => x[1])]), answer: en }));
  (b.odd || []).forEach(([w, i, why]) => Q.push({ t: "mcq", kind: "Odd one out — which word doesn't belong?", prompt: w.join(" · "), options: shuffle(w), answer: w[i], note: why }));
  // true/false about the unit's reading text belongs next to that text, not here
  if (!b.read) (b.tf || []).forEach(([s, v, why]) => Q.push({ t: "mcq", kind: "True or false? (õige või vale)", prompt: s, say: s, options: TF, answer: TF[v ? 0 : 1], note: why }));
  (b.match || []).forEach(([l, r]) => Q.push({ t: "mcq", kind: (b.match[0][1].length < 8 && !b.match[0][1].includes(" ")) ? "Which part completes the word?" : "Match: which goes with it?", prompt: l + " + ?", options: shuffle([r, ...pick(b.match.filter(x => x[1] !== r), 3).map(x => x[1])]), answer: r, note: `${l} + ${r}` }));
  (b.scramble || []).forEach(w => { let s; do s = shuffle(w.split("")).join(""); while (s === w && w.length > 2); Q.push({ t: "type", kind: "Unscramble the word", prompt: s.split("").join(" "), answers: [w] }); });
  (b.tr || []).forEach(([src, ans, ins, en]) => { const m = src.match(/^(.*?)\s*\((?:→\s*)?([^)]*)\)\s*$/); Q.push({ t: "type", kind: "Change the sentence", prompt: m ? m[1] : src, task: m ? m[2] : "", goal: en, hint: ins, answers: ans.split("|") }); });
  (b.qbuild || []).forEach(([ws, a]) => Q.push({ t: "type", kind: "Make a question from these words", prompt: ws.join(" · "), hint: "change the forms as needed", answers: [a] }));
  if (b.order) Q.push({ t: "tiles", block: true, kind: b.order.title, en: "Tap the steps in the right order", tiles: shuffle(b.order.steps), words: b.order.steps, et: b.order.steps.join(" → "), cmp: true });
  return Q;
}
function buildLesson(u, L) {
  const Q = [];
  if (L.type === "words") {
    const its = L.keys.map(item);
    for (let i = 0; i < its.length; i += 4) {
      const grp = its.slice(i, i + 4);
      grp.forEach(it => Q.push({ t: "learn", key: it.key }));
      shuffle(grp).forEach(it => Q.push(mcFor(it, Math.random() < .5 ? "en" : "et")));
    }
    if (hasAudio() && !muted("listen")) pick(its, 2).forEach(it => Q.push(listenFor(it)));
    shuffle(its).forEach(it => Q.push(it.et.split(" ").length > 4 ? mcFor(it, "et") : typeFor(it)));
    const exs = shuffle(its.filter(it => it.ex && it.exen));
    exs.slice(0, 2).forEach(it => { const t = tilesFor(it.ex, it.exen, u); if (t) Q.push(t); });
    exs.slice(2, 4).forEach(it => Q.push(sentFor(it.ex, it.exen)));
  } else if (L.type === "grammar") {
    Q.push({ t: "note", g: L.g, uid: u.id });
    const ks = drillKeys(u, L.g);
    pick(ks, Math.min(3, ks.length)).forEach(k => { const c = clozeFor(k, "mc"); if (c) Q.push(c); });
    shuffle(ks).forEach(k => { const c = clozeFor(k, "type"); if (c) Q.push(c); });
  } else if (L.type === "dialogue") {
    Q.push({ t: "dialogue", u });
    const ctx = { title: u.dialogue.title, text: u.dialogue.lines.map(l => l[0] + ": " + l[1]).join("\n") };
    u.dialogue.qs.forEach(q => Q.push({ t: "mcq", prompt: q[0], options: shuffle(q[1]), answer: q[1][q[2]], ctx }));
    phraseKeys(u).forEach(k => Q.push({ t: "learn", key: k }));
    phraseKeys(u).forEach(k => Q.push(mcFor(item(k), "et")));
    const dl = shuffle(u.dialogue.lines.filter(l => l[1].split(" ").length >= 3 && l[1].split(" ").length <= 10));
    dl.slice(0, 2).map(l => tilesFor(l[1], l[2], u)).filter(Boolean).forEach(t => Q.push(t));
    dl.slice(2, 4).forEach(l => Q.push(sentFor(l[1], l[2])));
  } else if (L.type === "book") {
    bookPractice(u).forEach(e => Q.push(e));
  } else if (L.type === "rws") {
    const b = u.book;
    if (b.read) { Q.push({ t: "read", title: b.read.title, text: b.read.text, en: b.read.en || "" }); b.read.qs.forEach(q => Q.push({ t: "mcq", kind: "Reading — " + b.read.title, prompt: q[0], options: shuffle(q[1]), answer: q[1][q[2]], ctx: { title: b.read.title, text: b.read.text } }));
      (b.tf || []).forEach(([s, v, why]) => Q.push({ t: "mcq", kind: "True or false? (õige või vale)", prompt: s, say: s, options: TF, answer: TF[v ? 0 : 1], note: why, ctx: { title: b.read.title, text: b.read.text } })); }
    if (srOk() && !muted("speak")) (b.talk || []).forEach(([q, a]) => Q.push({ t: "talk", q, a }));
    if (b.form) Q.push({ t: "form", title: b.form.title, fields: b.form.fields });
    (b.write || []).forEach(w => Q.push({ t: "write", task: w.task, model: w.model, check: w.check, uid: u.id }));
  } else if (L.type === "test") {
    const vs = pick(vocabKeys(u), 5).map(item);
    vs.forEach((it, i) => Q.push(i % 2 || it.et.split(" ").length > 4 ? mcFor(it, i % 3 ? "et" : "en") : typeFor(it)));
    const ds = pick(u.grammar.flatMap(g => drillKeys(u, g)), 6);
    ds.forEach(k => { const c = clozeFor(k, "type"); if (c) Q.push(c); });
    const exr = shuffle(u.vocab.filter(r => r[3] && r[4]));
    const tl = exr.map(r => tilesFor(r[3], r[4], u)).filter(Boolean)[0]; if (tl) Q.push(tl);
    exr.slice(1, 3).forEach(r => Q.push(sentFor(r[3], r[4])));
    pick(bookPractice(u).filter(e => e.t === "mcq" || e.t === "type"), 3).forEach(e => Q.push(e));
  }
  return Q;
}

// how many words a good answer needs: a full sentence, unless the sample itself is shorter ("Suur tänu!")
const withName = t => String(t).replace(/\{NAME\}/g, store.profile || "Ayan");
const talkEn = t => { const m = window.__TALKEN || {}; const k = String(t); return m[k] ? withName(m[k]) : ""; };
// word-by-word meaning of what the microphone heard (a gloss, not a full translation)
const gloss = t => norm(t).split(" ").filter(Boolean).map(w => { const h = lookup(w); return h ? `${w} = ${h.en.split(/[;,]/)[0]}` : `${w} = ?`; }).join(" · ");
const talkNeed = e => Math.min(3, ...e.a.split("/").map(a => norm(a).split(" ").filter(Boolean).length));
function talkListen() {
  if (!SR || !P) return; try { P.rec && P.rec.abort(); } catch { }
  P.listening = true; P.stopping = false; P.heard = ""; P.done = []; P.micErr = ""; P.state = "ask"; P.result = null;
  talkSession(); render();
}
// one recognition run; the browser ends runs on its own after a pause, so we keep restarting until you stop
function talkSession() {
  const r = new SR(); P.rec = r; r.lang = "et-EE"; r.interimResults = true; r.continuous = true;
  let fin = "";
  r.onresult = ev => {
    let interim = ""; fin = "";
    for (let k = 0; k < ev.results.length; k++) { const t = ev.results[k][0].transcript; if (ev.results[k].isFinal) fin += " " + t; else interim += " " + t; }
    P.heard = [...P.done, fin, interim].join(" ").replace(/\s+/g, " ").trim(); render();
  };
  r.onerror = ev => {
    if (ev.error === "no-speech" && P.listening && !P.stopping) return;     // silence while holding: just keep listening
    P.micErr = ev.error === "aborted" ? "" : ev.error; srFail(ev.error);
    if (!srOk()) { const cur = P.i; P.q = P.q.filter((x, j) => j <= cur || x.t !== "talk"); }
    if (P.micErr) { P.listening = false; P.stopping = false; } render();
  };
  r.onend = () => {
    if (!P) return;
    if (fin.trim()) P.done.push(fin.trim());
    if (P.listening && !P.stopping && !P.micErr) { try { talkSession(); } catch { } return; }   // still talking: carry on
    if (P.stopping) { P.stopping = false; P.listening = false; P.heard = P.done.join(" ").trim() || P.heard; talkEval(); }
  };
  try { r.start(); } catch (err) { P.listening = false; P.micErr = String(err.message || err); render(); }
}
function talkStop() { if (!P || !P.listening) return; P.stopping = true; render(); try { P.rec && P.rec.stop(); } catch { talkEval(); } }
function talkEval() {
  const e = P.q[P.i];
  if (!P.heard.trim()) { if (!P.micErr) P.micErr = "no-speech"; render(); return; }
    const ws = norm(P.heard).split(" ").filter(Boolean), known = ws.filter(w => lookup(w)).length, ratio = known / ws.length;
    const sample = new Set(norm(withName(e.a)).split(" ")), qw = new Set(norm(e.q).split(" ")), shared = ws.filter(w => w.length > 3 && (sample.has(w) || qw.has(w))).length;
    const need = talkNeed(e), exact = withName(e.a).split("/").some(a => canon(a) === canon(P.heard));
    // the answer must also be about the question: share at least one real word (any form) with the question or the sample
    const lem = t => new Set(norm(t).split(" ").filter(w => w.length > 2 && !FUNC[w]).map(w => { const h = lookup(w); return h ? h.base : w; }));
    const want = new Set([...lem(e.q), ...lem(withName(e.a))]), got = [...lem(P.heard)];
    const relevant = exact || need < 3 || got.some(w => want.has(w));
    P.result = exact || (ws.length >= need && ratio >= .6 && relevant) ? "ok" : ws.length >= 1 && ratio >= .4 ? "almost" : "bad";
    P.talkmsg = P.result === "ok" ? `${ws.length} words, recognised as Estonian${shared ? ", using words from the question" : ""}. Check it answers the question — compare with the sample below.` : P.result === "almost" ? (ws.length < need ? "Good start — try to answer with a full sentence." : !relevant ? "That doesn't seem to answer the question. Use words from the question in your answer — look at the sample below." : "Some words weren't recognised as Estonian. Try again a bit slower.") : "The microphone didn't catch Estonian words. Try again, speaking slowly and clearly.";
    P.state = "shown"; P.total++; if (P.result === "ok") { P.right++; P.xp += 10; addXP(10); } else if (P.result === "almost") { P.xp += 4; addXP(4); }
    persist(); render();
}

/* ---------- the teacher bot: ask about what's on screen ---------- */
let tutor = { open: false, msgs: [], busy: false, key: "", sample: null, ctrl: null };
const strip = h => { const d = document.createElement("div"); d.innerHTML = String(h || ""); return d.textContent.replace(/\s+/g, " ").trim(); };
function screenContext() {
  const L = [];
  if (view.name === "player" && P && P.q && P.q[P.i]) {
    const e = P.q[P.i], u = P.meta && UMAP[P.meta.unit];
    if (u) L.push(`Unit: ${u.level} "${u.title}" (${u.en})`);
    if (e.key && e.key.startsWith("g|")) { const it = item(e.key); if (it && it.g) L.push(`Grammar topic: ${it.g.title}. Explanation shown in the app: ${strip(it.g.body).slice(0, 1500)}`); }
    if (e.t === "note" && e.g) L.push(`Grammar note on screen: ${e.g.title}. ${strip(e.g.body).slice(0, 1500)}`);
    L.push(`Exercise type: ${e.kind || e.t}`);
    const prompt = e.t === "cloze" ? e.d && e.d[0] + (e.d[2] ? ` (hint: ${e.d[2]})` : "") + (e.d[3] ? ` — meaning: "${e.d[3]}"` : "") : e.t === "tiles" ? `Build in Estonian: "${e.en}"` : e.t === "learn" ? (item(e.key) || {}).et + " = " + (item(e.key) || {}).en : e.t === "talk" ? e.q : strip(e.html) || e.prompt || e.q || e.title || "";
    if (prompt) L.push(`Question: ${prompt}`);
    if (e.goal) L.push(`Target meaning: "${e.goal}"${e.task ? ` (task: ${e.task})` : ""}`);
    if (e.options) L.push(`Options: ${e.options.join(" | ")}`);
    if (e.ctx) L.push(`Text the question is about: ${e.ctx.text.slice(0, 1200)}`);
    if (P.state !== "ask") {
      const mine = e.t === "tiles" ? (P.tiles || []).map(k => e.tiles[k]).join(" ") : P.sel != null ? P.sel : P.typed || P.heard || "";
      if (mine) L.push(`Learner's answer: ${mine}`);
      L.push(`Result: ${P.result === "ok" ? "correct" : P.result === "almost" ? "almost (small spelling slip)" : "wrong"}`);
      const right = e.answer || (e.answers && e.answers.join(" / ")) || e.et || e.a; if (right) L.push(`Correct answer: ${right}`);
    } else L.push("The learner has not answered yet — do not give away the answer unless they ask for it; give hints instead.");
  } else if (view.name === "rp" && view.rp) {
    const d = UMAP[view.rp.uid].dialogues[view.rp.k]; L.push(`Role-play dialogue "${d.title}": ` + d.lines.map(l => `${l[0]}: ${l[1]}`).join(" / "));
  } else L.push(`The learner is on the "${view.name}" page of the course${view.unit && UMAP[view.unit] ? `, unit "${UMAP[view.unit].title}"` : ""}.`);
  return L.join("\n");
}
const TUTOR_SYS = `You are a friendly, patient Estonian teacher inside a learning app for A1–A2 learners (they speak English, Azerbaijani and Turkish; they do NOT know Russian). Answer in simple English, short (2–6 sentences) unless asked for more. Explain the rule behind the answer, why the other option is wrong, and give 1–2 short Estonian example sentences with translations. When it helps, compare with Turkish (e.g. Estonian cases vs Turkish suffixes: -s ≈ -de/-da, -st ≈ -den/-dan, -sse ≈ -e/-a). If Estonian allows several answers, say so honestly. Never invent rules; if unsure, say so. Plain text only, no markdown headings.`;
function tutorKey() { return view.name === "player" && P ? (P.meta ? P.meta.unit + ":" + P.meta.lesson : "") + ":" + P.i : view.name; }
function tutorRender() {
  let fab = document.getElementById("tfab"), pane = document.getElementById("tpane");
  if (!store.profile) { if (fab) fab.remove(); if (pane) pane.remove(); return; }
  if (!fab) { fab = document.createElement("button"); fab.id = "tfab"; fab.setAttribute("aria-label", "Ask the teacher"); fab.innerHTML = "🦉"; fab.onclick = () => { tutor.open = !tutor.open; tutorRender(); }; document.body.append(fab); }
  if (!tutor.open) { if (pane) pane.remove(); fab.classList.remove("on"); return; }
  fab.classList.add("on");
  if (tutor.key !== tutorKey()) { tutor.key = tutorKey(); tutor.msgs = []; }
  if (!pane) { pane = document.createElement("div"); pane.id = "tpane"; document.body.append(pane); }
  const chips = view.name === "player" && P && P.state !== "ask" ? ["Why is this the right answer?", "Why was my answer wrong?", "Explain the grammar rule", "Give me more examples"] : view.name === "player" ? ["Give me a hint (not the answer)", "What does this sentence mean?", "Explain the grammar rule"] : ["Explain this to me", "Give me a tip for this topic"];
  pane.innerHTML = `<div class="thead"><b>🦉 Teacher</b><span class="small mute">sees the question on your screen</span><button class="tclose" aria-label="Close">✕</button></div>
  <div class="tmsgs">${tutor.msgs.length ? "" : `<p class="small mute" style="margin:4px 0 8px">Ask anything about this question — "why kodus and not koju?", "why is my answer wrong?", "what does -sse mean?"</p>`}</div>
  ${tutor.sample ? `<div class="tchips">${chips.map(c => `<button class="tchip">${esc(c)}</button>`).join("")}</div>
  <form class="tform"><input class="inp" id="tq" placeholder="Ask the teacher…" autocomplete="off"><button class="btn" ${tutor.busy ? "disabled" : ""}>Ask</button></form>` : `<p class="small" style="margin:6px 0">The teacher bot runs on Claude, so it works in the course copy inside the Claude app. Here you can open Claude with this question already filled in:</p><button class="btn wide" id="topen">Ask in Claude ↗</button>`}`;
  const box = pane.querySelector(".tmsgs");
  tutor.msgs.forEach(m => { const d = document.createElement("div"); d.className = "tmsg " + m.role; d.textContent = m.text; box.append(d); });
  box.scrollTop = box.scrollHeight;
  pane.querySelector(".tclose").onclick = () => { tutor.open = false; if (tutor.ctrl) tutor.ctrl.abort(); tutorRender(); };
  pane.querySelectorAll(".tchip").forEach(b => b.onclick = () => tutorAsk(b.textContent));
  const f = pane.querySelector(".tform"); if (f) f.onsubmit = ev => { ev.preventDefault(); const v = pane.querySelector("#tq").value.trim(); if (v) tutorAsk(v); };
  const o = pane.querySelector("#topen"); if (o) o.onclick = () => window.open("https://claude.ai/new?q=" + encodeURIComponent(`I'm learning Estonian (A1–A2) in my course app. Please explain like a teacher, in simple English.\n\n${screenContext()}\n\nMy question: why is it like this?`), "_blank");
}
async function tutorAsk(q) {
  if (!tutor.sample || tutor.busy) return;
  tutor.msgs.push({ role: "user", text: q }); const a = { role: "assistant", text: "…" }; tutor.msgs.push(a); tutor.busy = true; tutorRender();
  const convo = tutor.msgs.slice(0, -1).map((m, i) => ({ role: m.role, content: i === 0 ? `${TUTOR_SYS}\n\nWhat is on the learner's screen right now:\n${screenContext()}\n\nLearner's question: ${m.text}` : m.text }));
  tutor.ctrl = new AbortController();
  try {
    const r = await tutor.sample(convo, { cache: false, modelTier: "default", signal: tutor.ctrl.signal, onText: ({ text }) => { a.text = text; const last = document.querySelector("#tpane .tmsg.assistant:last-child"); if (last) { last.textContent = text; last.parentNode.scrollTop = 1e6; } } });
    a.text = r.text || a.text;
  } catch (e) { a.text = e && e.code === "rate_limited" ? "I need a short break — try again in a minute." : e && e.code === "not_granted" ? "The teacher needs your permission to use Claude. Tap Ask again and allow it." : e && e.name === "AbortError" ? a.text : "Sorry, something went wrong. Try again."; }
  tutor.busy = false; tutorRender();
}

/* ---------- hold-to-talk microphone button ---------- */
let micPress = 0;
document.addEventListener("pointerdown", ev => {
  if (!ev.target.closest || !ev.target.closest("#micbtn") || !P) return;
  ev.preventDefault(); micPress = Date.now();
  if (!P.listening) talkListen(); else talkStop();        // second tap stops (tap mode)
});
document.addEventListener("pointerup", ev => {
  if (!micPress) return; const held = Date.now() - micPress; micPress = 0;
  if (held > 450 && P && P.listening && !P.stopping) talkStop();   // held down: releasing ends the answer
});
document.addEventListener("contextmenu", ev => { if (ev.target.closest && ev.target.closest("#micbtn")) ev.preventDefault(); });

/* ---------- drag to reorder built tiles ---------- */
let drag = null, dragClickBlock = false;
document.addEventListener("pointerdown", ev => {
  const el = ev.target.closest && ev.target.closest("#built .tl");
  if (!el || !P || P.state !== "ask") return;
  drag = { el, from: +el.dataset.un, x: ev.clientX, y: ev.clientY, on: false, to: null, id: ev.pointerId };
});
document.addEventListener("pointermove", ev => {
  if (!drag || ev.pointerId !== drag.id) return;
  const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
  if (!drag.on && Math.hypot(dx, dy) < 8) return;
  if (!drag.on) { drag.on = true; drag.el.classList.add("dragging"); try { drag.el.setPointerCapture(ev.pointerId); } catch { } }
  ev.preventDefault();
  drag.el.style.transform = `translate(${dx}px,${dy}px)`;
  const others = [...document.querySelectorAll("#built .tl")].filter(t => t !== drag.el);
  others.forEach(t => t.classList.remove("ins-before", "ins-after"));
  let best = null, bd = Infinity;
  others.forEach(t => { const r = t.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, d = Math.hypot((ev.clientX - cx) / 2, ev.clientY - cy); if (d < bd) { bd = d; best = { t, after: ev.clientX > cx } }; });
  if (best) { best.t.classList.add(best.after ? "ins-after" : "ins-before"); drag.to = { k: +best.t.dataset.un, after: best.after }; }
}, { passive: false });
function endDrag(ev) {
  if (!drag || (ev && ev.pointerId !== drag.id)) return;
  const d = drag; drag = null;
  if (!d.on) return;                       // a plain tap: let the click remove the tile as before
  dragClickBlock = true; setTimeout(() => dragClickBlock = false, 0);
  if (d.to && P) {
    const arr = [...P.tiles], v = arr[d.from]; arr.splice(d.from, 1);
    let at = d.to.k > d.from ? d.to.k - 1 : d.to.k; if (d.to.after) at++;
    arr.splice(at, 0, v); P.tiles = arr; persist();
  }
  render();
}
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
document.addEventListener("click", ev => { if (dragClickBlock) { ev.stopPropagation(); ev.preventDefault(); dragClickBlock = false; } }, true);

/* ---------- role-play ---------- */
function rpNames() {
  const all = Object.keys((store.all && store.all.profiles) || {}), me = store.profile || "Person 1";
  return [me, all.find(n => n !== me) || "Partner"];
}
function rpOpen(uid, k) {
  const u = UMAP[uid], d = u.dialogues[k], sp = [...new Set(d.lines.map(l => l[0]))], assign = {};
  const nm = rpNames(); let n = 0;
  sp.forEach(x => { const j = nm.indexOf(x); assign[x] = j >= 0 ? j : -1; });
  sp.forEach(x => { if (assign[x] < 0) { const used = sp.filter(y => assign[y] >= 0).map(y => assign[y]); assign[x] = used.length === 1 ? 1 - used[0] : (n++) % 2; } });
  P = null; view = { ...view, name: "rp", unit: uid, rp: { uid, k, assign, mode: "read", i: -1, show: false } }; render(); scrollTo(0, 0);
}
function vRp() {
  const r = view.rp, u = UMAP[r.uid], d = u.dialogues[r.k], names = rpNames(), sp = [...new Set(d.lines.map(l => l[0]))];
  const back = `<button class="btn ghost" data-act="rpback" style="min-height:40px">← ${r.i < 0 ? esc(u.title) : "Setup"}</button>`;
  if (r.i < 0) return `${back}<h1 style="margin-top:14px">🎭 Role-play</h1>
  <p class="mute">Two people, one screen: each reads their own character out loud. Pass the phone or sit side by side.</p>
  <div class="card"><h3 style="margin-top:0">1 · Choose a dialogue</h3><div class="seg" style="margin:0">${u.dialogues.map((x, k) => `<button class="${k === r.k ? "on" : ""}" data-rpk="${k}">${esc(x.title)}</button>`).join("")}</div><p class="small mute" style="margin:8px 0 0">${esc(d.en || "")}${d.en ? " · " : ""}${d.lines.length} lines</p></div>
  <div class="card"><h3 style="margin-top:0">2 · Who reads which character?</h3>${sp.map(x => `<div class="row" style="margin:6px 0"><span><b>${esc(x)}</b> <span class="small mute">(${d.lines.filter(l => l[0] === x).length} lines)</span></span><div class="seg" style="margin:0">${names.map((n, i) => `<button class="${r.assign[x] === i ? "on" : ""}" data-rpa="${esc(x)}|${i}">${esc(n)}</button>`).join("")}</div></div>`).join("")}<button class="hintbtn" data-act="rpswap">⇄ Swap roles</button></div>
  <div class="card"><h3 style="margin-top:0">3 · Mode</h3><div class="seg" style="margin:0"><button class="${r.mode === "read" ? "on" : ""}" data-rpm="read">Read together</button><button class="${r.mode === "practice" ? "on" : ""}" data-rpm="practice">From memory</button></div>
  <p class="small mute" style="margin:8px 0 0">${r.mode === "read" ? "Each line appears in Estonian; the reader says it out loud. Translation is one tap away." : "You only see the English (what to say). Say it in Estonian first, then tap to check the Estonian line."}</p></div>
  <button class="btn wide" data-act="rpgo">Start</button>`;
  if (r.i >= d.lines.length) return `${back}<h1 style="margin-top:14px">Tubli! 🎉</h1><p class="mute">You finished “${esc(d.title)}”.</p>
  <div class="card dlg">${dlgHTML(u, false, d)}</div>
  <button class="btn wide" data-act="rpswapgo">⇄ Swap roles and play again</button>
  ${u.dialogues.length > 1 ? `<button class="btn wide ghost" style="margin-top:8px" data-act="rpnextd">Next dialogue in this unit</button>` : ""}
  <button class="btn wide ghost" style="margin-top:8px" data-go="dialogues">All dialogues</button>`;
  const L = d.lines[r.i], who = names[r.assign[L[0]]], hide = r.mode === "practice" && !r.show;
  const prev = d.lines.slice(Math.max(0, r.i - 3), r.i);
  return `${back}<div class="small mute" style="margin:12px 0 6px">${esc(d.title)} · line ${r.i + 1} of ${d.lines.length}</div><div class="bar"><i style="width:${r.i / d.lines.length * 100}%"></i></div>
  <div class="rpprev">${prev.map(l => `<div class="ln"><div><div class="sp">${esc(l[0])} · ${esc(names[r.assign[l[0]]])}</div><div class="tw">${esc(l[1])}</div></div></div>`).join("")}</div>
  <div class="card rpline p${r.assign[L[0]]}"><div class="rpwho">${esc(who)}'s turn <span class="mute">as ${esc(L[0])}</span></div>
  ${hide ? `<div class="small mute">Say this in Estonian:</div><div class="big" style="font-size:22px">${esc(L[2])}</div>` : `<div class="big tw" style="font-size:24px">${esc(L[1])} ${sayBtn(L[1])}</div><div class="small mute en" ${r.mode === "practice" ? "" : "hidden"}>${esc(L[2])}</div>`}</div>
  ${hide ? `<button class="btn wide" data-act="rpshow">I said it — show the Estonian</button>` : `<div class="row">${r.mode === "read" ? `<button class="btn ghost" data-act="rpen">Translation</button>` : ""}<button class="btn" style="flex:1" data-act="rpnext">${r.i === d.lines.length - 1 ? "Finish" : `Next → ${esc(names[r.assign[d.lines[r.i + 1][0]]])}`}</button></div>`}`;
}
function vDialogues() {
  return `<button class="btn ghost" data-go="home" style="min-height:40px">← Today</button><h1 style="margin-top:14px">🎭 Dialogues</h1><p class="mute">Pick a dialogue to read or act out together. Each unit has its book dialogue plus an extra one.</p>
  ${["A1", "A2"].map(lv => `<h2>${lv}</h2>${UNITS.filter(u => u.level === lv).map(u => `<div class="card" style="padding:12px 14px"><div class="small mute">${esc(u.title)}</div>${u.dialogues.map((d, k) => `<button class="tile" style="margin-top:6px;padding:10px 12px" data-rp="${u.id}|${k}"><b>${esc(d.title)}</b> <span class="small mute">${esc(d.en || "")} · ${d.lines.length} lines</span></button>`).join("")}</div>`).join("")}`).join("")}`;
}

/* ---------- speech recognition test ---------- */
const MIC_PHRASES = [["Tere!", "Hello!"], ["Aitäh, hästi!", "Thanks, fine!"], ["Ma elan Tallinnas.", "I live in Tallinn."], ["Mul on kass, tema nimi on Agla.", "I have a cat, her name is Agla."], ["Kas kaardiga saab maksta?", "Can I pay by card?"], ["Ma õpin eesti keelt juba kolm kuud.", "I've been learning Estonian for three months."], ["Sööme õhtul köögiviljasuppi.", "We're having vegetable soup tonight."], ["Homseks lubati lund ja külma.", "Snow and frost were forecast for tomorrow."], ["Soovin aega perearsti juurde.", "I'd like an appointment with the family doctor."], ["Need saapad on mulle täpselt parajad.", "These boots fit me perfectly."]];
let mic = { i: 0, state: "idle", heard: "", alts: [], conf: null, err: "", rec: null, log: [] };
function browserName() { const u = navigator.userAgent; return /Edg\//.test(u) ? "Edge" : /SamsungBrowser/.test(u) ? "Samsung Internet" : /CriOS|Chrome\//.test(u) ? "Chrome" : /Safari\//.test(u) ? "Safari" : /Firefox/.test(u) ? "Firefox" : "this browser"; }
function deviceName() { const u = navigator.userAgent; return /iPhone|iPad/.test(u) ? "iPhone/iPad" : /Android/.test(u) ? "Android" : /Mac/.test(u) ? "Mac" : /Windows/.test(u) ? "Windows" : "computer"; }
function micCompare(target, heard) {
  const t = norm(target).split(" "), h = norm(heard).split(" "), hf = h.map(flat);
  return t.map(w => ({ w, ok: h.includes(w) ? "ok" : hf.includes(flat(w)) ? "almost" : "bad" }));
}
function micStart() {
  if (!SR) return;
  try { if (mic.rec) mic.rec.abort(); } catch { }
  const r = new SR(); mic.rec = r; r.lang = "et-EE"; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
  mic.state = "listening"; mic.heard = ""; mic.alts = []; mic.conf = null; mic.err = ""; render();
  r.onresult = ev => {
    const res = ev.results[ev.results.length - 1]; mic.heard = Array.from(ev.results).map(x => x[0].transcript).join(" ");
    if (res.isFinal) { mic.alts = Array.from(res).slice(1).map(a => a.transcript); mic.conf = res[0].confidence; }
    render();
  };
  r.onerror = ev => { mic.err = ev.error; srFail(ev.error); mic.state = "idle"; render(); };
  r.onend = () => {
    if (mic.state === "listening") {
      mic.state = "idle";
      if (mic.heard) { const c = micCompare(MIC_PHRASES[mic.i][0], mic.heard); mic.log.push(c.filter(x => x.ok !== "bad").length / c.length); }
      render();
    }
  };
  try { r.start(); } catch (e) { mic.err = String(e.message || e); mic.state = "idle"; render(); }
}
const MIC_ERR = {
  "not-allowed": "The microphone is blocked. Allow microphone access for this site (the 🔒 or ⓘ icon next to the address), then try again. Inside the Claude app the microphone may be blocked completely — open the GitHub link in Chrome or Safari instead.",
  "service-not-allowed": "This browser doesn't allow speech recognition here. Try Chrome, or on iPhone check that Dictation is turned on (Settings → General → Keyboard). Speaking questions are now hidden in this window.",
  "no-speech": "I didn't hear anything. Speak a bit louder and closer to the microphone.",
  "audio-capture": "No microphone found.",
  "network": "This browser window can't reach the speech-recognition service. That happens inside the Claude app and in browsers like Brave or Opera. Open elshanjh.github.io/eestimarket in Chrome (computer/Android) or Safari (iPhone) instead. Speaking questions are now hidden in this window.",
  "language-not-supported": "This browser doesn't support Estonian speech recognition, so speaking questions are hidden here. Try Chrome.",
  "aborted": "Stopped."
};
function vMic() {
  const [et, en] = MIC_PHRASES[mic.i];
  if (SR && !srOk()) return `<button class="btn ghost" data-go="home" style="min-height:40px">← Today</button><h1 style="margin-top:14px">Microphone test</h1><div class="card"><p><b>Speaking is switched off in this window</b> because speech recognition failed here before (${esc(localStorage.getItem(SR_OFF) || "")}).</p><p class="small mute">If you've fixed it (other browser settings, internet, microphone permission), try again.</p><button class="btn wide" data-act="sron">Try speech recognition again</button></div>`;
  if (!SR) return `<button class="btn ghost" data-go="home" style="min-height:40px">← Today</button><h1 style="margin-top:14px">Microphone test</h1><div class="card"><p><b>${esc(browserName())} on ${esc(deviceName())} doesn't have speech recognition.</b></p><p class="small mute">Try Chrome (computer or Android) or Safari (iPhone / Mac). Firefox doesn't support it.</p></div>`;
  const cmp = mic.heard && mic.state === "idle" ? micCompare(et, mic.heard) : null;
  const score = cmp ? cmp.filter(x => x.ok !== "bad").length / cmp.length : 0;
  const avg = mic.log.length ? Math.round(mic.log.reduce((a, b) => a + b, 0) / mic.log.length * 100) : null;
  return `<button class="btn ghost" data-go="home" style="min-height:40px">← Today</button>
  <h1 style="margin-top:14px">Microphone test</h1>
  <p class="mute">Say the sentence out loud in Estonian. The app shows what your ${esc(browserName())} on ${esc(deviceName())} heard. Try a few — if most come out right, full speaking practice will work for you.</p>
  <div class="card" style="text-align:center">
    <div class="small mute">Sentence ${mic.i + 1} of ${MIC_PHRASES.length}</div>
    <div class="big" style="margin:8px 0">${esc(et)} ${sayBtn(et)}</div><div class="small mute">${esc(en)}</div>
    <button class="btn wide mic ${mic.state === "listening" ? "on" : ""}" data-act="${mic.state === "listening" ? "micstop" : "mic"}" style="margin-top:16px">${mic.state === "listening" ? "● Listening… tap to stop" : "🎤 Tap and speak"}</button>
    ${mic.heard ? `<div class="ex" style="text-align:left"><div class="small mute">It heard:</div><div style="font-size:20px">${mic.state === "listening" ? esc(mic.heard) + "…" : esc(mic.heard)}</div>${mic.alts.length ? `<div class="small mute">Other guesses: ${mic.alts.map(esc).join(" · ")}</div>` : ""}</div>` : ""}
    ${cmp ? `<div style="margin-top:12px;font-size:20px">${cmp.map(x => `<span class="mw ${x.ok}">${esc(x.w)}</span>`).join(" ")}</div><p class="${score === 1 ? "" : "mute"}" style="margin:8px 0 0"><b>${score === 1 ? "Õige! Every word was understood." : score >= .6 ? `Mostly understood (${Math.round(score * 100)}%). Red words weren't recognised.` : "Not recognised well. Try again a bit slower."}</b></p>` : ""}
    ${mic.err ? `<p class="small" style="color:var(--bad);margin-top:12px">${esc(MIC_ERR[mic.err] || "Error: " + mic.err)}</p>` : ""}
    <div class="row" style="margin-top:14px"><button class="btn ghost" style="flex:1" data-act="micprev" ${mic.i ? "" : "disabled"}>← Previous</button><button class="btn ghost" style="flex:1" data-act="micnext">Next sentence →</button></div>
  </div>
  ${avg != null ? `<div class="card"><p style="margin:0"><b>Your result so far: ${avg}%</b> of words recognised over ${mic.log.length} tr${mic.log.length === 1 ? "y" : "ies"} on ${esc(browserName())} / ${esc(deviceName())}.</p><p class="small mute" style="margin:6px 0 0">${avg >= 75 ? "That's good enough for speaking practice. 👍" : avg >= 50 ? "Usable, but expect some mistakes from the recogniser." : "Recognition is weak here — try another browser (Chrome works best for Estonian)."} Tell Claude this number and the browser.</p></div>` : ""}
  <p class="small mute">Note: in Chrome, your voice is sent to Google's speech service to be turned into text. Nothing is saved by this app.</p>`;
}

/* ---------- views ---------- */
let view = { name: "home", unit: null, level: "A1" }, P = null;
const app = () => $("#app");
function go(name, extra = {}) { if (P && name !== "player") P = null; view = { ...view, name, ...extra }; render(); window.scrollTo(0, 0); }

function nextLesson() {
  // continue from the unit you worked in last (e.g. you jumped ahead to A2), then wrap round to anything skipped
  let start = UNITS.findIndex(u => u.id === S.cur);
  if (start < 0) UNITS.forEach((u, k) => { if (lessonsOf(u).some(L => S.done[u.id + ":" + L.id]) || Object.keys(S.resume || {}).some(r => r.startsWith(u.id + ":"))) start = k; });
  start = Math.max(0, start);
  for (let k = 0; k < UNITS.length; k++) { const u = UNITS[(start + k) % UNITS.length]; for (const L of lessonsOf(u)) if (!S.done[u.id + ":" + L.id]) return { u, L }; }
  return null;
}
const unitPct = u => { const L = lessonsOf(u).filter(l => l.type !== "checkpoint"); return L.filter(l => S.done[u.id + ":" + l.id]).length / L.length; };
const learnedWords = () => Object.keys(S.srs).filter(k => k[0] === "v" || k[0] === "p").length;
const learnedGrammar = () => new Set(Object.keys(S.done).filter(k => k.includes(":g:"))).size;

function ring(p) {
  const r = 42, c = 2 * Math.PI * r;
  return `<div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--blue)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, p))}"/></svg><b>${Math.round(Math.min(1, p) * 100)}%</b></div>`;
}

function syncCard() {
  const c = cloud;
  if (c.user) return `<div class="card sync"><div class="row"><span>☁️ <b>Synced with Google</b><br><span class="small mute">${esc(c.user.email || "")}${c.state === "saving" ? " · saving…" : c.state === "error" ? " · couldn't sync, will retry" : c.at ? " · saved " + new Date(c.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}</span></span><button class="btn ghost" style="min-height:40px;padding:0 14px" data-act="signout">Sign out</button></div><p class="small mute" style="margin:8px 0 0">Progress for all learners on this device is saved to this Google account. Sign in with the same account on your phone or another browser and it continues where you left off.</p></div>`;
  return `<div class="card sync"><p style="margin:0 0 4px"><b>☁️ Save progress across devices</b></p><p class="small mute" style="margin:0 0 10px">Right now progress is only saved in this browser. Sign in with Google to keep it in sync between your phone, laptop and different browsers.</p><button class="btn wide" data-act="signin" ${c.state === "loading" ? "disabled" : ""}>${c.state === "loading" ? "Connecting…" : "Sign in with Google"}</button>${c.err ? `<p class="small" style="color:var(--bad);margin:8px 0 0">${esc(c.err)}</p>` : ""}</div>`;
}
function vHome() {
  const due = dueKeys().length, nx = nextLesson(), t = today(), lo = lastOpen(), go = lo || nx;
  const greet = store.profile ? `Tere, ${esc(store.profile)}!` : "Tere!";
  return `<h1>${greet}</h1><p class="mute">${t >= S.goal ? "Today's goal is done. Tubli! Extra practice still counts." : "Pick up where you left off, and review what is due."}</p>
  <div class="card today">${ring(t / S.goal)}
    <div><h3>Today's session</h3><p class="small mute">${t} / ${S.goal} XP · ${due} review${due === 1 ? "" : "s"} due</p>
    ${go ? `<p class="small" style="margin:0 0 12px">${lo ? "You were here" : "Next"}: <b>${esc(go.u.title)}</b> — ${esc(go.L.title)}${lo ? ` <span class="mute">(question ${lo.r.i + 1} of ${lo.r.q.length})</span>` : ""}</p>` : ""}
    <div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap">${go ? `<button class="btn" data-act="continue">▶ ${lo ? "Continue where you left off" : "Start next lesson"}</button>` : ""}${due ? `<button class="btn ghost" data-act="review">Review ${Math.min(due, 15)} due</button>` : ""}${!go && !due ? `<button class="btn" data-act="session">Practise</button>` : ""}</div></div></div>
  <div class="stat"><div><b>${streak()}</b><span>day streak</span></div><div><b>${learnedWords()}</b><span>words & phrases</span></div><div><b>${learnedGrammar()}</b><span>grammar topics</span></div><div><b>${due}</b><span>due for review</span></div></div>
  <h2>Practice</h2>
  <div class="grid2">
    <button class="tile" data-act="review"><h3>Review due items</h3><p class="small mute">Spaced repetition: words and grammar you've seen come back just before you forget them.</p></button>
    <button class="tile" data-act="weak"><h3>Weak spots</h3><p class="small mute">The items you've got wrong most often.</p></button>
    <button class="tile" data-go="exam"><h3>A2 exam practice</h3><p class="small mute">Reading, listening, writing and speaking tasks in Harno's format.</p></button>
    <button class="tile" data-go="mywords"><h3>📊 My words</h3><p class="small mute">See which words you know well and which are weak — and review the ones you pick.</p></button>
    <button class="tile" data-act="writing"><h3>✍️ Writing practice</h3><p class="small mute">Write whole sentences in Estonian from the units you've studied.</p></button>
    <button class="tile" data-go="dialogues"><h3>🎭 Role-play dialogues</h3><p class="small mute">Read the course dialogues together, one character each — or say your lines from memory.</p></button>
    <button class="tile" data-go="mic"><h3>🎤 Microphone test</h3><p class="small mute">Check whether your phone or computer understands your spoken Estonian.</p></button>
    <button class="tile" data-go="grammar"><h3>Grammar notes</h3><p class="small mute">All explanations and tables in one place, searchable.</p></button>
  </div>
  <h2>Settings</h2>
  <div class="card"><div class="row"><span>Sound effects</span><div class="seg" style="margin:0"><button class="${sfxOn() ? "on" : ""}" data-act="sfxon">On</button><button class="${sfxOn() ? "" : "on"}" data-act="sfxoff">Off</button></div></div></div>
  <div class="card"><div class="row"><span>Daily goal</span><div class="seg" style="margin:0">${[50, 100, 150, 200].map(g => `<button class="${S.goal === g ? "on" : ""}" data-goal="${g}">${g} XP</button>`).join("")}</div></div>
  <div class="row" style="margin-top:12px"><span>Learner: <b>${esc(store.profile)}</b></span><button class="btn ghost" style="min-height:40px;padding:0 14px" data-act="switch">Switch learner</button></div>
  <p class="small mute" style="margin:8px 0 0">Each learner has completely separate progress, streak and reviews. ${store.mode === "db" ? "Saved to this Claude account, so it follows you to any device where you're signed in." : ""}</p></div>
  ${store.mode === "local" ? syncCard() : ""}`;
}

function cpCard(u) {
  const blk = blockOf(u); if (blk[blk.length - 1] !== u) return "";
  const done = S.done[u.id + ":cp"], sc = S.tests["cp:" + u.id], ready = blk.every(x => unitPct(x) === 1);
  return `<button class="tile cp ${done ? "done" : ""}" data-cp="${u.id}" style="margin-bottom:10px"><span class="num ${done ? "done" : ""}">${done ? "✓" : "🏁"}</span><span><h3>Checkpoint: units ${blockLabel(blk)}</h3><span class="small mute">${done ? `Passed · best ${sc}%` : sc ? `Best so far ${sc}% · 80% to pass` : ready ? "Ready — a mixed exam of these units plus your weakest words" : "Unlocks best after finishing these units (you can still try it)"}</span></span></button>`;
}
function vCourse() {
  const lv = view.level;
  return `<h1>Course</h1><p class="mute">Built from <i>Tere!</i>, <i>Tere jälle!</i>, <i>E nagu Eesti</i> and <i>Teach Yourself Complete Estonian</i>. Already know a unit? Open it and take the test to skip ahead.</p>
  <div class="seg">${LEVELS.map(l => `<button class="${lv === l ? "on" : ""}" data-level="${l}">${l} · ${UNITS.filter(u => u.level === l).length} units</button>`).join("")}</div>
  ${UNITS.filter(u => u.level === lv).map((u, i) => { const p = unitPct(u); return `<button class="tile unit" data-unit="${u.id}" style="margin-bottom:10px"><span class="num ${p === 1 ? "done" : ""}">${p === 1 ? "✓" : i + 1}</span><span><h3>${esc(u.title)}</h3><span class="small mute">${esc(u.en)} · ${esc(u.topic)}</span><div class="bar"><i style="width:${p * 100}%"></i></div></span><span class="tag">${Math.round(p * 100)}%</span></button>${cpCard(u)}`; }).join("")}`;
}

function vUnit() {
  const u = UMAP[view.unit], L = lessonsOf(u), sc = S.tests[u.id];
  return `<button class="btn ghost" data-go="course" style="min-height:40px">← Course</button>
  <h1 style="margin-top:14px">${esc(u.title)}</h1><p class="mute">${esc(u.en)} · ${esc(u.topic)}</p>
  <p class="small mute">Sources: ${u.src.map(esc).join(" · ")}${sc != null ? ` · Best test score: <b>${sc}%</b>` : ""}</p>
  ${L.map((l, i) => { const d = S.done[u.id + ":" + l.id], r = resumeInfo(u.id, l.id); return `<button class="tile lesson" data-lesson="${l.id}" style="margin-bottom:${r ? 4 : 10}px"><span class="chk ${d ? "on" : ""}">${d ? "✓" : i + 1}</span><span><h3>${esc(l.title)}</h3><span class="small mute">${r ? `In progress · ${r.i} of ${r.q.length} done — tap to continue` : esc(l.sub)}</span>${r ? `<div class="bar"><i style="width:${r.i / r.q.length * 100}%"></i></div>` : ""}</span><span class="tag">${l.type === "test" ? "test" : l.type}</span></button>${r ? `<button class="hintbtn" style="margin:0 0 12px 56px" data-restart="${l.id}">Start this lesson over</button>` : ""}`; }).join("")}
  <h2>Unit notes</h2>
  <details class="card"><summary>Vocabulary (${u.vocab.length})</summary>${u.vocab.map(r => wordRow(r, u)).join("")}</details>
  ${u.grammar.map(g => `<details class="card notes"><summary>${esc(g.title)}</summary>${gramHTML(g)}</details>`).join("")}
  ${u.dialogues.map((d, k) => `<details class="card dlg"><summary>Dialogue: ${esc(d.title)}</summary>${dlgHTML(u, true, d)}<button class="btn ghost" style="margin-top:8px" data-rp="${u.id}|${k}">🎭 Role-play this together</button></details>`).join("")}
  <button class="btn wide" data-rp="${u.id}|0">🎭 Role-play the unit's dialogues</button>`;
}
const wordRow = (r, u) => `<div class="word"><div><b>${esc(r[0])}</b> ${sayBtn(r[0])}<div class="small">${esc(r[1])}</div>${r[2] ? `<div class="forms">${esc(r[2])}</div>` : ""}${r[3] ? `<div class="small mute"><i>${esc(r[3])}</i> — ${esc(r[4])}</div>` : ""}</div><div class="small mute">${u ? esc(u.level) : ""}</div></div>`;
function gExamples(g) {
  return (g.drills || []).map(d => {
    const et = d[0].replace("___", d[1].split("|")[0]).replace(/\s*\([^)]*\)/g, "").replace(/\s+([.,!?])/g, "$1").trim();
    return [et.charAt(0).toUpperCase() + et.slice(1), d[3]];
  }).filter(x => !/[_→]/.test(x[0]));
}
function gramHTML(g, open) {
  const ex = gExamples(g);
  return `<div class="scroll tw" data-twsel="i, td, li">${g.body}</div>${ex.length ? `<details class="exlist" ${open ? "open" : ""}><summary>More examples (${ex.length})</summary>${ex.map(([et, en]) => `<div class="exi"><div class="tw">${esc(et)} ${sayBtn(et)}</div><div class="small mute">${esc(en)}</div></div>`).join("")}</details>` : ""}`;
}
function dlgHTML(u, showEn, dl) {
  return (dl || u.dialogue).lines.map(l => `<div class="ln"><div><div class="sp">${esc(l[0])}</div><div class="tw">${esc(l[1])}</div><div class="en" ${showEn ? "" : "hidden"}>${esc(l[2])}</div></div>${sayBtn(l[1])}</div>`).join("");
}

function strength(r) { if (!r) return "new"; const [box, , right, wrong] = r; if (wrong > 0 && (box <= 1 || wrong >= right)) return "weak"; if (box >= 4) return "strong"; return "learning"; }
const STR = { weak: ["Weak", "🔴"], learning: ["Learning", "🟡"], strong: ["Strong", "🟢"] };
function myWordList() { return Object.entries(S.srs).filter(([k]) => /^[vp]\|/.test(k)).map(([k, r]) => ({ k, r, it: item(k), s: strength(r) })).filter(x => x.it); }
function vMyWords() {
  const all = myWordList(), f = view.mf || "all", q = view.mq || "";
  const cnt = { all: all.length, weak: 0, learning: 0, strong: 0 }; all.forEach(x => cnt[x.s]++);
  let list = all.filter(x => f === "all" || x.s === f).filter(x => !q || flat(x.it.et).includes(flat(q)) || norm(x.it.en).includes(norm(q)));
  const order = { weak: 0, learning: 1, strong: 2 };
  list.sort((a, b) => order[a.s] - order[b.s] || (b.r[3] - b.r[2]) - (a.r[3] - a.r[2]) || a.it.et.localeCompare(b.it.et));
  const sel = view.msel || (view.msel = new Set());
  const total = UNITS.reduce((n, u) => n + u.vocab.length + (u.phrases || []).length, 0);
  return `<button class="btn ghost" data-go="home" style="min-height:40px">← Today</button>
  <h1 style="margin-top:14px">My words</h1>
  <p class="mute">${all.length} of ${total} words and phrases learned so far. 🔴 weak = you got it wrong recently or more often than right · 🟡 learning · 🟢 strong = answered right several times in a row.</p>
  <div class="seg" style="margin:10px 0">${["all", "weak", "learning", "strong"].map(k => `<button class="${f === k ? "on" : ""}" data-mf="${k}">${k === "all" ? "All" : STR[k][1] + " " + STR[k][0]} (${cnt[k]})</button>`).join("")}</div>
  <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:10px">
    <button class="btn" data-act="revweak" ${cnt.weak ? "" : "disabled"}>Review weak words (${Math.min(cnt.weak, 30)})</button>
    <button class="btn ghost" data-act="revshown" ${list.length ? "" : "disabled"}>Review ${f === "all" ? "all" : "these"} (${Math.min(list.length, 30)})</button>
    <button class="btn ghost" data-act="revsel" ${sel.size ? "" : "disabled"}>Review selected (${sel.size})</button>
  </div>
  <input class="search" id="mq" placeholder="Search…" value="${esc(q)}" autocomplete="off">
  <div class="card mylist">${list.length ? list.slice(0, 300).map(x => `<label class="myrow"><input type="checkbox" data-msel="${x.k}" ${sel.has(x.k) ? "checked" : ""}><span class="mys">${STR[x.s][1]}</span><span class="myw"><b>${esc(x.it.et)}</b> ${sayBtn(x.it.et.split(" / ")[0])}<br><span class="small mute">${esc(x.it.en)}</span></span><span class="small mute myc">✓${x.r[2]} ✗${x.r[3]}</span></label>`).join("") : `<p class="mute">${all.length ? "No words here." : "Finish a few lessons and your words will appear here."}</p>`}${list.length > 300 ? `<p class="small mute">Showing 300 of ${list.length}.</p>` : ""}</div>`;
}
function vWords() {
  const q = view.q || "";
  const all = UNITS.flatMap(u => u.vocab.map(r => ({ r, u })).concat((u.phrases || []).map(p => ({ r: [p[0], p[1]], u }))));
  const f = q ? all.filter(x => flat(x.r[0]).includes(flat(q)) || norm(x.r[1]).includes(norm(q))) : all;
  return `<button class="btn" data-go="mywords" style="float:right">📊 My words</button><h1>Dictionary</h1><p class="mute">${all.length} words and phrases from the course, with their key forms.</p>
  <input class="search" id="wq" placeholder="Search Estonian or English…" value="${esc(q)}" autocomplete="off">
  <div class="card">${f.slice(0, 200).map(x => wordRow(x.r, x.u)).join("") || `<p class="mute">Nothing found.</p>`}${f.length > 200 ? `<p class="small mute">Showing 200 of ${f.length} — type to narrow down.</p>` : ""}</div>`;
}

function vGrammar() {
  const q = view.gq || "";
  const all = UNITS.flatMap(u => u.grammar.map(g => ({ u, g })));
  const f = q ? all.filter(x => norm(x.g.title + " " + x.g.body.replace(/<[^>]+>/g, " ")).includes(norm(q))) : all;
  return `<h1>Grammar notes</h1><p class="mute">${all.length} topics, in course order.</p>
  <input class="search" id="gq" placeholder="Search, e.g. partitive, -ga, past tense…" value="${esc(q)}" autocomplete="off">
  ${f.map(x => `<details class="card notes"><summary>${esc(x.g.title)} <span class="tag">${esc(x.u.level)} · ${esc(x.u.title)}</span></summary>${gramHTML(x.g)}<button class="btn ghost" data-drill="${x.u.id}|${x.g.id}" style="margin-top:8px">Practise this</button></details>`).join("")}`;
}

/* exam */
function vExam() {
  const t = view.et || "reading", E = window.__EXAM;
  const tabs = [["reading", "Lugemine · Reading"], ["listening", "Kuulamine · Listening"], ["writing", "Kirjutamine · Writing"], ["speaking", "Rääkimine · Speaking"]];
  let body = "";
  if (t === "reading") body = E.reading.map((r, i) => `<div class="card"><h3>${esc(r.title)}</h3><pre class="txt">${esc(r.text)}</pre>${qsHTML("r" + i, r.qs)}</div>`).join("");
  if (t === "listening") body = (hasAudio() ? "" : `<p class="card small">Audio isn't available in this browser, so open the transcript and read it instead. On a computer with Chrome or Edge, Estonian audio usually works.</p>`) + E.listening.map((r, i) => `<div class="card"><h3>${esc(r.title)}</h3>${hasAudio() ? `<button class="btn" data-listen="${i}">▶ Play</button>` : ""}<details><summary>Transcript</summary>${r.lines.map(l => `<p><b>${esc(l[0])}:</b> ${esc(l[1])}</p>`).join("")}</details>${qsHTML("l" + i, r.qs)}</div>`).join("");
  if (t === "writing") body = E.writing.map((w, i) => { const v = S.writing[i] || ""; const n = v.trim() ? v.trim().split(/\s+/).length : 0; return `<div class="card"><h3>Task ${i + 1}</h3><p>${esc(w.task)}</p><textarea data-write="${i}" placeholder="Kirjuta siia…">${esc(v)}</textarea><p class="small mute" id="wc${i}">${n} words</p><details><summary>Model answer and checklist</summary><pre class="txt">${esc(w.model)}</pre>${w.check.map(c => `<label class="cb"><input type="checkbox"> <span>${esc(c)}</span></label>`).join("")}</details></div>`; }).join("");
  if (t === "speaking") body = E.speaking.map((s, i) => `<div class="card"><h3>${esc(s.q)}</h3><p class="small mute">Answer out loud for about a minute, then compare.</p><div class="row"><button class="btn ghost" data-timer="${i}">Start 60s timer</button><span id="tm${i}" class="mute"></span></div><details><summary>Example answer</summary><p>${esc(s.model)} ${sayBtn(s.model)}</p></details></div>`).join("");
  return `<h1>A2 exam practice</h1><p class="mute">Harno's A2 exam has a written part (writing 30 min, listening 30 min, reading 50 min) and a speaking part on the same day. These are original practice tasks in that style.</p>
  <div class="seg">${tabs.map(([k, l]) => `<button class="${t === k ? "on" : ""}" data-et="${k}">${l}</button>`).join("")}</div>${body}`;
}
function qsHTML(id, qs) {
  return `<div data-qs="${id}">${qs.map((q, j) => `<div style="margin:12px 0"><p><b>${j + 1}.</b> ${esc(q[0])}</p><div class="opts" style="margin:6px 0">${q[1].map((o, k) => `<button class="opt" data-eq="${id}|${j}|${k}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div>`;
}

/* ---------- player ---------- */
const rkey = m => m && m.unit && m.lesson ? m.unit + ":" + m.lesson : null;
const packQ = q => q.map(e => e.t === "dialogue" ? { t: e.t, uid: e.u.id } : e.t === "note" ? { t: e.t, uid: e.uid, gid: e.g.id } : e);
const unpackQ = q => q.map(e => e.t === "dialogue" ? { t: e.t, u: UMAP[e.uid] } : e.t === "note" ? { t: e.t, uid: e.uid, g: (UMAP[e.uid] || { grammar: [] }).grammar.find(g => g.id === e.gid) } : e);
// the lesson you were in most recently and didn't finish
function lastOpen() {
  let best = null;
  Object.entries(S.resume || {}).forEach(([k, r]) => {
    const [uid, lid] = k.split(":"), u = UMAP[uid]; if (!u || !r || !r.q) return;
    const L = lessonsOf(u).find(x => x.id === lid); if (!L || S.done[uid + ":" + lid] && lid !== "test") return;
    if (!best || (r.at || 0) > (best.r.at || 0)) best = { u, L, r };
  });
  return best;
}
function persist() {
  const k = rkey(P && P.meta); if (!k) return;
  const i = P.state === "shown" ? P.i + 1 : P.i;
  S.resume = S.resume || {};
  if (i >= P.q.length) delete S.resume[k];
  else S.resume[k] = { q: packQ(P.q), i, right: P.right, total: P.total, xp: P.xp, retried: [...P.retried], at: Date.now() };
  save();
}
function resumeInfo(uid, lid) { const r = S.resume && S.resume[uid + ":" + lid]; return r && r.i > 0 && r.i < r.q.length ? r : null; }
function startPlayer(queue, meta) {
  P = { q: queue.filter(Boolean), i: 0, meta, right: 0, total: 0, retried: new Set(), state: "ask", sel: null, built: [], xp: 0 };
  P.firstLen = P.q.filter(e => !["learn", "note", "dialogue"].includes(e.t)).length;
  view.name = "player"; render(); window.scrollTo(0, 0);
}
function vPlayer() {
  if (P.i >= P.q.length) return vDone();
  const e = P.q[P.i], pct = P.i / P.q.length;
  let h = `<div class="player"><div class="phead"><button class="x" data-act="quit" aria-label="Close">×</button><div class="prog"><i style="width:${pct * 100}%"></i></div><span class="small mute">${P.i + 1}/${P.q.length}</span></div>`;
  h += exHTML(e) + "</div>";
  return h;
}
const CHARS = ["õ", "ä", "ö", "ü", "š", "ž"];
const charBar = () => `<div class="chars">${CHARS.map(c => `<button data-ch="${c}" tabindex="-1">${c}</button>`).join("")}</div>`;
function exHTML(e) {
  const test = P.meta.test;
  if (e.t === "learn") {
    const it = item(e.key);
    return `<div class="kind">New ${it.t === "p" ? "phrase" : "word"}</div><div class="card learn"><div class="big">${esc(it.et)} ${sayBtn(it.et)}</div><p style="font-size:18px">${esc(it.en)}</p>${it.forms ? `<div class="forms">Forms: ${esc(it.forms)}</div>` : ""}${it.ex ? `<div class="ex"><div class="tw">${esc(it.ex)} ${sayBtn(it.ex)}</div><div class="small mute">${esc(it.exen)}</div></div>` : ""}</div><button class="btn wide" data-act="next">Got it</button>`;
  }
  if (e.t === "note") return `<div class="kind">Grammar</div><div class="card notes"><h2 style="margin-top:0">${esc(e.g.title)}</h2>${gramHTML(e.g, true)}</div><button class="btn wide" data-act="next">Practise it</button>`;
  if (e.t === "dialogue") return `<div class="kind">Dialogue — read it, listen, tap a line to see the translation</div><div class="card dlg"><h3>${esc(e.u.dialogue.title)}</h3>${dlgHTML(e.u, false)}</div><p class="small mute" style="text-align:center">Tap an underlined word for its meaning. Want to act it out with a partner? <button class="linkbtn" data-rp="${e.u.id}|0">🎭 Role-play mode</button></p><div class="row"><button class="btn ghost" data-act="showen">Show all translations</button><button class="btn" style="flex:1" data-act="next">Continue</button></div>`;
  if (e.t === "read") return `<div class="kind">Read the text</div><div class="card dlg"><h3>${esc(e.title)} ${sayBtn(e.text)}</h3><p class="tw" style="white-space:pre-line;font-size:18px;line-height:1.55">${esc(e.text)}</p>${e.en ? `<p class="small mute en" hidden style="white-space:pre-line">${esc(e.en)}</p>` : ""}</div><div class="row">${e.en ? `<button class="btn ghost" data-act="showen">Show translation</button>` : ""}<button class="btn" style="flex:1" data-act="next">Answer questions</button></div>`;
  if (e.t === "talk" && !srOk() && !P.micErr) return `<div class="kind">Speaking</div><div class="card"><p style="margin:0">Speaking practice doesn't work in this browser window, so this question is skipped. Use the GitHub link in Chrome or Safari to practise speaking.</p></div><button class="btn wide" data-act="next">Continue</button>`;
  if (e.t === "talk") {
    const open = P.state !== "ask", L = P.listening;
    const fb = open ? `<div class="fb ${P.result === "ok" ? "ok" : P.result === "almost" ? "warn" : "bad"}"><div class="fbin"><h3>${P.result === "ok" ? "Väga hea! Understood." : P.result === "almost" ? "Partly understood" : "Not understood"}</h3><p style="margin:0">${esc(P.talkmsg || "")}</p><div class="small" style="margin-top:8px">One possible answer:</div><div class="tw" style="font-size:18px">${esc(withName(e.a))} ${sayBtn(withName(e.a))}</div>${talkEn(e.a) ? `<div class="small" style="opacity:.8">${esc(talkEn(e.a))}</div>` : ""}<div class="row" style="margin-top:12px"><button class="btn ghost" data-act="talkagain">🎤 Try again</button><button class="btn ${P.result === "ok" ? "ok" : ""}" style="flex:1" data-act="next">Continue</button></div></div></div>` : "";
    const qEn = talkEn(e.q);
    return `<div class="kind">Speaking — answer in Estonian${talkNeed(e) >= 3 ? ", in a full sentence" : ""}</div><div class="card"><div class="big tw" style="font-size:22px">${esc(e.q)} ${sayBtn(e.q)}</div>${qEn ? (P.showQ ? `<div class="small mute" style="margin-top:6px">${esc(qEn)}</div>` : `<button class="hintbtn" data-act="showq">Show translation</button>`) : ""}${P.heard ? `<div class="ex"><div class="small mute">You said:</div><div class="tw" style="font-size:19px">${esc(P.heard)}${L ? "…" : ""}</div>${!L ? `<div class="small mute" style="margin-top:6px">Word by word: ${esc(gloss(P.heard))}</div>` : ""}</div>` : ""}${P.micErr ? `<p class="small" style="color:var(--bad)">${esc(MIC_ERR[P.micErr] || "Microphone error: " + P.micErr)}</p>` : ""}</div>
    ${open ? fb : `<button class="btn wide mic ${L ? "on" : ""}" id="micbtn" ${P.stopping ? "disabled" : ""}>${P.stopping ? "Finishing…" : L ? "● Listening… release or tap when you're done" : "🎤 Hold to speak — or tap to start"}</button>${P.micErr ? `<button class="btn wide ghost" style="margin-top:8px" data-act="next">Skip this question</button>` : `<button class="hintbtn" style="width:100%;margin-top:10px" data-act="nospeak">🎙️ Can't speak now</button>`}`}`;
  }
  if (e.t === "form") {
    const v = P.formv || {};
    return `<div class="kind">${esc(e.title)}</div><div class="card form">${e.fields.map(([f, en], k) => `<label><span>${esc(f)} <small class="mute">${esc(en)}</small></span><input class="inp fld" data-fk="${k}" autocomplete="off" value="${esc(v[k] || "")}" ${P.state !== "ask" ? "disabled" : ""}></label>`).join("")}</div>${P.state === "ask" ? `<button class="btn wide" data-act="formcheck">Check</button>` : `<div class="fb ${P.result === "ok" ? "ok" : "warn"}"><div class="fbin"><h3>${P.result === "ok" ? "Väga hea!" : "Almost"}</h3><p style="margin:0">${esc(P.formmsg)}</p><button class="btn wide ok" style="margin-top:12px" data-act="next">Continue</button></div></div>`}`;
  }
  if (e.t === "write") {
    const done = P.state !== "ask";
    return `<div class="kind">Writing task</div><div class="card"><p style="font-size:18px;margin-top:0">${esc(e.task)}</p><textarea class="inp" id="wr" rows="7" placeholder="Kirjuta siia… (aim for 4–6 sentences)" ${done ? "disabled" : ""}>${esc(P.typed || (S.writing[e.uid + ":" + e.task.slice(0, 20)] || ""))}</textarea>${charBar()}${done ? `<p class="small">${e.check.map(c => `<span class="tag" style="margin:2px">${P.found.includes(c) ? "✓" : "○"} ${esc(c.split("|")[0])}</span>`).join("")}</p><div class="ex"><div class="small mute">Model answer:</div><div style="white-space:pre-line">${esc(e.model)}</div></div>` : ""}</div>${done ? `<button class="btn wide" data-act="next">Continue</button>` : `<button class="btn wide" data-act="writecheck">Compare with a model answer</button>`}`;
  }
  let body = "";
  if (e.t === "mc" || e.t === "mcq" || e.t === "listen") {
    const kind = e.kind || (e.t === "listen" ? "Listen and choose the meaning" : e.t === "mcq" ? "Dialogue question" : e.dir === "en" ? "What does this mean?" : "Choose the Estonian");
    const promptHTML = e.t === "listen" ? `<button class="btn" data-say="${esc(e.prompt)}">▶ Play</button>` : `<div class="big tw">${e.html || esc(e.prompt)} ${e.say ? sayBtn(e.say) : ""}</div>`;
    body = `<div class="kind">${kind}</div>${promptHTML}<div class="opts">${e.options.map((o, k) => `<button class="opt ${optCls(e, o)}" data-opt="${k}" ${P.state !== "ask" ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>`;
  } else if (e.t === "type") {
    body = `<div class="kind">${esc(e.kind || "Write in Estonian")}</div><div class="big">${esc(e.prompt)}</div>${e.goal || e.task ? `<div class="goal">${e.task ? `<span class="small mute">${esc(e.task)}</span>${e.goal ? "<br>" : ""}` : ""}${e.goal ? `Write it so it means: <b>“${esc(e.goal)}”</b>` : ""}</div>` : ""}${e.hint && !test ? (P.hint || P.state !== "ask" ? `<div class="hint">Hint: ${esc(e.hint)}</div>` : `<button class="hintbtn" data-act="hint">Show hint</button>`) : ""}<input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Eesti keeles…" ${P.state !== "ask" ? "disabled" : ""} value="${esc(P.typed || "")}">${charBar()}`;
  } else if (e.t === "cloze") {
    const [sent, , hint, en] = e.d; const parts = sent.split(/_{3}(?:\s_{3})*/);
    const capA = parts[0] === "" ? e.answer.charAt(0).toUpperCase() + e.answer.slice(1) : e.answer;
    const shown = parts.length > 1 ? esc(parts[0]) + `<span class="blank">${P.state === "ask" ? "?" : esc(capA)}</span>` + esc(parts.slice(1).join("")) : esc(sent);
    body = `<div class="kind">Grammar — fill the gap</div><div class="q">${shown}</div><div class="small mute">${esc(en)}</div>${!test && hint ? (P.hint || P.state !== "ask" ? `<div class="hint">Hint: ${esc(hint)}</div>` : `<button class="hintbtn" data-act="hint">Show hint</button>`) : ""}`;
    if (e.mode === "mc") body += `<div class="opts">${e.options.map((o, k) => `<button class="opt ${optCls(e, o)}" data-opt="${k}" ${P.state !== "ask" ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>`;
    else body += `<input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the missing word(s)" ${P.state !== "ask" ? "disabled" : ""} value="${esc(P.typed || "")}">${charBar()}`;
  } else if (e.t === "tiles") {
    const ch = P.tiles || [];
    body = `<div class="kind">${esc(e.kind || "Build the sentence in Estonian")}</div><div class="big" style="font-size:22px">${esc(e.en)}</div><div class="tiles ${e.block ? "block" : ""}" id="built">${ch.map((ti, k) => `<button class="tl" data-un="${k}">${esc(e.tiles[ti])}</button>`).join("")}</div><div class="tiles pool ${e.block ? "block" : ""}">${e.tiles.map((w, k) => `<button class="tl ${ch.includes(k) ? "used" : ""}" data-tile="${k}">${esc(w)}</button>`).join("")}</div>`;
  }
  const ctx = e.ctx ? `<details class="card ctx" ${P.ctxClosed ? "" : "open"}><summary>📄 ${esc(e.ctx.title)} <span class="small mute">— the text (tap to hide / show)</span></summary><p class="tw" style="white-space:pre-line;line-height:1.5;margin:8px 0 0">${esc(e.ctx.text)}</p></details>` : "";
  return ctx + body + fbHTML(e);
}
function optCls(e, o) {
  if (P.state === "ask") return P.sel === o ? "sel" : "";
  if (o === e.answer) return "right";
  if (o === P.sel) return "wrong";
  return "";
}
function fbHTML(e) {
  if (P.state === "ask") {
    const can = e.t === "tiles" ? (P.tiles || []).length > 0 : (e.t === "type" || (e.t === "cloze" && e.mode === "type")) ? true : P.sel != null;
    const mute = e.t === "listen" ? `<button class="hintbtn" style="width:100%;margin:0 0 8px" data-act="nolisten">🔇 Can't listen now</button>` : "";
    return `<div class="fb"><div class="fbin">${mute}<div class="row"><button class="btn ghost" data-act="skip">Don't know</button><button class="btn" style="flex:1" data-act="check" ${can ? "" : "disabled"}>Check</button></div></div></div>`;
  }
  const r = P.result, correct = e.t === "tiles" ? e.et : (e.answers ? e.answers[0] : e.answer);
  const it = e.key && item(e.key);
  const extra = it && it.t !== "g" ? `<p class="small" style="margin:4px 0 0">${esc(it.et)} — ${esc(it.en)}${it.forms ? ` · <span class="mute">${esc(it.forms)}</span>` : ""}</p>` : e.t === "cloze" ? `<p class="small" style="margin:4px 0 0">${esc(e.d[0].replace(/_{3}(?:\s_{3})*/, e.answer).replace(/\s*\([^)]*\)\s*$/, ""))}</p>` : "";
  const more = (e.note ? `<p class="small" style="margin:4px 0 0">${esc(e.note)}</p>` : "") + (e.after ? `<p class="small" style="margin:4px 0 0">${esc(e.after)}</p>` : "");
  const title = r === "ok" ? "Õige! Correct" : r === "almost" ? "Almost — check the letters" : "Not quite";
  return `<div class="fb ${r === "ok" ? "ok" : r === "almost" ? "warn" : "bad"}"><div class="fbin"><h3>${title}</h3>${r !== "ok" ? `<p style="margin:0">Correct answer: <b>${e.sent && P.typed ? sentDiff(P.typed, correct) : esc(correct)}</b> ${sayBtn(correct)}</p>${e.sent && P.typed ? `<p class="small" style="margin:4px 0 0">You wrote: ${esc(P.typed)}</p><p class="small mute" style="margin:2px 0 0">Highlighted words are the ones you missed or misspelt.</p>` : ""}` : ""}${extra}${more}<button class="btn wide ${r === "bad" ? "bad" : "ok"}" style="margin-top:12px" data-act="next">Continue</button></div></div>`;
}
function doCheck(skip) {
  const e = P.q[P.i]; let r;
  if (skip) r = "bad";
  else if (e.t === "type" || (e.t === "cloze" && e.mode === "type")) { const v = ($("#ans") || {}).value || ""; P.typed = v; r = check(v, e.answers); }
  else if (e.t === "tiles" && e.cmp) { r = (P.tiles || []).map(k => e.tiles[k]).join("\n") === e.words.join("\n") ? "ok" : "bad"; }
  else if (e.t === "tiles" && e.join === "") { r = (P.tiles || []).map(k => e.tiles[k]).join("") === e.words.join("") ? "ok" : "bad"; }
  else if (e.t === "tiles") { const s = (P.tiles || []).map(k => e.tiles[k]).join(" "); r = check(s, [e.words.join(" ")]); }
  else r = norm(P.sel) === norm(e.answer) ? "ok" : "bad";
  P.result = r; P.state = "shown"; const good = r !== "bad";
  const first = !P.retried.has(P.i);
  if (first) { P.total++; if (good) P.right++; }
  if (e.key) srsMark(e.key, good);
  if (good) { const x = first ? 10 : 5; P.xp += x; addXP(x); }
  else if (!P.meta.test && !e.isRetry) { const c = { ...e, isRetry: true }; P.q.push(c); P.retried.add(P.q.length - 1); }
  persist(); render();
  sfx(r === "ok" ? "ok" : r === "almost" ? "almost" : "bad");
  const sayIt = answerAudio(e);
  if (sayIt && hasAudio() && !muted("listen")) speakSoon(sayIt, sfxOn() ? 420 : 0);
}
// the Estonian to read aloud once a question is answered (right or wrong), like other learning apps do
function answerAudio(e) {
  const clean = x => String(x || "").replace(/\s*\([^)]*\)/g, "").trim();
  if (e.t === "mc") return e.dir === "en" ? e.prompt : e.answer;
  if (e.t === "listen") return e.prompt;
  if (e.t === "type") return e.kind === "Unscramble the word" || !e.answers ? (e.answers || [])[0] : e.answers[0];
  if (e.t === "tiles") return e.cmp ? "" : e.et;
  if (e.t === "cloze") return clean(e.d[0].replace("___", e.answers[0]));
  if (e.t === "mcq" && /reply|question asks/i.test(e.kind || "")) return e.answer;
  if (e.t === "mcq" && /sign/i.test(e.kind || "")) return "";
  return "";
}
function advance() {
  const e = P.q[P.i];
  if (e && e.t === "learn") { srsAdd(e.key, 1); }
  P.i++; P.hint = false; P.state = "ask"; P.sel = null; P.typed = ""; P.tiles = []; P.result = null; P.formv = {}; P.found = []; try { P.rec && P.rec.abort(); } catch { } P.rec = null; P.listening = false; P.heard = ""; P.micErr = ""; P.talkmsg = ""; P.showQ = false; persist(); render();
  const inp = $("#ans"); if (inp) inp.focus();
}
function vDone() {
  if (P && !P.doneSfx) { P.doneSfx = true; setTimeout(() => sfx("done"), 150); }
  const m = P.meta, pct = P.total ? Math.round(P.right / P.total * 100) : 100;
  let msg = "", next = "";
  if (!P.finished) {
    P.finished = true;
    if (S.resume && rkey(m)) delete S.resume[rkey(m)];
    if (m.unit && m.lesson) {
      const u = UMAP[m.unit];
      if (m.test) {
        S.tests[u.id] = Math.max(S.tests[u.id] || 0, pct);
        if (pct >= 80) { lessonsOf(u).filter(l => l.type !== "checkpoint").forEach(l => S.done[u.id + ":" + l.id] = true); vocabKeys(u).concat(phraseKeys(u)).forEach(k => srsAdd(k, 2)); u.grammar.forEach(g => drillKeys(u, g).forEach(k => srsAdd(k, 2))); }
      } else if (m.cp) { S.tests["cp:" + u.id] = Math.max(S.tests["cp:" + u.id] || 0, pct); if (pct >= 80) S.done[u.id + ":cp"] = true; }
      else S.done[u.id + ":" + m.lesson] = true;
      save();
    }
  }
  if (m.cp) msg = pct >= 80 ? `Checkpoint passed with ${pct}%! You're ready for the next units.` : `${pct}% — you need 80% to pass the checkpoint. Review the weak words (📊 My words) and try again.`;
  else if (m.test) msg = pct >= 80 ? `Passed with ${pct}%! The whole unit is marked as done and its words go into your reviews.` : `${pct}% — you need 80% to pass. Go through the lessons and try again.`;
  else msg = `${P.right} of ${P.total} right on the first try.`;
  const nx = nextLesson();
  if (m.review && nx) next = `<button class="btn wide" data-act="startnext">Continue with the next lesson<small>${esc(nx.u.title)} — ${esc(nx.L.title)}</small></button>`;
  else if (nx && !m.review) next = `<button class="btn wide" data-act="startnext">Next lesson<small>${esc(nx.u.title)} — ${esc(nx.L.title)}</small></button>`;
  if ((m.test || m.cp) && pct < 80 && m.unit) next = `<button class="btn wide" data-retry="${m.unit}|${m.lesson}">↻ Try the test again</button>` + next.replace('class="btn wide"', 'class="btn ghost wide"');
  return `<div class="player" style="text-align:center;padding-top:30px">${ring(P.total ? P.right / P.total : 1)}<h1 style="margin-top:16px">${m.test || m.cp ? (pct >= 80 ? "Väga hea!" : pct >= 60 ? "Peaaegu!" : "Proovi uuesti!") : "Tubli töö!"}</h1><p>${msg}</p><p class="mute">+${P.xp} XP · ${today()} / ${S.goal} XP today</p><div style="display:grid;gap:10px;margin-top:20px">${next}<button class="btn ghost wide" data-act="home">Back to home</button></div></div>`;
}

function startLesson(uid, lid, fresh) { if (UNITS.some(u => u.id === uid)) { S.cur = uid; save(); }
  const u = UMAP[uid], L = lessonsOf(u).find(l => l.id === lid);
  const meta = { unit: uid, lesson: lid, test: L.type === "test", cp: L.type === "checkpoint", title: L.title };
  const r = !fresh && resumeInfo(uid, lid);
  if (r) {
    const q = unpackQ(r.q);
    if (q.every(e => e && (e.t === "dialogue" ? e.u : e.t === "note" ? e.g : !e.key || item(e.key)))) {
      startPlayer(q, meta); Object.assign(P, { i: r.i, right: r.right, total: r.total, xp: r.xp, retried: new Set(r.retried) }); render(); toast("Picked up where you left off"); return;
    }
  }
  if (S.resume) delete S.resume[uid + ":" + lid];
  startPlayer(L.type === "checkpoint" ? buildCheckpoint(u) : buildLesson(u, L), meta);
}
function startReview(keys, extra = {}) {
  if (!keys.length) { toast("Nothing to review right now — great!"); return false; }
  startPlayer(keys.map(srsExercise), { review: true, ...extra }); return true;
}

/* ---------- render & events ---------- */
function render() {
  const nav = [["home", "Today"], ["course", "Course"], ["words", "Words"], ["exam", "Exam"]];
  const active = view.name === "unit" ? "course" : view.name === "grammar" ? "home" : view.name;
  $("#tabs").innerHTML = nav.map(([k, l]) => `<button class="${active === k ? "on" : ""}" data-go="${k}">${l}</button>`).join("");
  $("#streak").textContent = `${streak()} 🔥`;
  $("#who").textContent = store.profile || "Choose learner";
  $("#xp").textContent = `${today()} XP`;
  const v = { home: vHome, course: vCourse, unit: vUnit, words: vWords, mywords: vMyWords, grammar: vGrammar, exam: vExam, mic: vMic, rp: vRp, dialogues: vDialogues, player: () => P ? vPlayer() : vHome() }[view.name] || vHome;
  $("#tabs").hidden = view.name === "player";
  closePop(); app().innerHTML = v(); try { tutorRender(); } catch { }
  // no tap-to-translate on the question itself while it's being answered (that would give the answer away)
  if (view.name === "player" && P && P.q && P.q[P.i] && P.state === "ask" && !["learn", "read", "talk", "note", "dialogue", "form", "write"].includes(P.q[P.i].t)) app().querySelectorAll(".big.tw").forEach(x => x.classList.remove("tw"));
  wrapWords(app());
  // new word card: say the word once when it appears
  if (view.name === "player" && P && P.q && P.q[P.i] && P.q[P.i].t === "learn" && P.spoke !== P.i && hasAudio() && !muted("listen")) {
    P.spoke = P.i; const it = item(P.q[P.i].key); if (it && it.et) speakSoon(it.et.split(" / ")[0], 150);
  }
}
function toast(t) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

document.addEventListener("click", ev => {
  const b = ev.target.closest("button,[data-say]"); if (!b) return;
  const d = b.dataset;
  if (d.say != null) { speak(d.say); return; }
  if (d.rp) { closePop(); P && view.name === "player" && persist(); const [uid, k] = d.rp.split("|"); rpOpen(uid, +k); return; }
  if (d.rpk) { const r = view.rp; const u = UMAP[r.uid]; rpOpen(u.id, +d.rpk); view.rp.mode = r.mode; render(); return; }
  if (d.mf) { view.mf = d.mf; render(); return; }
  if (d.rpa) { const [x, i] = d.rpa.split("|"); view.rp.assign[x] = +i; render(); return; }
  if (d.rpm) { view.rp.mode = d.rpm; render(); return; }
  if (d.go) { if (d.go === "home" || d.go === "course" || d.go === "words" || d.go === "exam" || d.go === "grammar" || d.go === "mic" || d.go === "dialogues" || d.go === "mywords" || d.go === "writing") go(d.go); return; }
  if (d.level) { view.level = d.level; render(); return; }
  if (d.unit) { go("unit", { unit: d.unit }); return; }
  if (d.lesson) { startLesson(view.unit, d.lesson); return; }
  if (d.cp) { view.unit = d.cp; startLesson(d.cp, "cp", true); return; }
  if (d.retry) { const [uid, lid] = d.retry.split("|"); view = { ...view, unit: uid }; startLesson(uid, lid, true); return; }
  if (d.restart) { startLesson(view.unit, d.restart, true); return; }
  if (d.goal) { S.goal = +d.goal; save(); render(); return; }
  if (d.et) { view.et = d.et; render(); return; }
  if (d.drill) { const [uid, gid] = d.drill.split("|"); const u = UMAP[uid]; startLesson(uid, "g:" + gid); return; }
  if (d.listen != null) { const r = window.__EXAM.listening[+d.listen]; if (tts) { tts.speak(r.lines.map((l, i) => ({ text: l[1], voice: ["buttery", "airy", "glassy", "rounded"][i % 2 ? 1 : 0], language: "et" }))).catch(() => { }); } else speak(r.lines.map(l => l[1]).join(" ")); return; }
  if (d.eq) { const [id, j, k] = d.eq.split("|"); const E = window.__EXAM; const set = id[0] === "r" ? E.reading : E.listening; const q = set[+id.slice(1)].qs[+j]; const box = b.parentElement; box.querySelectorAll(".opt").forEach((o, i) => { o.disabled = true; if (i === q[2]) o.classList.add("right"); else if (i === +k) o.classList.add("wrong"); }); if (+k === q[2]) addXP(5); return; }
  if (d.timer != null) { const el = $("#tm" + d.timer); let s = 60; clearInterval(b._t); el.textContent = "60s"; b._t = setInterval(() => { s--; el.textContent = s > 0 ? s + "s" : "Time!"; if (s <= 0) clearInterval(b._t); }, 1000); return; }
  if (d.ch) { const i = $("#ans") || $("#wr"); if (i) { const p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + d.ch + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); } return; }
  if (P && view.name === "player") {
    const e = P.q[P.i];
    if (d.opt != null && P.state === "ask") { P.sel = e.options[+d.opt]; render(); return; }
    if (d.tile != null && P.state === "ask") { P.tiles = [...(P.tiles || []), +d.tile]; render(); return; }
    if (d.un != null && P.state === "ask") { P.tiles = P.tiles.filter((_, k) => k !== +d.un); render(); return; }
  }
  switch (d.act) {
    case "next": advance(); break;
    case "hint": { P.hint = true; const v = ($("#ans") || {}).value; if (v != null) P.typed = v; render(); const i = $("#ans"); if (i) i.focus(); break; }
    case "check": doCheck(false); break;
    case "mic": micStart(); break;
    case "rpgo": view.rp.i = 0; view.rp.show = false; render(); break;
    case "rpnext": view.rp.i++; view.rp.show = false; addXP(2); save(); render(); break;
    case "rpshow": view.rp.show = true; render(); break;
    case "rpen": { const x = document.querySelector(".rpline .en"); if (x) x.hidden = !x.hidden; break; }
    case "rpswap": Object.keys(view.rp.assign).forEach(k => view.rp.assign[k] = 1 - view.rp.assign[k]); render(); break;
    case "rpswapgo": Object.keys(view.rp.assign).forEach(k => view.rp.assign[k] = 1 - view.rp.assign[k]); view.rp.i = 0; view.rp.show = false; render(); break;
    case "rpnextd": { const u = UMAP[view.rp.uid]; rpOpen(u.id, (view.rp.k + 1) % u.dialogues.length); break; }
    case "rpback": if (view.rp.i < 0) { view = { ...view, name: "unit", unit: view.rp.uid }; } else view.rp.i = -1; render(); break;
    case "micstop": try { mic.rec && mic.rec.stop(); } catch { } break;
    case "micnext": case "micprev": try { mic.rec && mic.rec.abort(); } catch { } mic = { ...mic, i: (mic.i + (d.act === "micnext" ? 1 : MIC_PHRASES.length - 1)) % MIC_PHRASES.length, state: "idle", heard: "", alts: [], conf: null, err: "" }; render(); break;
    case "talkmic": case "talkagain": talkListen(); break;
    case "showq": P.showQ = true; render(); break;
    case "signin": cloudSignIn(); break;
    case "sfxon": try { localStorage.removeItem("eesti-sfx"); } catch { } render(); sfx("ok"); break;
    case "sfxoff": try { localStorage.setItem("eesti-sfx", "off"); } catch { } render(); break;
    case "signout": cloudSignOut(); break;
    case "sron": try { localStorage.removeItem(SR_OFF); } catch { } render(); break;
    case "talkstop": try { P.rec && P.rec.stop(); } catch { } break;
    case "formcheck": {
      const e = P.q[P.i], v = {}; document.querySelectorAll(".fld").forEach(x => v[x.dataset.fk] = x.value.trim()); P.formv = v;
      const vals = Object.values(v), empty = e.fields.length - vals.filter(Boolean).length, lower = vals.some(x => /[a-zõäöüšž]/.test(x) && !/@/.test(x));
      P.result = !empty && !lower ? "ok" : "warn";
      P.formmsg = empty ? `${empty} field(s) still empty — on a real form every field counts.` : lower ? "Täitke trükitähtedega! Forms in Estonia often ask for BLOCK CAPITALS (e-mail can stay lowercase)." : "All fields filled in, in capitals. Exactly how an Estonian form wants it.";
      P.state = "shown"; P.total++; if (P.result === "ok") { P.right++; P.xp += 10; addXP(10); } persist(); render(); break; }
    case "writecheck": {
      const e = P.q[P.i], t = ($("#wr") || {}).value || ""; P.typed = t; S.writing[e.uid + ":" + e.task.slice(0, 20)] = t;
      const n = norm(t); P.found = e.check.filter(c => c.split("|").some(w => n.includes(norm(w))));
      P.state = "shown"; const x = Math.min(20, 5 + P.found.length * 4 + Math.min(5, Math.floor(t.split(/\s+/).length / 10))); P.xp += x; addXP(x); save(); persist(); render(); break; }
    case "skip": doCheck(true); break;
    case "nolisten": case "nospeak": {   // skip without counting as a mistake, and leave this kind out for an hour
      const t = d.act === "nolisten" ? "listen" : "talk"; setMuted(t === "listen" ? "listen" : "speak");
      try { P.rec && P.rec.abort(); } catch { }
      const cur = P.i; P.q = P.q.filter((x, j) => j < cur || x.t !== t);
      P.state = "ask"; P.sel = null; P.typed = ""; P.result = null; P.listening = false; P.heard = ""; P.micErr = "";
      toast(t === "listen" ? "OK — no listening questions for the next hour" : "OK — no speaking questions for the next hour");
      persist(); render(); break; }
    case "showen": document.querySelectorAll(".dlg .en").forEach(x => x.hidden = false); break;
    case "quit": P = null; go(view.unit ? "unit" : "home"); break;
    case "home": P = null; go("home"); break;
    case "review": startReview(dueKeys().slice(0, 20)); break;
    case "revweak": startReview(shuffle(myWordList().filter(x => x.s === "weak").map(x => x.k)).slice(0, 30)); break;
    case "revshown": { const f = view.mf || "all", q = view.mq || ""; startReview(shuffle(myWordList().filter(x => f === "all" || x.s === f).filter(x => !q || flat(x.it.et).includes(flat(q)) || norm(x.it.en).includes(norm(q))).map(x => x.k)).slice(0, 30)); break; }
    case "revsel": startReview(shuffle([...(view.msel || [])])); view.msel = new Set(); break;
    case "writing": {   // sentences from units you've started, English → Estonian
      const us = UNITS.filter(u => lessonsOf(u).some(L => S.done[u.id + ":" + L.id])); const src = (us.length ? us : UNITS.slice(0, 2));
      const pool = src.flatMap(u => u.vocab.filter(r => r[3] && r[4]).map(r => [r[3], r[4]]).concat((u.phrases || []).filter(p => p[0].split(" ").length >= 3), u.dialogues.flatMap(d => d.lines.filter(l => l[1].split(" ").length >= 3 && l[1].split(" ").length <= 10).map(l => [l[1], l[2]]))));
      startPlayer(pick(pool, 10).map(x => sentFor(x[0], x[1])), { review: true, title: "Writing practice" }); break; }
    case "weak": { const w = Object.entries(S.srs).filter(([k, r]) => r[3] > 0 && item(k)).sort((a, b) => (b[1][3] - b[1][2] / 2) - (a[1][3] - a[1][2] / 2)).slice(0, 15).map(([k]) => k); startReview(w); break; }
    case "session": { const due = dueKeys().slice(0, 15); if (due.length) startReview(due); else { const nx = nextLesson(); if (nx) { view.unit = nx.u.id; startLesson(nx.u.id, nx.L.id); } else startReview(Object.keys(S.srs).slice(0, 20)); } break; }
    case "continue": { const lo = lastOpen(), g = lo || nextLesson(); if (g) { view.unit = g.u.id; startLesson(g.u.id, g.L.id); } break; }
    case "startnext": { const nx = nextLesson(); if (nx) { view.unit = nx.u.id; startLesson(nx.u.id, nx.L.id); } break; }
    case "switch": pickProfile(); break;
  }
});
document.addEventListener("click", ev => { const ln = ev.target.closest(".dlg .ln"); if (ln && !ev.target.closest("button,.w")) { const en = ln.querySelector(".en"); if (en) en.hidden = !en.hidden; } });
document.addEventListener("keydown", ev => {
  if (view.name !== "player" || !P || P.i >= P.q.length) return;
  if (ev.key === "Enter") {
    ev.preventDefault();
    const e = P.q[P.i];
    if (["learn", "note", "dialogue"].includes(e.t) || P.state !== "ask") advance();
    else if (e.t === "type" || (e.t === "cloze" && e.mode === "type") || P.sel != null || (P.tiles || []).length) doCheck(false);
  } else if (P.state === "ask" && /^[1-4]$/.test(ev.key) && !$("#ans")) { const e = P.q[P.i]; if (e.options && e.options[+ev.key - 1] != null) { P.sel = e.options[+ev.key - 1]; render(); } }
});
document.addEventListener("input", ev => {
  if (ev.target.id === "mq") { view.mq = ev.target.value; const pos = ev.target.selectionStart; render(); const i = $("#mq"); i.focus(); i.setSelectionRange(pos, pos); return; }
  if (ev.target.dataset && ev.target.dataset.msel) { const s = view.msel || (view.msel = new Set()); ev.target.checked ? s.add(ev.target.dataset.msel) : s.delete(ev.target.dataset.msel); render(); return; }
  if (ev.target.id === "wq") { view.q = ev.target.value; const pos = ev.target.selectionStart; render(); const i = $("#wq"); i.focus(); i.setSelectionRange(pos, pos); }
  if (ev.target.id === "gq") { view.gq = ev.target.value; const pos = ev.target.selectionStart; render(); const i = $("#gq"); i.focus(); i.setSelectionRange(pos, pos); }
  if (ev.target.dataset.write != null) { const i = ev.target.dataset.write; S.writing[i] = ev.target.value; const n = ev.target.value.trim() ? ev.target.value.trim().split(/\s+/).length : 0; const c = $("#wc" + i); if (c) c.textContent = n + " words"; save(); }
});

/* ---------- local profiles (when not signed in) ---------- */
// remove a learner and all their progress (also on other synced devices)
async function removeProfile(n) {
  if (store.profile && store.all.profiles[store.profile]) store.all.profiles[store.profile] = S;
  delete store.all.profiles[n]; store.all.deleted = Object.assign({}, store.all.deleted, { [n]: Date.now() });
  if (store.profile === n) { store.profile = null; S = blank(); P = null; }
  if (store.all.last === n) store.all.last = Object.keys(store.all.profiles)[0] || null;
  if (store.mode === "local") { lsSet(LS, store.all); if (cloud.user) cloudWrite(); }
  else { try { await store.ref.set(JSON.parse(JSON.stringify(store.all))); } catch { } }
  toast(`${n} removed`);
}
function pickProfile() {
  if (document.querySelector(".modal")) return;
  const names = Object.keys(store.all.profiles);
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div class="card"><h2 style="margin-top:0">Who's learning?</h2><p class="small mute">Each learner gets their own separate progress.</p><div style="display:grid;gap:8px">${names.map(n => `<div class="profrow" data-row="${esc(n)}"><button class="btn ${n === store.profile ? "" : "ghost"}" style="flex:1" data-prof="${esc(n)}">${esc(n)}${n === store.profile ? "<small>current</small>" : ""}</button><button class="btn ghost profdel" data-del="${esc(n)}" aria-label="Remove ${esc(n)}" title="Remove">✕</button></div>`).join("")}</div><form id="pf" class="row" style="margin-top:12px"><input class="inp" style="margin:0;flex:1" id="pn" placeholder="${names.length ? "Add a learner" : "Your name"}" value="${names.length ? "" : esc(store.name || "")}" maxlength="24"><button class="btn">Add</button></form></div>`;
  document.body.appendChild(m);
  m.addEventListener("click", async e => {
    const del = e.target.closest("[data-del]"), yes = e.target.closest("[data-delyes]"), no = e.target.closest("[data-delno]");
    if (del) { const n = del.dataset.del, row = del.parentNode; row.innerHTML = `<div class="small" style="flex:1">Remove <b>${esc(n)}</b> and all their progress? This can't be undone.</div><button class="btn bad" data-delyes="${esc(n)}">Remove</button><button class="btn ghost" data-delno>Cancel</button>`; return; }
    if (no) { m.remove(); pickProfile(); return; }
    if (yes) { await removeProfile(yes.dataset.delyes); m.remove(); pickProfile(); render(); return; }
    const b = e.target.closest("[data-prof]"); if (b) { useProfile(b.dataset.prof); m.remove(); } else if (e.target === m && Object.keys(store.all.profiles).length && store.profile) m.remove();
  });
  m.querySelector("#pf").addEventListener("submit", e => { e.preventDefault(); const n = m.querySelector("#pn").value.trim(); if (n) { useProfile(n); m.remove(); } });
}
function useProfile(n) {
  if (store.profile && store.all.profiles[store.profile]) store.all.profiles[store.profile] = S;
  if (store.all.deleted) delete store.all.deleted[n];        // a removed name can be added again
  store.profile = n;
  S = Object.assign(blank(), store.all.profiles[n] || {}); store.all.profiles[n] = S; store.all.last = n;
  save(); flush(); P = null; go("home");
}

/* ---------- cloud sync (Firebase, only on the standalone site) ---------- */
const FB = { apiKey: "AIzaSyCcnO62OP_gbJBqwnKW727XZ9mXBxhTmSg", authDomain: "eestimarket-7e7cd.firebaseapp.com", projectId: "eestimarket-7e7cd", storageBucket: "eestimarket-7e7cd.firebasestorage.app", messagingSenderId: "112085869216", appId: "1:112085869216:web:b14de7392c1cd4425cdfc5" };
const FBV = "https://www.gstatic.com/firebasejs/10.12.2/";
let cloud = { user: null, state: "", err: "", at: 0, fb: null, pushT: null };
async function cloudLib() {
  if (cloud.fb) return cloud.fb;
  const [A, U, F] = await Promise.all([import(FBV + "firebase-app.js"), import(FBV + "firebase-auth.js"), import(FBV + "firebase-firestore.js")]);
  const app = A.initializeApp(FB), auth = U.getAuth(app), db = F.getFirestore(app);
  cloud.fb = { U, F, auth, db }; return cloud.fb;
}
// merge two progress records for the same learner: nothing done on either device is lost
function mergeS(a, b) {
  if (!a) return b; if (!b) return a;
  const m = Object.assign(blank(), a, b);
  m.done = Object.assign({}, a.done, b.done);
  m.tests = Object.assign({}, a.tests); Object.entries(b.tests || {}).forEach(([k, v]) => { m.tests[k] = Math.max(+v || 0, +m.tests[k] || 0); });
  m.xp = Object.assign({}, a.xp); Object.entries(b.xp || {}).forEach(([k, v]) => { m.xp[k] = Math.max(v || 0, m.xp[k] || 0); });
  const tot = e => e ? (e[2] || 0) + (e[3] || 0) : -1;
  m.srs = Object.assign({}, a.srs); Object.entries(b.srs || {}).forEach(([k, v]) => { if (tot(v) >= tot(m.srs[k])) m.srs[k] = v; });
  m.writing = Object.assign({}, b.writing, a.writing); Object.entries(b.writing || {}).forEach(([k, v]) => { if (String(v || "").length > String(m.writing[k] || "").length) m.writing[k] = v; });
  m.resume = Object.assign({}, b.resume, a.resume);
  m.started = [a.started, b.started].filter(Boolean).sort()[0] || m.started;
  m.goal = a.goal || b.goal; m.cur = a.cur || b.cur;
  return m;
}
function mergeAll(local, remote) {
  const deleted = Object.assign({}, remote.deleted || {}); Object.entries(local.deleted || {}).forEach(([n, t]) => deleted[n] = Math.max(t, deleted[n] || 0));
  const out = { profiles: {}, last: local.last || remote.last, deleted };
  new Set([...Object.keys(local.profiles || {}), ...Object.keys(remote.profiles || {})]).forEach(n => { if (!deleted[n]) out.profiles[n] = mergeS(local.profiles[n], (remote.profiles || {})[n]); });
  return out;
}
async function cloudPull() {
  const { F, db } = cloud.fb, ref = F.doc(db, "users", cloud.user.uid);
  const snap = await F.getDoc(ref);
  if (snap.exists()) {
    let remote = null; try { remote = JSON.parse(snap.data().data); } catch { }
    if (remote && remote.profiles) {
      if (store.profile) store.all.profiles[store.profile] = S;
      store.all = mergeAll(store.all, remote);
      const n = store.profile && store.all.profiles[store.profile] ? store.profile : store.all.last;
      if (n && store.all.profiles[n]) { store.profile = n; S = Object.assign(blank(), store.all.profiles[n]); store.all.profiles[n] = S; }
      lsSet(LS, store.all);
      if (!P) render();
    }
  }
  await cloudWrite();
  if (!store.profile) pickProfile();
}
async function cloudWrite() {
  if (!cloud.user || !cloud.fb) return;
  const { F, db } = cloud.fb;
  if (store.profile) store.all.profiles[store.profile] = S;
  cloud.state = "saving";
  try { await F.setDoc(F.doc(db, "users", cloud.user.uid), { data: JSON.stringify(store.all), updated: Date.now() }); cloud.state = ""; cloud.at = Date.now(); }
  catch (e) { cloud.state = "error"; clearTimeout(cloud.pushT); cloud.pushT = setTimeout(cloudWrite, 15000); }
  if (view.name === "home" && !P) render();
}
function cloudPush() { if (!cloud.user) return; clearTimeout(cloud.pushT); cloud.pushT = setTimeout(cloudWrite, 2500); }
async function cloudInit() {
  if (!/^https?:$/.test(location.protocol)) return;     // the file:// preview has no sign-in
  try {
    const { U, auth } = await cloudLib();
    try { await U.getRedirectResult(auth); } catch (e) { cloud.err = authMsg(e); }
    U.onAuthStateChanged(auth, async u => {
      cloud.user = u; cloud.err = cloud.err || ""; cloud.state = "";
      if (u) { try { await cloudPull(); } catch (e) { cloud.err = "Couldn't load your saved progress: " + (e.code || e.message); } }
      if (view.name === "home" && !P) render();
    });
  } catch (e) { cloud.err = "Sync is unavailable right now (couldn't load Google sign-in)."; }
}
function authMsg(e) {
  const c = (e && e.code) || "";
  return c === "auth/unauthorized-domain" ? "This address isn't allowed to sign in. Use elshanjh.github.io/eestimarket." : c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request" ? "" : c === "auth/network-request-failed" ? "No connection to Google. Check your internet." : "Sign-in failed (" + (c || (e && e.message) || "unknown") + ").";
}
async function cloudSignIn() {
  cloud.state = "loading"; cloud.err = ""; render();
  try {
    const { U, auth } = await cloudLib(), prov = new U.GoogleAuthProvider(); prov.setCustomParameters({ prompt: "select_account" });
    try { await U.signInWithPopup(auth, prov); }
    catch (e) { if (["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"].includes(e.code)) await U.signInWithRedirect(auth, prov); else throw e; }
  } catch (e) { cloud.err = authMsg(e); }
  cloud.state = ""; render();
}
async function cloudSignOut() { await flush(); await cloudWrite(); const { U, auth } = await cloudLib(); await U.signOut(auth); cloud.user = null; render(); }

/* ---------- boot ---------- */
async function boot() {
  render();
  const open = all => { store.all = all && all.profiles ? all : { profiles: {} }; const last = store.all.last; if (last && store.all.profiles[last]) useProfile(last); else { render(); pickProfile(); } };
  const local = () => { store.mode = "local"; open(lsGet(LS)); cloudInit(); };
  if (!window.claude || !window.claude.use) { local(); return; }
  claude.use("tts").then(t => { if (t) { tts = t; render(); } }).catch(() => { });
  claude.use("sample").then(sm => { if (sm) { tutor.sample = sm; tutorRender(); } }).catch(() => { });
  let db = null, user = null;
  try { [db, user] = await Promise.all([claude.use("db"), claude.use("user")]); } catch { }
  const uid = user ? await user.id().catch(() => null) : null;
  if (!db || !uid) { local(); return; }
  try {
    const ref = db.doc("data/users/" + uid + "/progress");
    const snap = await Promise.race([ref.get(), new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 10000))]);
    let name = "";
    try { const me = await user.me(); if (me && me.name) name = me.name.split(" ")[0]; } catch { }
    let data = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
    if (data && !data.profiles && data.srs) data = { profiles: { [name || "Me"]: data }, last: name || "Me" };
    Object.assign(store, { mode: "db", ref, uid, name, profile: null });
    open(data);
  } catch (e) { toast("Couldn't reach saved progress — using this browser for now."); local(); }
}
boot();
}
