"use strict";
/* =====================================================================
   Học từ vựng N5 – Minna no Nihongo
   ===================================================================== */

/* ---------- Dữ liệu ---------- */
const WORDS = [];
for (const l in VOCAB_RAW) {
  const exl = (typeof EX_RAW !== "undefined" && EX_RAW[l] || "").trim().split("\n");
  VOCAB_RAW[l].trim().split("\n").forEach((line, i) => {
    const [kana, kanji, vi] = line.split("|");
    const e = (exl[i] || "").split("|");
    WORDS.push({ id: l + "-" + i, lesson: +l, kana, kanji, vi,
      ex: e[0] === kana && e[1] ? { jp: e[1], vi: e[2] } : null });
  });
}
const BYID = Object.fromEntries(WORDS.map(w => [w.id, w]));
const LESSONS = [...new Set(WORDS.map(w => w.lesson))];
const GPOINTS = [];
if (typeof GRAMMAR === "undefined") window.GRAMMAR = {};
for (const l in GRAMMAR) GRAMMAR[l].forEach((g, i) => GPOINTS.push({ ...g, id: `g${l}-${i}`, lesson: +l, g: true }));
const GBYID = Object.fromEntries(GPOINTS.map(g => [g.id, g]));
const KANJI = [];
if (typeof KANJI_RAW !== "undefined") KANJI_RAW.trim().split("\n").forEach(line => {
  const [c, l, hv, vi, on, kun, extra] = line.split("|");
  KANJI.push({ id: "k-" + c, c, lesson: +l, hv, vi, on, kun, k: true,
    extra: (extra || "").split(";").filter(Boolean).map(x => { const [w, r, m] = x.split("="); return { w, r, m, pure: true }; }) });
});
const KBYID = Object.fromEntries(KANJI.map(k => [k.id, k]));
const KBYC = Object.fromEntries(KANJI.map(k => [k.c, k]));
const KQUIZ = []; // từ chỉ gồm kanji N5 + kana: dùng cho câu hỏi "đọc từ"
{
  const clean = s => String(s || "").replace(/[〜~?？!！]/g, "").replace(/\[[^\]]*\]/g, "").trim();
  const isK = ch => /[\u4e00-\u9fff]/.test(ch), seen = new Set();
  for (const w of WORDS) {
    const kw = clean(w.kanji), r = clean(w.kana);
    if (!kw || kw.length > 6 || /[\s、。]/.test(kw) || seen.has(kw)) continue;
    seen.add(kw);
    const pure = [...kw].every(ch => !isK(ch) || KBYC[ch]);
    const e = { w: kw, r, m: w.vi, lesson: w.lesson, pure, quiz: pure && kw.length <= 5 && /^[ぁ-ゖァ-ヺー]+$/.test(r) };
    if (e.quiz) KQUIZ.push(e);
    for (const ch of new Set(kw)) if (KBYC[ch]) (KBYC[ch].words ||= []).push(e);
  }
  // ví dụ: từ chỉ gồm kanji N5 trước, theo thứ tự bài
  for (const k of KANJI) k.words = k.extra.concat((k.words || []).sort((a, b) => (b.pure - a.pure) || (a.lesson - b.lesson)));
}

/* ---------- Trạng thái (lưu trong trình duyệt) ---------- */
const KEY = "n5mnn.v1";
const DEF = { sel: [1], tab: "study", dir: "jp", newLimit: 20, speak: false, allDue: true, optOpen: false,
  pmode: "mc", qdir: "mix", hideOpts: true, leechOnly: false, goal: 20, gmode: "learn", kmode: "board", vtab: "study", furi: true, cards: {}, notes: {}, days: {}, gram: {}, kanji: {} };
let S = { ...DEF };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
if (S.tab === "quiz") S.tab = "practice";
if (!["study", "practice", "list", "grammar", "kanji", "stats"].includes(S.tab)) S.tab = "study";
for (const k of ["gram", "kanji"]) if (!S[k] || typeof S[k] !== "object") S[k] = {};
if (!["learn", "practice"].includes(S.gmode)) S.gmode = "learn";
if (!["board", "practice"].includes(S.kmode)) S.kmode = "board";
if (!["study", "practice", "list"].includes(S.vtab)) S.vtab = "study";
delete S._side;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- Tiện ích ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
const dlabel = d => { const x = new Date(d * 864e5); return x.getUTCDate() + "/" + (x.getUTCMonth() + 1); };
const mainJP = w => w.kanji || w.kana;
const fold = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
let lastPtr = "mouse"; // loại thiết bị trỏ gần nhất: touch / mouse / pen
document.addEventListener("pointerdown", e => { lastPtr = e.pointerType || "mouse"; }, true);
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2800); }

/* ---------- Phát âm ---------- */
let jaVoice = null;
function pickVoice() { jaVoice = speechSynthesis.getVoices().find(v => /^ja([-_]|$)/i.test(v.lang)) || null; }
if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text) {
  if (!window.speechSynthesis || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP"; if (jaVoice) u.voice = jaVoice; u.rate = .85;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const speakWord = w => say(variants(w.kana)[0]);

/* ---------- Kana & romaji ---------- */
const kata2hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
// Biến thể để so khớp: bỏ 〜 và dấu câu; phần trong [ ] có thể có hoặc không
function variants(s) {
  const base = String(s || "").replace(/[〜~?？、。・!！\s]/g, "");
  const a = base.replace(/\[[^\]]*\]/g, ""), b = base.replace(/[[\]]/g, "");
  return a === b ? [a] : [a, b];
}
const R2K = (() => {
  const m = {}, V = "aiueo";
  const rows = { "": "あいうえお", k: "かきくけこ", g: "がぎぐげご", s: "さしすせそ", z: "ざじずぜぞ", t: "たちつてと", d: "だぢづでど",
    n: "なにぬねの", h: "はひふへほ", b: "ばびぶべぼ", p: "ぱぴぷぺぽ", m: "まみむめも", r: "らりるれろ", x: "ぁぃぅぇぉ", l: "ぁぃぅぇぉ" };
  for (const c in rows) [...rows[c]].forEach((k, i) => { m[c + V[i]] = k; });
  Object.assign(m, { ya: "や", yu: "ゆ", yo: "よ", wa: "わ", wo: "を", wi: "うぃ", we: "うぇ", shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ",
    ca: "か", cu: "く", co: "こ", vu: "ゔ", fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ", thi: "てぃ", dhi: "でぃ",
    xya: "ゃ", xyu: "ゅ", xyo: "ょ", lya: "ゃ", lyu: "ゅ", lyo: "ょ", xtu: "っ", ltu: "っ", xtsu: "っ", ltsu: "っ", xwa: "ゎ", "-": "ー" });
  const yo = { k: "き", g: "ぎ", n: "に", h: "ひ", b: "び", p: "ぴ", m: "み", r: "り", s: "し", z: "じ", j: "じ", t: "ち", c: "ち", d: "ぢ" };
  for (const c in yo) { m[c + "ya"] = yo[c] + "ゃ"; m[c + "yu"] = yo[c] + "ゅ"; m[c + "yo"] = yo[c] + "ょ"; }
  for (const [p, k] of [["sh", "し"], ["ch", "ち"], ["j", "じ"]]) { m[p + "a"] = k + "ゃ"; m[p + "u"] = k + "ゅ"; m[p + "o"] = k + "ょ"; m[p + "e"] = k + "ぇ"; }
  return m;
})();
// Romaji -> hiragana (giống bộ gõ). final=false: giữ chữ "n" cuối để còn gõ tiếp
function toHira(str, final) {
  const s = String(str).toLowerCase(); let out = "", i = 0;
  while (i < s.length) {
    const ch = s[i], nx = s[i + 1];
    if (!/[a-z'\-]/.test(ch)) { out += ch; i++; continue; }
    if (ch === "n") {
      if (nx === "'") { out += "ん"; i += 2; continue; }
      if (nx === "n") { out += "ん"; i += /[aiueoy]/.test(s[i + 2] || "") ? 1 : 2; continue; }
      if (nx === undefined) { out += final ? "ん" : "n"; i++; continue; }
      if (!/[aiueoy]/.test(nx)) { out += "ん"; i++; continue; }
    }
    if (/[bcdfghjkmpqrstvwxyz]/.test(ch) && (nx === ch || (ch === "t" && nx === "c"))) { out += "っ"; i++; continue; }
    let hit = false;
    for (let L = 4; L > 0; L--) { const k = s.substr(i, L); if (R2K[k]) { out += R2K[k]; i += L; hit = true; break; } }
    if (!hit) { out += ch; i++; }
  }
  return out;
}
const K2R = (() => {
  const m = {};
  for (const [r, k] of Object.entries(R2K)) if (!m[k] || r.length < m[k].length) m[k] = r;
  Object.assign(m, { し: "shi", ち: "chi", つ: "tsu", ふ: "fu", じ: "ji", ぢ: "ji", づ: "zu", を: "o", ん: "n",
    しゃ: "sha", しゅ: "shu", しょ: "sho", ちゃ: "cha", ちゅ: "chu", ちょ: "cho", じゃ: "ja", じゅ: "ju", じょ: "jo", ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
    ゃ: "ya", ゅ: "yu", ょ: "yo", ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o" });
  return m;
})();
// Dạng chuẩn để so đáp án: kana -> romaji, bỏ qua khác biệt nhỏ (nn/n, は/わ cuối câu, を/お, ー/nguyên âm dài)
function canon(s) {
  s = kata2hira(s); let out = "";
  for (let i = 0; i < s.length; i++) {
    const one = s[i], two = s.substr(i, 2);
    if (one === "っ") { const nx = K2R[s.substr(i + 1, 2)] || K2R[s[i + 1]] || ""; out += nx[0] || ""; continue; }
    if (one === "ー") { const m = out.match(/([aiueo])[^aiueo]*$/); out += m ? m[1] : ""; continue; }
    if (two.length === 2 && K2R[two]) { out += K2R[two]; i++; continue; }
    out += K2R[one] ?? one;
  }
  return out.replace(/nn/g, "n").replace(/ha$/, "wa");
}
const scriptTag = s => { const k = /[ァ-ヺ]/.test(s), h = /[ぁ-ゖ]/.test(s); return k && h ? "Hiragana + Katakana" : k ? "Katakana" : "Hiragana"; };

// Tập đáp án chấp nhận khi gõ (gồm cả từ khác có cùng nghĩa tiếng Việt)
function answersFor(w, extra) {
  const set = new Set(), add = s => variants(s).forEach(v => v && set.add(canon(v)));
  add(w.kana); if (w.kanji) add(w.kanji);
  if (extra) extra.forEach(add);
  else WORDS.forEach(x => { if (x !== w && x.vi === w.vi) { add(x.kana); if (x.kanji) add(x.kanji); } });
  return set;
}

const kanjiNum = n => { const d = "〇一二三四五六七八九"; return n < 10 ? d[n] : n < 100 ? (n >= 20 ? d[n / 10 | 0] : "") + "十" + (n % 10 ? d[n % 10] : "") : String(n); };
// Câu điền chỗ trống: tìm từ (hoặc gốc động từ/tính từ) trong câu ví dụ
function clozeFor(w) {
  if (!w.ex) return null;
  if (w.kana.startsWith("〜") && w.kanji) return null; // từ chỉ số đếm: cách đọc đổi theo số đứng trước
  const s = w.ex.jp, H = variants(w.kana)[0];
  const K = w.kanji ? variants(w.kanji)[0].replace(/\d+/g, n => kanjiNum(+n)) : ""; // 1日 → 一日 cho khớp câu ví dụ
  const cands = []; if (K) cands.push([K, H]); cands.push([H, H]);
  for (const suf of ["ます", "い"]) {
    if (!H.endsWith(suf)) continue;
    const hs = H.slice(0, -suf.length), ks = K.endsWith(suf) ? K.slice(0, -suf.length) : "";
    if (ks && ks !== hs) cands.push([ks, hs]);
    if (hs.length >= 2) cands.push([hs, hs]);
  }
  for (const [surf, read] of cands) {
    if (!surf) continue;
    const i = s.indexOf(surf); if (i < 0) continue;
    const pre = s.slice(0, i), post = s.slice(i + surf.length);
    if ((pre + post).replace(/[。、?？!！\s]/g, "").length < 2) return null;
    return { pre, post, surf, read };
  }
  return null;
}

/* ---------- Lặp lại ngắt quãng ---------- */
const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // số ngày tới lần ôn sau, theo "hộp" 0..6
const MASTERED = 4, LEECH = 3, HITS_NEEDED = 2;
const card = w => S.cards[w.id];
const learned = w => !!S.cards[w.id];
const isDue = w => { const c = S.cards[w.id]; return !!c && c.due <= today(); };
const isLeech = w => (S.cards[w.id]?.bad || 0) >= LEECH;

// res: "fail" (sai/quên) | "hard" (khó / trắc nghiệm đúng) | "good" (nhớ chắc)
function applyResult(w, res) {
  const t = today();
  const store = w.g ? S.gram : w.k ? S.kanji : S.cards; // w.g: mẫu ngữ pháp, w.k: chữ kanji
  const c = store[w.id] || (store[w.id] = { box: 0, due: t, hits: 0, bad: 0, n: 0 });
  c.n = (c.n || 0) + 1; c.last = t; c.hits = c.hits || 0; c.bad = c.bad || 0;
  if (res === "fail") { if (c.box > 0) c.bad++; c.box = 0; c.hits = 0; c.due = t; }
  else if (c.due > t) { /* ôn trước hạn: giữ nguyên lịch */ }
  else if (c.box === 0) { if (res === "good" && ++c.hits >= HITS_NEEDED) { c.box = 1; c.hits = 0; c.due = t + INTERVALS[1]; } }
  else if (res === "good") { c.box = Math.min(c.box + 1, 6); c.due = t + INTERVALS[c.box]; }
  else c.due = t + INTERVALS[c.box];
  countAnswer(); save();
  return c;
}
function introduce(w) { const t = today(); S.cards[w.id] = { box: 0, due: t, hits: 0, bad: 0, n: 0, last: t }; dayRec().n++; save(); }

/* ---------- Chuỗi ngày học & mục tiêu ---------- */
function dayRec(d = today()) { let r = S.days[d]; if (!r || typeof r !== "object") r = S.days[d] = { a: 0, n: 0 }; return r; }
function countAnswer() {
  const r = dayRec(); r.a++;
  if (r.a === S.goal) toast("🎉 Đã đạt mục tiêu hôm nay! Ngày mai nhớ quay lại để giữ chuỗi nhé.");
  renderTop();
}
const metGoal = d => (S.days[d]?.a || 0) >= S.goal;
function streak() { const t = today(); let d = metGoal(t) ? t : t - 1, n = 0; while (metGoal(d)) { n++; d--; } return n; }
function bestStreak() {
  let best = 0, run = 0, prev = null;
  for (const d of Object.keys(S.days).map(Number).filter(metGoal).sort((a, b) => a - b)) { run = prev !== null && d === prev + 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}
const duePool = () => WORDS.filter(w => isDue(w) && (S.allDue || S.sel.includes(w.lesson)));
function renderTop() {
  const r = dayRec(), pct = Math.min(100, r.a / S.goal * 100), gd = GPOINTS.filter(gDue).length, kd = KANJI.filter(kDue).length;
  $("#top").innerHTML = `<div class="row" style="justify-content:space-between">
    <span>🔥 <b>${streak()}</b> ngày liên tiếp</span>
    <span class="mute">Hôm nay <b style="color:var(--ink)">${r.a}/${S.goal}</b> lượt · <b style="color:var(--warn)">${duePool().length}</b> từ cần ôn${gd ? ` · <b style="color:var(--warn)">${gd}</b> mẫu NP` : ""}${kd ? ` · <b style="color:var(--warn)">${kd}</b> kanji` : ""}</span></div>
    <div class="bar" style="margin-top:6px"><i style="width:${pct}%"></i></div>`;
}

/* ---------- Khối dùng chung ---------- */
const jpBlock = w => `<div class="big">${esc(mainJP(w))}</div>${w.kanji ? `<div class="sub">${esc(w.kana)}</div>` : ""}`;
const viBlock = w => `<div class="big vi">${esc(w.vi)}</div>`;
const exHTML = w => w.ex ? `<div class="ex"><div class="j">${esc(w.ex.jp)} <button class="spk sm" data-say="${w.id}" aria-label="Nghe câu">🔊</button></div><div class="v">${esc(w.ex.vi)}</div></div>` : "";
function noteHTML(w) {
  const n = S.notes[w.id];
  return `<div class="note" data-note="${w.id}">${n ? `<div>💡 ${esc(n)}</div>` : ""}<button class="link" data-note-edit>✏️ ${n ? "Sửa" : "Thêm"} mẹo nhớ</button></div>`;
}
function editNote(d) {
  const id = d.dataset.note;
  d.innerHTML = `<textarea rows="2" maxlength="300" placeholder="Viết mẹo giúp bạn nhớ từ này (liên tưởng, câu chuyện, hình ảnh…)">${esc(S.notes[id] || "")}</textarea>
    <div class="row" style="margin-top:6px"><button class="btn sm" data-note-save>Lưu</button><button class="btn ghost sm" data-note-cancel>Hủy</button></div>`;
  d.querySelector("textarea").focus();
}
function saveNote(d) {
  const id = d.dataset.note, t = d.querySelector("textarea").value.trim();
  if (t) S.notes[id] = t; else delete S.notes[id];
  save(); d.outerHTML = noteHTML(BYID[id]);
}
document.addEventListener("click", e => {
  const g = s => e.target.closest(s);
  let el;
  if ((el = g("[data-speak]"))) speakWord(BYID[el.dataset.speak]);
  else if ((el = g("[data-say]"))) { const w = BYID[el.dataset.say]; if (w && w.ex) say(w.ex.jp); }
  else if ((el = g("[data-tts]"))) say(el.dataset.tts);
  else if ((el = g("[data-note-edit]"))) editNote(el.closest(".note"));
  else if ((el = g("[data-note-save]"))) saveNote(el.closest(".note"));
  else if ((el = g("[data-note-cancel]"))) { const d = el.closest(".note"); d.outerHTML = noteHTML(BYID[d.dataset.note]); }
});

/* ---------- Chọn bài & chuyển tab ---------- */
function reset() { Q = []; done = 0; total = 0; started = false; P = null; GQ = null; KQ = null; }
function renderChips() {
  $("#chips").innerHTML = LESSONS.map(l => `<button class="chip ${S.sel.includes(l) ? "on" : ""}" data-l="${l}">Bài ${l}</button>`).join("");
}
$("#chips").onclick = e => {
  const l = +e.target.dataset.l; if (!l) return; e.target.blur();
  S.sel = S.sel.includes(l) ? S.sel.filter(x => x !== l) : [...S.sel, l].sort((a, b) => a - b);
  save(); reset(); renderChips(); show();
};
$("#selAll").onclick = () => { S.sel = LESSONS.slice(); save(); reset(); renderChips(); show(); };
$("#selNone").onclick = () => { S.sel = []; save(); reset(); renderChips(); show(); };
// Thanh trên cùng: Từ vựng | Ngữ pháp | Kanji | Tiến độ; mỗi mục có thanh mục con
const SUBS = {
  vocab: [["study", "🃏 Học thẻ"], ["practice", "✍️ Luyện tập"], ["list", "📋 Danh sách"]],
  grammar: [["learn", "📖 Bài học"], ["practice", "✍️ Luyện tập"]],
  kanji: [["board", "🀄 Bảng chữ"], ["practice", "✍️ Luyện tập"]]
};
const topTab = t => ["study", "practice", "list"].includes(t) ? "vocab" : t;
$("#nav").onclick = e => {
  const t = e.target.closest("[data-t]")?.dataset.t; if (!t) return; e.target.blur();
  S.tab = t === "vocab" ? S.vtab : t; save(); show(); window.scrollTo(0, 0);
};
$("#sub").onclick = e => {
  const b = e.target.closest("[data-s]"); if (!b) return; b.blur();
  const k = b.dataset.s, t = topTab(S.tab);
  if (t === "vocab") S.tab = k; else if (t === "grammar") S.gmode = k; else S.kmode = k;
  save(); show();
};
function show() {
  const t = topTab(S.tab);
  if (t === "vocab") S.vtab = S.tab;
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  const cur = t === "vocab" ? S.tab : t === "grammar" ? S.gmode : S.kmode;
  $("#sub").innerHTML = SUBS[t] ? `<div class="subnav">${SUBS[t].map(([k, n]) => `<button data-s="${k}" class="${k === cur ? "on" : ""}">${n}</button>`).join("")}</div>` : "";
  $("#lessonBox").classList.toggle("hidden", S.tab === "stats");
  document.body.classList.toggle("nofuri", !S.furi);
  renderTop();
  ({ study: viewStudy, practice: viewPractice, grammar: viewGrammar, kanji: viewKanji, list: viewList, stats: viewStats })[S.tab]();
}

/* =====================================================================
   HỌC THẺ
   ===================================================================== */
let Q = [], done = 0, total = 0, flipped = false, started = false, side = "jp", spoke = "", sessionLabel = "";
function newSide() { side = S.dir === "mix" ? (Math.random() < .5 ? "jp" : "vi") : S.dir; }
function buildQueue(list) {
  if (list) { Q = shuffle(list); sessionLabel = "Ôn từ hay quên"; }
  else {
    const fresh = WORDS.filter(w => !learned(w) && S.sel.includes(w.lesson)).slice(0, S.newLimit);
    Q = shuffle([...duePool(), ...fresh]); sessionLabel = "";
  }
  done = 0; total = Q.length; flipped = false; started = true; spoke = ""; newSide();
}
function studyOpts() {
  return `<details class="card" id="sopt" ${S.optOpen ? "open" : ""}><summary>⚙️ Tùy chọn học thẻ</summary>
    <div class="row" style="margin-top:10px">
      <label class="mute">Mặt trước: <select id="dir"><option value="jp">Tiếng Nhật → Việt</option><option value="vi">Việt → Tiếng Nhật</option><option value="mix">Ngẫu nhiên</option></select></label>
      <label class="mute">Từ mới mỗi lượt: <input id="nl" type="number" min="1" max="100" value="${S.newLimit}" style="width:64px"></label>
    </div>
    <div style="margin-top:8px"><label class="mute"><input id="sp" type="checkbox" ${S.speak ? "checked" : ""}> Tự đọc từ tiếng Nhật (đọc khi thấy mặt tiếng Nhật)</label></div>
    <div><label class="mute"><input id="ad" type="checkbox" ${S.allDue ? "checked" : ""}> Ôn cả từ đến hạn ở các bài không chọn</label></div>
  </details>`;
}
function bindStudyOpts() {
  $("#sopt").ontoggle = e => { S.optOpen = e.target.open; save(); };
  const d = $("#dir"); d.value = S.dir;
  d.onchange = () => { S.dir = d.value; save(); newSide(); flipped = false; viewStudy(); };
  $("#nl").onchange = e => { S.newLimit = Math.min(100, Math.max(1, +e.target.value || 20)); save(); reset(); viewStudy(); };
  $("#sp").onchange = e => { S.speak = e.target.checked; save(); e.target.blur(); };
  $("#ad").onchange = e => { S.allDue = e.target.checked; save(); reset(); renderTop(); viewStudy(); };
}
function gradeLabels(c) {
  const t = today(), d = n => n + " ngày";
  if (c.due > t) return ["học lại", "giữ lịch", "giữ lịch"];
  if (c.box === 0) return ["học lại", "lát nữa", (c.hits || 0) + 1 >= HITS_NEEDED ? d(1) : "lát nữa"];
  return ["học lại", d(INTERVALS[c.box]), d(INTERVALS[Math.min(c.box + 1, 6)])];
}
function viewStudy() {
  if (!started) buildQueue();
  const v = $("#view");
  if (!Q.length) {
    const dueN = duePool().length, newN = WORDS.filter(w => !learned(w) && S.sel.includes(w.lesson)).length;
    const msg = total ? `🎉 Xong lượt học! Bạn đã hoàn thành <b>${done}</b> thẻ.` : (S.sel.length || dueN ? "✅ Hiện không có từ nào cần ôn." : "Hãy chọn ít nhất một bài ở trên.");
    v.innerHTML = studyOpts() + `<div class="card ctr"><p style="font-size:17px">${msg}</p>
      <p class="mute">Còn ${newN} từ mới chưa học trong các bài đã chọn · ${dueN} từ đến hạn ôn</p>
      <div class="row" style="justify-content:center"><button class="btn" id="again" ${newN + dueN ? "" : "disabled"}>Học tiếp</button>
      <button class="btn ghost" id="toPr">Luyện tập</button></div></div>`;
    bindStudyOpts();
    $("#again").onclick = () => { reset(); viewStudy(); };
    $("#toPr").onclick = () => { S.tab = "practice"; save(); show(); };
    return;
  }
  const w = Q[0], c = card(w), intro = !c;
  const tags = (intro ? `<span class="tag">Từ mới</span>` : c.box === 0 ? `<span class="tag">Đang học · cần nhớ thêm ${HITS_NEEDED - (c.hits || 0)} lần</span>` : "")
    + (isLeech(w) ? ` <span class="tag bad">⚠ hay quên</span>` : "");
  let inner, ctrl = "";
  if (intro) {
    inner = `${tags}${jpBlock(w)}<div class="ans">${viBlock(w)}</div>${exHTML(w)}${noteHTML(w)}`;
    ctrl = `<button class="btn wide" id="cont">Đã xem, tiếp tục <small>(Space)</small></button>`;
  } else {
    const front = side === "jp" ? jpBlock(w) : viBlock(w), back = side === "jp" ? viBlock(w) : jpBlock(w);
    inner = tags + front + (flipped ? `<div class="ans">${back}</div>${exHTML(w)}${noteHTML(w)}` : `<div class="hint">Chạm (hoặc Space) để lật thẻ</div>`);
    if (flipped) {
      const L = gradeLabels(c);
      ctrl = `<div class="grade">
        <button class="btn g1" data-g="1" title="Phím 1">Quên<small>${L[0]}</small></button>
        <button class="btn g2" data-g="2" title="Phím 2">Khó nhớ<small>${L[1]}</small></button>
        <button class="btn g3" data-g="3" title="Phím 3">Nhớ rồi<small>${L[2]}</small></button></div>`;
    }
  }
  v.innerHTML = studyOpts() + `
    <div class="mute row" style="justify-content:space-between;margin-bottom:6px">
      <span>${sessionLabel ? `<b>${sessionLabel}</b> · ` : ""}Xong ${done}/${total} · còn ${Q.length} thẻ</span><span>Bài ${w.lesson}</span></div>
    <div class="bar" style="margin-bottom:12px"><i style="width:${total ? done / total * 100 : 0}%"></i></div>
    <div class="card flash${intro ? " intro" : ""}" id="flash">${inner}</div>
    <div class="row" style="justify-content:center;margin-bottom:10px"><button class="btn ghost sm" data-speak="${w.id}">🔊 Nghe</button></div>
    ${ctrl}`;
  bindStudyOpts();
  $("#flash").onclick = e => { if (!intro && !e.target.closest("button,textarea,.note")) flip(); };
  if (intro) $("#cont").onclick = cont;
  v.querySelectorAll("[data-g]").forEach(b => b.onclick = () => answer(+b.dataset.g));
  // Tự đọc: chỉ đọc khi đang thấy mặt tiếng Nhật, để không lộ đáp án ở chiều Việt → Nhật
  const key = w.id + (intro ? "i" : flipped ? "b" : "f") + side;
  if (S.speak && key !== spoke && (intro || (side === "jp") !== flipped)) { spoke = key; speakWord(w); }
}
function flip() { if (!Q.length || !card(Q[0])) return; flipped = !flipped; viewStudy(); }
function cont() { const w = Q.shift(); introduce(w); Q.splice(Math.min(Q.length, 3), 0, w); spoke = ""; newSide(); viewStudy(); }
function answer(g) {
  const w = Q.shift(), c = applyResult(w, g === 1 ? "fail" : g === 2 ? "hard" : "good");
  if (c.box === 0) Q.splice(Math.min(Q.length, g === 1 ? 3 : g === 2 ? 4 : 6), 0, w); // chưa thuộc: gặp lại trong lượt
  else done++;
  flipped = false; spoke = ""; newSide(); viewStudy();
}

/* =====================================================================
   LUYỆN TẬP: trắc nghiệm · nghe · gõ từ · điền câu
   ===================================================================== */
let P = null;
const PM = { mc: "Trắc nghiệm", listen: "Nghe", type: "Gõ từ", cloze: "Điền câu" };
const PM_INFO = {
  mc: "Chọn nghĩa đúng. Đúng thì giữ lịch ôn, sai thì từ được đưa về học lại.",
  listen: "Nghe phát âm rồi chọn nghĩa. Luyện cho phần nghe của JLPT.",
  type: "Nhìn nghĩa, gõ cách đọc bằng romaji (vd: tabemasu → たべます) hoặc bàn phím tiếng Nhật. Đúng mà không cần gợi ý thì từ lên hộp.",
  cloze: "Điền từ còn thiếu vào câu ví dụ, gõ bằng romaji hoặc kana."
};
const N_Q = 10;
function practicePool() {
  let p = S.leechOnly ? WORDS.filter(isLeech) : WORDS.filter(w => learned(w) && S.sel.includes(w.lesson));
  if (S.pmode === "cloze") p = p.filter(w => w.cloze);
  return p;
}
function startPractice() {
  const t = today();
  // ưu tiên: từ đến hạn → hộp thấp → hay quên
  const key = w => { const c = card(w); return [c.due <= t ? 0 : 1, c.box, -(c.bad || 0), Math.random()]; };
  const ranked = practicePool().map(w => [key(w), w])
    .sort((a, b) => { for (let i = 0; i < 4; i++) if (a[0][i] !== b[0][i]) return a[0][i] - b[0][i]; return 0; }).map(x => x[1]);
  P = { mode: S.pmode, i: 0, score: 0, wrong: [], qs: shuffle(ranked.slice(0, N_Q)), cur: null };
}
function curQ() {
  if (P.cur && P.cur.i === P.i) return P.cur;
  const w = P.qs[P.i], q = { i: P.i, w, answered: false, hint: 0, input: "" };
  if (P.mode === "mc") q.side = S.qdir === "mix" ? (Math.random() < .5 ? "jp" : "vi") : S.qdir;
  if (P.mode === "mc" || P.mode === "listen") {
    const ok = x => x !== w && x.vi !== w.vi && x.kana !== w.kana && mainJP(x) !== mainJP(w);
    let d = shuffle(WORDS.filter(x => (S.sel.includes(x.lesson) || x.lesson === w.lesson) && ok(x))).slice(0, 3);
    if (d.length < 3) d = d.concat(shuffle(WORDS.filter(x => ok(x) && !d.includes(x))).slice(0, 3 - d.length));
    q.opts = shuffle([w, ...d]);
  }
  if (P.mode === "type") q.accept = answersFor(w);
  if (P.mode === "cloze") q.accept = answersFor(w, [w.cloze.read, w.kana]);
  return (P.cur = q);
}
function viewPractice() {
  const v = $("#view"), pool = practicePool();
  const seg = `<div class="seg">${Object.entries(PM).map(([k, n]) => `<button data-pm="${k}" class="${S.pmode === k ? "on" : ""}">${n}</button>`).join("")}</div>`;
  let opts = `<div class="card"><div class="mute" style="margin-bottom:6px">${PM_INFO[S.pmode]}</div><div class="row">`;
  if (S.pmode === "mc") opts += `<label class="mute">Hướng: <select id="qd"><option value="mix">Ngẫu nhiên</option><option value="jp">Nhật → Việt</option><option value="vi">Việt → Nhật</option></select></label>`;
  if (S.pmode === "mc" || S.pmode === "listen") opts += `<label class="mute"><input type="checkbox" id="ho" ${S.hideOpts ? "checked" : ""}> Ẩn đáp án (rê chuột hoặc chạm 1 lần để xem)</label>`;
  opts += `<label class="mute"><input type="checkbox" id="lo" ${S.leechOnly ? "checked" : ""}> Chỉ từ hay quên (${WORDS.filter(isLeech).length})</label></div></div>`;
  const bind = () => {
    v.querySelectorAll("[data-pm]").forEach(b => b.onclick = () => { S.pmode = b.dataset.pm; save(); P = null; viewPractice(); });
    const qd = $("#qd"); if (qd) { qd.value = S.qdir; qd.onchange = () => { S.qdir = qd.value; save(); P = null; viewPractice(); }; }
    const ho = $("#ho"); if (ho) ho.onchange = () => { S.hideOpts = ho.checked; save(); viewPractice(); };
    $("#lo").onchange = e => { S.leechOnly = e.target.checked; save(); P = null; viewPractice(); };
  };
  if (!pool.length) {
    const msg = S.leechOnly ? "Chưa có từ hay quên nào. Tốt lắm! 🎉"
      : S.pmode === "cloze" ? "Chưa có từ đã học nào có câu ví dụ phù hợp để điền. Hãy học thêm từ ở tab <b>Học thẻ</b>."
      : "Bạn chưa học từ nào trong các bài đã chọn. Hãy vào <b>Học thẻ</b> để học từ mới trước.";
    v.innerHTML = seg + opts + `<div class="card ctr"><p>${msg}</p>${S.leechOnly ? "" : `<button class="btn" id="toSt">Đi tới Học thẻ</button>`}</div>`;
    bind(); const b = $("#toSt"); if (b) b.onclick = () => { S.tab = "study"; save(); show(); };
    return;
  }
  if (!P || P.mode !== S.pmode) startPractice();

  // Kết quả
  if (P.i >= P.qs.length) {
    const n = P.qs.length;
    v.innerHTML = seg + opts + `<div class="card ctr"><div style="font-size:40px">${P.score >= n * .8 ? "🏆" : "💪"}</div>
      <p>Kết quả: <b>${P.score}/${n}</b></p>
      ${P.wrong.length ? `<p class="mute">Các từ sai đã được đưa về học lại trong Học thẻ:</p><div style="text-align:left">${P.wrong.map(w => `<div class="item"><div class="jp">${esc(mainJP(w))}${w.kanji ? `<small>${esc(w.kana)}</small>` : ""}</div><div class="vi">${esc(w.vi)}</div><button class="spk" data-speak="${w.id}" aria-label="Nghe">🔊</button></div>`).join("")}</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="again">Làm lượt mới</button>${P.wrong.length ? `<button class="btn ghost" id="toSt">Ôn lại bằng thẻ</button>` : ""}</div></div>`;
    bind();
    $("#again").onclick = () => { P = null; viewPractice(); };
    const ts = $("#toSt"); if (ts) ts.onclick = () => { reset(); S.tab = "study"; save(); show(); };
    return;
  }

  const q = curQ(), w = q.w;
  const head = `<div class="mute" style="margin-bottom:6px">Câu ${P.i + 1}/${P.qs.length} · Đúng ${P.score}</div>
    <div class="bar" style="margin-bottom:12px"><i style="width:${P.i / P.qs.length * 100}%"></i></div>`;
  const next = `<button class="btn wide" id="next" style="margin-top:14px">Câu tiếp → <small>(Enter)</small></button>`;
  let body;
  if (P.mode === "mc" || P.mode === "listen") {
    const showVi = P.mode === "listen" || q.side === "jp";
    const noVoice = P.mode === "listen" && window.speechSynthesis && speechSynthesis.getVoices().length && !jaVoice;
    const prompt = P.mode === "listen"
      ? `<button class="bigspk" id="replay" aria-label="Nghe lại">🔊</button><div class="hint">Nghe rồi chọn nghĩa đúng · chạm 🔊 để nghe lại</div>
         ${noVoice ? `<div class="mute">Máy này có thể chưa có giọng đọc tiếng Nhật; hãy cài giọng tiếng Nhật trong cài đặt của máy.</div>` : ""}
         ${q.answered ? `<div style="margin-top:12px">${jpBlock(w)}</div>` : ""}`
      : (q.side === "jp" ? jpBlock(w) : viBlock(w));
    const label = o => showVi ? esc(o.vi) : `${esc(mainJP(o))}${o.kanji ? ` <span class="mute">(${esc(o.kana)})</span>` : ""}`;
    const veil = S.hideOpts && !q.answered ? " veil" : "";
    body = `<div class="card ctr" style="padding:22px">${prompt}
      <div class="opts">${q.opts.map((o, k) => {
        const cls = q.answered ? (o === w ? " right" : o === q.picked ? " wrong" : "") : veil;
        return `<button class="opt${cls}" data-k="${k}">${k + 1}. <span class="t">${label(o)}</span></button>`;
      }).join("")}</div>
      ${q.answered ? exHTML(w) + noteHTML(w) + next : ""}</div>`;
  } else {
    let prompt;
    if (P.mode === "type") prompt = `<span class="tag">${scriptTag(w.kana)}</span>${viBlock(w)}`;
    else {
      const z = w.cloze;
      const pm = z.post.match(/^[。、?？!！]*/)[0]; // giữ dấu câu liền với chỗ trống, không rớt dòng
      prompt = `<div class="cloze">${esc(z.pre)}<span class="nw"><span class="blank">${q.answered ? esc(z.surf) : "？"}</span>${esc(pm)}</span>${esc(z.post.slice(pm.length))}${q.answered ? ` <button class="spk sm" data-say="${w.id}" aria-label="Nghe câu">🔊</button>` : ""}</div>
        <div class="mute" style="margin-top:6px">${esc(w.ex.vi)}</div><div class="hint">Từ cần điền có nghĩa là: <b>${esc(w.vi)}</b></div>`;
    }
    const target = P.mode === "cloze" ? variants(w.cloze.read)[0] : variants(w.kana)[0];
    let area;
    if (!q.answered) {
      area = `${q.hint ? `<div class="mute" style="margin-bottom:6px">Gợi ý: <b class="jpf" style="font-size:18px;color:var(--ink)">${esc(target.slice(0, q.hint))}</b>${"＿".repeat(Math.max(0, target.length - q.hint))}</div>` : ""}
        <input id="ans" class="ans-in" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Gõ romaji, vd: tabemasu" value="${esc(q.input)}">
        <div class="preview" id="pv">${esc(toHira(q.input, false))}</div>
        <div class="row fill"><button class="btn" id="chk">Kiểm tra</button><button class="btn ghost" id="hintB" ${q.hint >= target.length ? "disabled" : ""}>💡 Gợi ý</button><button class="btn ghost" id="dunno">Không nhớ</button></div>`;
    } else {
      const full = `<span class="jpf">${esc(mainJP(w))}</span>${w.kanji ? ` (<span class="jpf">${esc(w.kana)}</span>)` : ""}`;
      const ans = P.mode === "cloze" && w.cloze.surf !== mainJP(w) ? `<span class="jpf">${esc(w.cloze.surf)}</span> (<span class="jpf">${esc(w.cloze.read)}</span>) · từ gốc: ${full}` : full;
      area = `<div class="fb ${q.ok ? "ok" : "no"}">${q.ok ? `✅ Đúng${q.overridden ? " (tính là đúng)" : q.hint ? " (có dùng gợi ý)" : ""}!` : q.typed ? `❌ Bạn gõ: <b class="jpf">${esc(q.typed)}</b>` : "Không sao, ghi nhớ lại nhé:"}
          <div style="margin-top:4px">Đáp án: <b>${ans}</b></div>
          ${!q.ok && q.typed ? `<button class="link" id="ovr">Tôi chỉ gõ nhầm, tính là đúng</button>` : ""}</div>
        ${P.mode === "type" ? exHTML(w) : ""}${noteHTML(w)}${next}`;
    }
    body = `<div class="card ctr" style="padding:20px">${prompt}<div style="text-align:left;margin-top:14px">${area}</div></div>`;
  }
  v.innerHTML = seg + opts + head + body;
  bind();
  if (P.mode === "mc" || P.mode === "listen") {
    v.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (q.answered) return;
      // Điện thoại: chạm lần 1 chỉ để xem đáp án đang bị ẩn, lần 2 mới chọn
      if (b.classList.contains("veil") && !b.classList.contains("shown") && lastPtr !== "mouse") { b.classList.add("shown"); return; }
      pickOpt(+b.dataset.k);
    });
    const r = $("#replay"); if (r) r.onclick = () => speakWord(w);
    if (P.mode === "listen" && !q.played) { q.played = true; speakWord(w); }
  } else if (!q.answered) {
    const inp = $("#ans");
    inp.oninput = () => { q.input = inp.value; $("#pv").textContent = toHira(inp.value, false); };
    inp.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); submitTyped(false); } };
    $("#chk").onclick = () => submitTyped(false);
    $("#hintB").onclick = () => { q.hint++; viewPractice(); };
    $("#dunno").onclick = () => submitTyped(true);
    inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
  } else { const o = $("#ovr"); if (o) o.onclick = overrideCorrect; }
  const nx = $("#next"); if (nx) nx.onclick = nextQ;
}
function pickOpt(k) {
  const q = P.cur; if (!q || q.answered) return;
  q.answered = true; q.picked = q.opts[k]; q.ok = q.picked === q.w;
  if (q.ok) P.score++; else P.wrong.push(q.w);
  applyResult(q.w, q.ok ? "hard" : "fail"); // trắc nghiệm đúng chỉ giữ lịch, không lên hộp
  speakWord(q.w); viewPractice();
}
function submitTyped(giveUp) {
  const q = P.cur; if (!q || q.answered) return;
  const val = giveUp ? "" : q.input.trim();
  if (!giveUp && !val) { $("#ans").focus(); return; }
  q.answered = true; q.typed = val ? toHira(val, true) : "";
  q.ok = !!val && q.accept.has(canon(variants(q.typed)[0]));
  q.snap = JSON.stringify(S.cards[q.w.id] || null);
  if (q.ok) P.score++; else P.wrong.push(q.w);
  applyResult(q.w, q.ok ? (q.hint ? "hard" : "good") : "fail");
  if (P.mode === "cloze") say(q.w.ex.jp); else speakWord(q.w);
  viewPractice();
}
function overrideCorrect() { // hoàn tác kết quả "sai" rồi tính là đúng (khi chỉ gõ nhầm)
  const q = P.cur, prev = JSON.parse(q.snap);
  if (prev) S.cards[q.w.id] = prev; else delete S.cards[q.w.id];
  dayRec().a--;
  q.ok = true; q.overridden = true; P.score++; P.wrong = P.wrong.filter(x => x !== q.w);
  applyResult(q.w, "hard"); viewPractice();
}
function nextQ() { P.i++; P.cur = null; viewPractice(); }

/* =====================================================================
   DANH SÁCH
   ===================================================================== */
let hideVi = false, hideJp = false, query = "", leechList = false;
function viewList() {
  $("#view").innerHTML = `<div class="card row">
    <input type="search" id="q" placeholder="Tìm: kana, kanji, romaji, tiếng Việt…" value="${esc(query)}" style="flex:1;min-width:170px">
    <label class="mute"><input type="checkbox" id="hv" ${hideVi ? "checked" : ""}> Ẩn nghĩa</label>
    <label class="mute"><input type="checkbox" id="hj" ${hideJp ? "checked" : ""}> Ẩn tiếng Nhật</label>
    <label class="mute"><input type="checkbox" id="ll" ${leechList ? "checked" : ""}> Chỉ từ hay quên</label></div>
    <div class="mute" style="margin:-4px 0 8px">Chạm vào ô bị ẩn để xem. Chấm <span style="color:var(--ok)">●</span> đã thuộc · <span style="color:var(--warn)">●</span> đang học.</div>
    <div id="lst"></div>`;
  $("#q").oninput = e => { query = e.target.value; renderList(); };
  $("#hv").onchange = e => { hideVi = e.target.checked; renderList(); };
  $("#hj").onchange = e => { hideJp = e.target.checked; renderList(); };
  $("#ll").onchange = e => { leechList = e.target.checked; renderList(); };
  $("#lst").onclick = e => { const h = e.target.closest(".hide"); if (h) { h.classList.remove("hide"); e.stopPropagation(); } };
  renderList();
}
function renderList() {
  const q = fold(query.trim());
  const ws = (leechList ? WORDS.filter(isLeech) : WORDS.filter(w => S.sel.includes(w.lesson))).filter(w => !q || w.search.includes(q));
  let html = "", last = 0;
  for (const w of ws) {
    if (w.lesson !== last) { last = w.lesson; html += `<h3 style="margin:14px 0 4px">Bài ${last}</h3>`; }
    const c = card(w), col = !c ? "" : c.box >= MASTERED ? "var(--ok)" : "var(--warn)";
    html += `<div class="item"><span class="dot"${col ? ` style="background:${col}"` : ""}></span>
      <div class="jp${hideJp ? " hide" : ""}">${esc(mainJP(w))}${w.kanji ? `<small>${esc(w.kana)}</small>` : ""}</div>
      <div class="vi${hideVi ? " hide" : ""}">${esc(w.vi)}${isLeech(w) ? ` <span class="tag bad">hay quên</span>` : ""}
        ${w.ex ? `<div class="mute exl"><span class="jpf">${esc(w.ex.jp)}</span> <button class="spk sm" data-say="${w.id}" aria-label="Nghe câu">🔊</button><br>${esc(w.ex.vi)}</div>` : ""}${noteHTML(w)}</div>
      <button class="spk" data-speak="${w.id}" aria-label="Nghe">🔊</button></div>`;
  }
  $("#lst").innerHTML = html || `<div class="card ctr mute">Không có từ nào.</div>`;
}

/* =====================================================================
   FURIGANA (dữ liệu trong furigana.js: {漢字|かんじ})
   ===================================================================== */
const FU = typeof FURI !== "undefined" ? FURI : {};
const rubyOf = a => a.split(/(\{[^|}]+\|[^}]+\})/).map(x => {
  const m = x.match(/^\{([^|}]+)\|([^}]+)\}$/);
  return m ? `<ruby>${esc(m[1])}<rt>${esc(m[2])}</rt></ruby>` : esc(x);
}).join("");
const fu = t => FU[t] ? rubyOf(FU[t]) : esc(t);
const furiBox = () => `<label class="mute"><input type="checkbox" class="furi" ${S.furi ? "checked" : ""}> Hiện furigana (cách đọc trên chữ kanji)</label>`;
function bindFuri(v) {
  v.querySelectorAll(".furi").forEach(x => x.onchange = () => { S.furi = x.checked; save(); document.body.classList.toggle("nofuri", !S.furi); });
}
const G_ST = [["var(--line)", "Chưa luyện"], ["color-mix(in srgb,var(--ok) 45%,var(--line))", "Đang học"], ["var(--warn)", "Cần ôn"], ["var(--ok)", "Đã thuộc"]];
const legendHTML = () => `<div class="row legend">${G_ST.map(([c, n]) => `<span><i class="dot" style="display:inline-block;background:${c}"></i> ${n}</span>`).join("")}</div>`;
// trạng thái theo lịch ôn: chưa luyện / đang học / cần ôn / đã thuộc
function srsStat(store, id) { const c = store[id]; if (!c) return G_ST[0]; const due = c.due <= today(); return G_ST[c.box >= MASTERED && !due ? 3 : due ? 2 : 1]; }
// xếp hạng ưu tiên: đến hạn → chưa luyện → chưa đến hạn, rồi hộp thấp, hay sai
function rankSRS(list, store) {
  const t = today();
  const key = x => { const c = store[x.id]; return [!c ? 1 : c.due <= t ? 0 : 2, c ? c.box : 0, -(c?.bad || 0), Math.random()]; };
  return list.map(x => [key(x), x]).sort((a, b) => { for (let i = 0; i < 4; i++) if (a[0][i] !== b[0][i]) return a[0][i] - b[0][i]; return 0; }).map(x => x[1]);
}
const resultHead = (score, n) => `<div style="font-size:40px">${score >= n * .8 ? "🏆" : "💪"}</div><p>Kết quả: <b>${score}/${n}</b></p>`;
const progHead = (i, n, score) => `<div class="mute" style="margin-bottom:6px">Câu ${i + 1}/${n} · Đúng ${score}</div>
    <div class="bar" style="margin-bottom:12px"><i style="width:${i / n * 100}%"></i></div>`;
const nextBtn = id => `<button class="btn wide" id="${id}" style="margin-top:14px">Câu tiếp → <small>(Enter)</small></button>`;

/* =====================================================================
   NGỮ PHÁP
   ===================================================================== */
let GQ = null;
const gDue = g => { const c = S.gram[g.id]; return !!c && c.due <= today(); };
const hasLatin = s => /[A-Za-zÀ-ỹ]/.test(s);
// bỏ phần ghi cách đọc (く), ngoặc vuông, mũi tên… để giọng đọc không đọc nhầm
const ttsOf = s => s.replace(/[(（][ぁ-ゖ]+[)）]/g, "").replace(/[［］\[\]]/g, "").replace(/[→…]/g, "、");
const gStat = g => srsStat(S.gram, g.id);
function gpHTML(g) {
  const [col, lab] = gStat(g);
  return `<details class="gp"><summary><i class="dot" style="background:${col}" title="${lab}"></i><span class="gt"><span class="pt">${fu(g.p)}</span><span class="gm">${fu(g.m)}</span></span></summary>
    <div class="gbody"><div>${fu(g.e).replace(/\n/g, "<br>")}</div>
    ${g.ex.map(([j, v]) => `<div class="ex"><div class="j">${fu(j)} <button class="spk sm" data-tts="${esc(ttsOf(j))}" aria-label="Nghe câu">🔊</button></div><div class="v">${esc(v)}</div></div>`).join("")}</div></details>`;
}
const gSrc = {
  sel: () => GPOINTS.filter(g => S.sel.includes(g.lesson)),
  due: () => GPOINTS.filter(gDue)
};
// src: hàm trả về danh sách mẫu câu; mỗi lượt tối đa N_Q câu
function startGram(src, label) {
  const pts = rankSRS(src(), S.gram).slice(0, N_Q);
  if (!pts.length) { GQ = null; return; }
  // ít mẫu thì mỗi mẫu được hỏi thêm câu khác (vòng 2, 3…) cho đủ N_Q câu
  const sets = pts.map(g => shuffle(g.q)), qs = [];
  for (let r = 0; qs.length < N_Q; r++) {
    const round = shuffle(pts.map((g, k) => sets[k][r] && { g, q: sets[k][r] }).filter(Boolean));
    if (!round.length) break;
    qs.push(...round.slice(0, N_Q - qs.length));
  }
  GQ = { src, label, i: 0, score: 0, wrong: [], qs, cur: null };
}
function curGQ() {
  if (GQ.cur && GQ.cur.i === GQ.i) return GQ.cur;
  const it = GQ.qs[GQ.i];
  return (GQ.cur = { i: GQ.i, g: it.g, q: it.q, opts: shuffle([it.q[1], ...it.q[2]]), answered: false });
}
function viewGrammar() {
  const v = $("#view");
  if (S.gmode === "learn") {
    const ls = LESSONS.filter(l => S.sel.includes(l) && GRAMMAR[l]);
    v.innerHTML = `<div class="card mute">Bấm vào từng mẫu câu để xem giải thích và ví dụ (🔊 để nghe). Đọc xong thì sang <b>Luyện tập</b> làm bài điền vào chỗ trống; web sẽ nhắc ôn lại theo lịch giống như từ vựng.
        <div style="margin-top:6px">${furiBox()}</div>${legendHTML()}</div>`
      + (ls.length ? ls.map(l => `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:4px"><b>Bài ${l}</b><button class="btn ghost sm" data-gl="${l}">✍️ Luyện bài này</button></div>
          ${GPOINTS.filter(g => g.lesson === l).map(gpHTML).join("")}</div>`).join("")
        : `<div class="card ctr"><p>Hãy chọn ít nhất một bài ở trên để xem ngữ pháp.</p></div>`);
    bindFuri(v);
    v.querySelectorAll("[data-gl]").forEach(b => b.onclick = () => {
      const l = +b.dataset.gl; b.blur();
      startGram(() => GPOINTS.filter(g => g.lesson === l), "Bài " + l);
      S.gmode = "practice"; save(); show(); window.scrollTo(0, 0);
    });
    return;
  }

  // Luyện tập
  if (!GQ) startGram(gSrc.sel, "Các bài đã chọn");
  const dueN = GPOINTS.filter(gDue).length;
  const info = `<div class="card"><div class="mute">Chọn đáp án đúng điền vào chỗ trống. Đúng thì mẫu câu lên hộp và được nhắc ôn sau vài ngày, sai thì quay về học lại. Nghĩa của câu hiện sau khi trả lời; bấm 💡 để xem trước, nhưng khi đó câu đúng chỉ giữ lịch ôn.</div>
    <div style="margin-top:6px">${furiBox()}</div>
    <div class="row" style="margin-top:8px">${GQ ? `<span class="mute">Đang luyện: <b style="color:var(--ink)">${esc(GQ.label)}</b></span>` : ""}
      ${GQ && GQ.src !== gSrc.sel && gSrc.sel().length ? `<button class="link" id="gSel">Luyện các bài đã chọn</button>` : ""}
      ${dueN && !(GQ && GQ.src === gSrc.due) ? `<button class="btn sm" id="gDue">Ôn ${dueN} mẫu đến hạn</button>` : ""}</div></div>`;
  const bind = () => {
    bindFuri(v);
    const a = $("#gSel"); if (a) a.onclick = () => { startGram(gSrc.sel, "Các bài đã chọn"); viewGrammar(); };
    const d = $("#gDue"); if (d) d.onclick = () => { startGram(gSrc.due, "Mẫu đến hạn ôn"); viewGrammar(); };
  };
  if (!GQ) {
    v.innerHTML = info + `<div class="card ctr"><p>Hãy chọn ít nhất một bài ở trên để luyện ngữ pháp.</p></div>`;
    bind(); return;
  }

  // Kết quả
  if (GQ.i >= GQ.qs.length) {
    const wrong = [...new Set(GQ.wrong)];
    v.innerHTML = info + `<div class="card ctr">${resultHead(GQ.score, GQ.qs.length)}
      ${wrong.length ? `<p class="mute">Xem lại các mẫu câu làm sai (bấm để mở):</p><div style="text-align:left">${wrong.map(gpHTML).join("")}</div>` : `<p class="mute">Làm tốt lắm! 🎉</p>`}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="gAgain">Làm lượt mới</button></div></div>`;
    bind();
    $("#gAgain").onclick = () => { startGram(GQ.src, GQ.label); if (!GQ) startGram(gSrc.sel, "Các bài đã chọn"); viewGrammar(); };
    return;
  }

  const c = curGQ(), [sent, ans, , vi] = c.q;
  const [pre, post] = (FU[sent] || sent).split("＿＿"); // có thể chứa {漢字|かな}
  const pm = post.match(/^[。、？！?!]*/)[0]; // giữ dấu câu và chữ đứng ngay trước liền với chỗ trống
  const pl = (pre.match(/(\{[^|}]+\|[^}]+\}|[^。、…？！?!」\s])$/) || [""])[0];
  const opt = o => o === "∅" ? "∅ (không cần trợ từ)" : FU[sent + "\t" + o] ? rubyOf(FU[sent + "\t" + o]) : esc(o);
  const filled = sent.replace("＿＿", ans === "∅" ? "" : ans);
  v.innerHTML = info + progHead(GQ.i, GQ.qs.length, GQ.score) + `<div class="card ctr gq" style="padding:20px"><span class="tag">Bài ${c.g.lesson}</span>
    <div class="cloze">${rubyOf(pre.slice(0, pre.length - pl.length))}<span class="nw">${rubyOf(pl)}<span class="blank">${c.answered ? (ans === "∅" ? "∅" : opt(ans)) : "？"}</span>${esc(pm)}</span>${rubyOf(post.slice(pm.length))}${c.answered && !hasLatin(ans) ? ` <button class="spk sm" data-tts="${esc(ttsOf(filled))}" aria-label="Nghe câu">🔊</button>` : ""}</div>
    ${c.answered || c.peek || hasLatin(ans) // câu hỏi phân loại (đáp án tiếng Việt): bản dịch chính là đề bài
      ? `<div class="mute" style="margin-top:6px">${esc(vi)}</div>`
      : `<button class="link" id="gPeek" style="margin-top:6px">💡 Xem nghĩa câu (gợi ý)</button>`}
    <div class="opts">${c.opts.map((o, k) => {
      const cls = c.answered ? (o === ans ? " right" : o === c.picked ? " wrong" : "") : "";
      return `<button class="opt${cls}" data-k="${k}">${k + 1}. <span class="t">${opt(o)}</span></button>`;
    }).join("")}</div>
    ${c.answered ? `<div class="fb ${c.ok ? "ok" : "no"}" style="margin-top:12px">${c.ok ? `✅ Đúng!${c.peek ? " (có xem nghĩa)" : ""}` : `❌ Đáp án đúng: <b>${opt(ans)}</b>`}</div>
      <div class="gx"><div class="pt">${fu(c.g.p)}</div><div class="gm">${fu(c.g.m)}</div><div style="margin-top:4px">${fu(c.g.e).replace(/\n/g, "<br>")}</div></div>
      ${nextBtn("gNext")}` : ""}</div>`;
  bind();
  v.querySelectorAll(".opt").forEach(b => b.onclick = () => pickG(+b.dataset.k));
  const pk = $("#gPeek"); if (pk) pk.onclick = () => { c.peek = true; viewGrammar(); };
  const nx = $("#gNext"); if (nx) nx.onclick = nextG;
}
function pickG(k) {
  const c = GQ && GQ.cur; if (!c || c.answered) return;
  const ans = c.q[1];
  c.answered = true; c.picked = c.opts[k]; c.ok = c.picked === ans;
  if (c.ok) GQ.score++; else GQ.wrong.push(c.g);
  applyResult(c.g, c.ok ? (c.peek ? "hard" : "good") : "fail"); // có xem nghĩa: đúng chỉ giữ lịch, không lên hộp
  if (!hasLatin(ans)) say(ttsOf(c.q[0].replace("＿＿", ans === "∅" ? "" : ans)));
  viewGrammar();
}
function nextG() { GQ.i++; GQ.cur = null; viewGrammar(); }

/* =====================================================================
   KANJI
   ===================================================================== */
let KQ = null;
const kDue = k => { const c = S.kanji[k.id]; return !!c && c.due <= today(); };
const kStat = k => srsStat(S.kanji, k.id);
const kSrc = {
  sel: () => KANJI.filter(k => S.sel.includes(k.lesson)),
  due: () => KANJI.filter(kDue)
};
function kInfo(k, nWords) {
  const ws = k.words.slice(0, nWords);
  return `<div class="kd"><div class="kbig">${k.c}</div><div><div class="khv">${esc(k.hv)}</div><div>${esc(k.vi)}</div>
      <div class="kr"><span class="mute">Âm On:</span> <span class="jpf">${esc(k.on)}</span></div>
      <div class="kr"><span class="mute">Âm Kun:</span> <span class="jpf">${esc(k.kun)}</span></div></div></div>
    ${ws.length ? `<div class="kw">${ws.map(w => `<div class="item"><div class="jp">${esc(w.w)}<small>${esc(w.r)}</small></div><div class="vi">${esc(w.m)}</div><button class="spk" data-tts="${esc(w.r)}" aria-label="Nghe">🔊</button></div>`).join("")}</div>` : ""}`;
}
// Cửa sổ chi tiết một chữ; ‹ › (hoặc phím mũi tên) để xem chữ trước / sau trong các bài đã chọn
function openKanji(id) {
  const list = kSrc.sel().length ? kSrc.sel() : KANJI;
  let i = Math.max(0, list.findIndex(k => k.id === id));
  closeModal();
  const m = document.createElement("div"); m.className = "modal"; m.id = "kmodal";
  const draw = () => {
    const k = list[i];
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Kanji ${k.c}">
      <div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="tag" style="margin:0">Bài ${k.lesson} · ${kStat(k)[1]}</span><button class="x" aria-label="Đóng">✕</button></div>
      ${kInfo(k, 8)}
      <div class="row fill" style="margin-top:12px"><button class="btn ghost sm" data-kn="-1">‹ Chữ trước</button><button class="btn ghost sm" data-kn="1">Chữ sau ›</button></div></div>`;
  };
  m.step = d => { i = (i + d + list.length) % list.length; draw(); };
  m.onclick = e => {
    if (e.target === m || e.target.closest(".x")) closeModal();
    else { const b = e.target.closest("[data-kn]"); if (b) m.step(+b.dataset.kn); }
  };
  draw(); document.body.appendChild(m);
}
function closeModal() { const m = $("#kmodal"); if (m) m.remove(); }

// Câu hỏi: m = nhìn chữ chọn âm Hán Việt + nghĩa · k = nhìn âm Hán Việt + nghĩa chọn chữ · r = đọc từ có chữ đó
function kQuestion(k) {
  const rw = k.words.filter(w => w.quiz);
  const types = rw.length ? ["m", "k", "r", "r"] : ["m", "k"];
  const t = types[Math.random() * types.length | 0];
  const near = shuffle(KANJI.filter(x => x !== k)).sort((a, b) => Math.abs(a.lesson - k.lesson) - Math.abs(b.lesson - k.lesson)).slice(0, 8);
  const ds = shuffle(near).slice(0, 3);
  if (t === "m") return { t, k, ans: k.id, opts: shuffle([k, ...ds]).map(x => ({ v: x.id, html: `<b>${esc(x.hv)}</b> – ${esc(x.vi)}` })) };
  if (t === "k") return { t, k, ans: k.id, opts: shuffle([k, ...ds]).map(x => ({ v: x.id, html: `<span class="kopt">${x.c}</span>` })) };
  const w = rw[Math.random() * rw.length | 0];
  // đáp án nhiễu: cách đọc của từ có chung chữ kanji trước, sau đó từ dài tương tự
  const all = shuffle(KQUIZ.filter(x => x.r !== w.r && x.w !== w.w));
  const share = all.filter(x => [...x.w].some(ch => KBYC[ch] && w.w.includes(ch)));
  const similar = all.filter(x => Math.abs(x.r.length - w.r.length) <= 1);
  const picks = [];
  for (const x of [...share, ...similar, ...all]) { if (picks.length === 3) break; if (!picks.includes(x.r) && x.r !== w.r) picks.push(x.r); }
  return { t, k, w, ans: w.r, opts: shuffle([w.r, ...picks]).map(r => ({ v: r, html: `<span class="jpf">${esc(r)}</span>` })) };
}
function startKanji(src, label) {
  const pts = rankSRS(src(), S.kanji).slice(0, N_Q);
  if (!pts.length) { KQ = null; return; }
  const qs = [];
  for (let r = 0; r < 3 && qs.length < N_Q; r++) qs.push(...shuffle(pts).slice(0, N_Q - qs.length));
  KQ = { src, label, i: 0, score: 0, wrong: [], qs, cur: null };
}
function curKQ() {
  if (KQ.cur && KQ.cur.i === KQ.i) return KQ.cur;
  return (KQ.cur = { i: KQ.i, ...kQuestion(KQ.qs[KQ.i]), answered: false });
}
function viewKanji() {
  const v = $("#view");
  const withK = [...new Set(KANJI.map(k => k.lesson))];
  if (S.kmode === "board") {
    const ls = LESSONS.filter(l => S.sel.includes(l) && withK.includes(l));
    v.innerHTML = `<div class="card mute">${KANJI.length} chữ kanji N5, xếp theo bài xuất hiện trong từ vựng Minna. Bấm vào chữ để xem âm Hán Việt, nghĩa, cách đọc và từ ví dụ.
        <div style="margin-top:4px"><b>Âm On</b>: cách đọc gốc Hán (viết katakana), thường dùng trong từ ghép · <b>Âm Kun</b>: cách đọc thuần Nhật (viết hiragana), thường dùng khi chữ đứng một mình.</div>${legendHTML()}</div>`
      + (ls.length ? ls.map(l => {
        const ks = KANJI.filter(k => k.lesson === l);
        return `<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Bài ${l} <span class="mute" style="font-weight:400">· ${ks.length} chữ</span></b><button class="btn ghost sm" data-kl="${l}">✍️ Luyện bài này</button></div>
          <div class="kgrid">${ks.map(k => { const [col, lab] = kStat(k); return `<button class="kt" data-k="${k.id}" title="${lab}" style="--st:${col}"><span class="kc">${k.c}</span><span class="kh">${esc(k.hv)}</span></button>`; }).join("")}</div></div>`;
      }).join("")
        : `<div class="card ctr"><p>${S.sel.length ? `Các bài đã chọn không có kanji mới. Kanji có ở các bài: ${withK.join(", ")}.` : "Hãy chọn ít nhất một bài ở trên."}</p></div>`);
    v.querySelectorAll("[data-k]").forEach(b => b.onclick = () => openKanji(b.dataset.k));
    v.querySelectorAll("[data-kl]").forEach(b => b.onclick = () => {
      const l = +b.dataset.kl; b.blur();
      startKanji(() => KANJI.filter(k => k.lesson === l), "Bài " + l);
      S.kmode = "practice"; save(); show(); window.scrollTo(0, 0);
    });
    return;
  }

  // Luyện tập
  if (!KQ) startKanji(kSrc.sel, "Các bài đã chọn");
  const dueN = KANJI.filter(kDue).length;
  const info = `<div class="card"><div class="mute">Ba dạng câu hỏi: nhìn chữ chọn âm Hán Việt và nghĩa · nhìn âm Hán Việt chọn chữ · đọc từ có chữ đó. Đúng thì chữ lên hộp và được nhắc ôn sau vài ngày, sai thì quay về học lại.</div>
    <div class="row" style="margin-top:8px">${KQ ? `<span class="mute">Đang luyện: <b style="color:var(--ink)">${esc(KQ.label)}</b></span>` : ""}
      ${KQ && KQ.src !== kSrc.sel && kSrc.sel().length ? `<button class="link" id="kSel">Luyện các bài đã chọn</button>` : ""}
      ${dueN && !(KQ && KQ.src === kSrc.due) ? `<button class="btn sm" id="kDueB">Ôn ${dueN} chữ đến hạn</button>` : ""}</div></div>`;
  const bind = () => {
    const a = $("#kSel"); if (a) a.onclick = () => { startKanji(kSrc.sel, "Các bài đã chọn"); viewKanji(); };
    const d = $("#kDueB"); if (d) d.onclick = () => { startKanji(kSrc.due, "Chữ đến hạn ôn"); viewKanji(); };
  };
  if (!KQ) {
    v.innerHTML = info + `<div class="card ctr"><p>${S.sel.length ? `Các bài đã chọn không có kanji. Kanji có ở các bài: ${withK.join(", ")}.` : "Hãy chọn ít nhất một bài ở trên."}</p></div>`;
    bind(); return;
  }
  if (KQ.i >= KQ.qs.length) {
    const wrong = [...new Set(KQ.wrong)];
    v.innerHTML = info + `<div class="card ctr">${resultHead(KQ.score, KQ.qs.length)}
      ${wrong.length ? `<p class="mute">Các chữ làm sai (bấm để xem lại):</p><div class="kgrid" style="justify-content:center">${wrong.map(k => `<button class="kt" data-k="${k.id}" style="--st:var(--bad)"><span class="kc">${k.c}</span><span class="kh">${esc(k.hv)}</span></button>`).join("")}</div>` : `<p class="mute">Làm tốt lắm! 🎉</p>`}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="kAgain">Làm lượt mới</button></div></div>`;
    bind();
    v.querySelectorAll("[data-k]").forEach(b => b.onclick = () => openKanji(b.dataset.k));
    $("#kAgain").onclick = () => { startKanji(KQ.src, KQ.label); if (!KQ) startKanji(kSrc.sel, "Các bài đã chọn"); viewKanji(); };
    return;
  }
  const c = curKQ(), k = c.k;
  const prompt = c.t === "m" ? `<div class="kbig" style="margin:0 auto">${k.c}</div><div class="hint">Chữ này có âm Hán Việt và nghĩa là gì?</div>`
    : c.t === "k" ? `<div class="khv" style="font-size:30px">${esc(k.hv)}</div><div>${esc(k.vi)}</div><div class="hint">Chọn chữ kanji đúng</div>`
    : `<div class="big">${esc(c.w.w)}</div>${c.answered ? `<div class="sub">${esc(c.w.r)}</div><div style="margin-top:6px">${esc(c.w.m)}</div>` : `<div class="hint">Từ này đọc là gì?</div>`}`;
  v.innerHTML = info + progHead(KQ.i, KQ.qs.length, KQ.score) + `<div class="card ctr" style="padding:20px"><span class="tag">Bài ${k.lesson}</span>${prompt}
    <div class="opts${c.t === "k" ? " kopts" : ""}">${c.opts.map((o, j) => {
      const cls = c.answered ? (o.v === c.ans ? " right" : o.v === c.picked ? " wrong" : "") : "";
      return `<button class="opt${cls}" data-o="${j}">${j + 1}. <span class="t">${o.html}</span></button>`;
    }).join("")}</div>
    ${c.answered ? `<div class="fb ${c.ok ? "ok" : "no"}" style="margin-top:12px">${c.ok ? "✅ Đúng!" : "❌ Chưa đúng, xem lại nhé:"}</div>
      <div class="gx">${kInfo(k, 3)}</div>${nextBtn("kNext")}` : ""}</div>`;
  bind();
  v.querySelectorAll("[data-o]").forEach(b => b.onclick = () => pickK(+b.dataset.o));
  const nx = $("#kNext"); if (nx) nx.onclick = nextK;
}
function pickK(j) {
  const c = KQ && KQ.cur; if (!c || c.answered) return;
  c.answered = true; c.picked = c.opts[j].v; c.ok = c.picked === c.ans;
  if (c.ok) KQ.score++; else KQ.wrong.push(c.k);
  applyResult(c.k, c.ok ? "good" : "fail");
  if (c.t === "r") say(c.w.r);
  viewKanji();
}
function nextK() { KQ.i++; KQ.cur = null; viewKanji(); }

/* =====================================================================
   TIẾN ĐỘ
   ===================================================================== */
function viewStats() {
  const t = today(), r = dayRec();
  const learnedN = WORDS.filter(learned).length, mastered = WORDS.filter(w => card(w)?.box >= MASTERED).length;
  const leeches = WORDS.filter(isLeech).sort((a, b) => card(b).bad - card(a).bad);
  const gSeen = GPOINTS.filter(g => S.gram[g.id]).length, gMast = GPOINTS.filter(g => S.gram[g.id]?.box >= MASTERED).length, gDueN = GPOINTS.filter(gDue).length;
  const kSeen = KANJI.filter(k => S.kanji[k.id]).length, kMast = KANJI.filter(k => S.kanji[k.id]?.box >= MASTERED).length, kDueN = KANJI.filter(kDue).length;
  let cells = "";
  for (let d = t - 13; d <= t; d++) { const a = S.days[d]?.a || 0; cells += `<i class="${a >= S.goal ? "full" : a ? "part" : ""}" title="${dlabel(d)}: ${a} lượt"></i>`; }
  const rows = LESSONS.map(l => {
    const ws = WORDS.filter(w => w.lesson === l), m = ws.filter(w => card(w)?.box >= MASTERED).length, s = ws.filter(learned).length;
    return `<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span>Bài ${l}</span>
      <span class="mute">${m} thuộc · ${s}/${ws.length} đã học</span></div><div class="bar"><i style="width:${m / ws.length * 100}%"></i></div></div>`;
  }).join("");
  const wordRow = w => `<div class="item"><div class="jp">${esc(mainJP(w))}${w.kanji ? `<small>${esc(w.kana)}</small>` : ""}</div>
    <div class="vi">${esc(w.vi)} <span class="mute">· quên ${card(w).bad} lần</span>${noteHTML(w)}</div><button class="spk" data-speak="${w.id}" aria-label="Nghe">🔊</button></div>`;
  $("#view").innerHTML = `
    <div class="card stat">
      <div><b>🔥 ${streak()}</b><span class="mute">ngày liên tiếp</span></div>
      <div><b>${bestStreak()}</b><span class="mute">kỷ lục</span></div>
      <div><b>${r.a}/${S.goal}</b><span class="mute">lượt hôm nay</span></div></div>
    <div class="card">
      <div class="row" style="justify-content:space-between"><b>14 ngày gần đây</b>
        <label class="mute">Mục tiêu mỗi ngày: <input id="goal" type="number" min="5" max="300" value="${S.goal}" style="width:70px"> lượt</label></div>
      <div class="days">${cells}</div>
      <div class="mute" style="margin-top:6px">Xanh đậm: đạt mục tiêu · xanh nhạt: có học · xám: chưa học. Mỗi câu trả lời (lật thẻ, trắc nghiệm, gõ từ…) là 1 lượt. Chuỗi ngày chỉ tính những ngày đạt mục tiêu. Hôm nay bạn đã học ${r.n} từ mới.</div></div>
    <div class="card stat">
      <div><b>${learnedN}/${WORDS.length}</b><span class="mute">đã học</span></div>
      <div><b style="color:var(--ok)">${mastered}</b><span class="mute">đã thuộc</span></div>
      <div><b style="color:var(--warn)">${WORDS.filter(isDue).length}</b><span class="mute">cần ôn hôm nay</span></div></div>
    <div class="card"><b>Ngữ pháp</b><div class="stat" style="margin-top:8px">
      <div><b>${gSeen}/${GPOINTS.length}</b><span class="mute">mẫu đã luyện</span></div>
      <div><b style="color:var(--ok)">${gMast}</b><span class="mute">đã thuộc</span></div>
      <div><b style="color:var(--warn)">${gDueN}</b><span class="mute">cần ôn hôm nay</span></div></div>
      ${gDueN ? `<div class="ctr" style="margin-top:8px"><button class="btn sm" id="gToDue">Ôn ngữ pháp đến hạn</button></div>` : ""}</div>
    <div class="card"><b>Kanji</b><div class="stat" style="margin-top:8px">
      <div><b>${kSeen}/${KANJI.length}</b><span class="mute">chữ đã luyện</span></div>
      <div><b style="color:var(--ok)">${kMast}</b><span class="mute">đã thuộc</span></div>
      <div><b style="color:var(--warn)">${kDueN}</b><span class="mute">cần ôn hôm nay</span></div></div>
      ${kDueN ? `<div class="ctr" style="margin-top:8px"><button class="btn sm" id="kToDue">Ôn kanji đến hạn</button></div>` : ""}</div>
    <div class="card"><b>⚠ Từ hay quên (${leeches.length})</b>
      <div class="mute">Những từ bạn đã quên từ ${LEECH} lần trở lên. Thêm mẹo nhớ riêng sẽ giúp nhớ chúng dễ hơn.</div>
      ${leeches.length ? `<div style="margin-top:6px">${leeches.slice(0, 30).map(wordRow).join("")}</div>
        <div class="row" style="margin-top:8px"><button class="btn sm" id="lgS">Ôn các từ này bằng thẻ</button><button class="btn ghost sm" id="lgP">Luyện tập các từ này</button></div>`
        : `<p class="mute">Chưa có từ nào. Tốt lắm!</p>`}</div>
    <div class="card"><b>Tiến độ theo bài</b>${rows}</div>
    <div class="card"><b>Cách web sắp lịch ôn</b><ul class="mute" style="padding-left:18px;margin:6px 0 0">
      <li>Từ mới: xem thẻ giới thiệu trước, sau đó phải bấm <b>Nhớ rồi</b> ${HITS_NEEDED} lần thì mới tính là đã học.</li>
      <li>Mỗi lần <b>Nhớ rồi</b>, từ lên một "hộp" và lần ôn sau xa hơn: ${INTERVALS.slice(1).join(", ")} ngày. <b>Khó nhớ</b> thì giữ nguyên hộp.</li>
      <li>Trắc nghiệm và Nghe trả lời đúng chỉ giữ lịch ôn. Gõ từ và Điền câu đúng (không dùng gợi ý) thì từ lên hộp.</li>
      <li>Sai ở bất kỳ chế độ nào: từ quay về học lại. Ôn trước hạn và trả lời đúng thì lịch không đổi.</li>
      <li>Từ ở hộp ${MASTERED} trở lên (ôn lại sau ≥ ${INTERVALS[MASTERED]} ngày) được tính là đã thuộc.</li>
      <li>Ngữ pháp và kanji dùng cùng lịch: mỗi mẫu câu hoặc chữ cần làm đúng ${HITS_NEEDED} lần (không xem nghĩa câu) mới lên hộp 1, sau đó mỗi lần đúng lại lên một hộp; sai thì về học lại.</li></ul></div>
    <div class="card"><b>Sao lưu / chuyển sang máy khác</b>
      <div class="mute">Tiến độ chỉ lưu trong trình duyệt này. Xuất ra rồi nhập vào máy khác để học tiếp. Khi nhập, với mỗi từ web giữ bản được ôn gần đây hơn, nên có thể nhập qua lại giữa hai máy.</div>
      <div class="row" style="margin-top:8px">
        <button class="btn sm" id="exF">⬇ Tải file</button><button class="btn ghost sm" id="exC">📋 Sao chép mã</button>
        <label class="btn ghost sm">⬆ Nhập từ file<input type="file" id="imF" accept=".json,application/json" hidden></label>
        <button class="btn ghost sm" id="imC">Dán mã</button></div>
      <div id="bk"></div></div>
    <div class="ctr"><button class="btn ghost" id="rs">Xóa tiến độ (giữ mẹo nhớ)</button></div>`;
  $("#goal").onchange = e => { S.goal = Math.min(300, Math.max(5, +e.target.value || 20)); save(); renderTop(); viewStats(); };
  const lgS = $("#lgS"); if (lgS) lgS.onclick = () => { S.tab = "study"; save(); buildQueue(leeches); show(); window.scrollTo(0, 0); };
  const gt = $("#gToDue"); if (gt) gt.onclick = () => { startGram(gSrc.due, "Mẫu đến hạn ôn"); S.tab = "grammar"; S.gmode = "practice"; save(); show(); window.scrollTo(0, 0); };
  const kt = $("#kToDue"); if (kt) kt.onclick = () => { startKanji(kSrc.due, "Chữ đến hạn ôn"); S.tab = "kanji"; S.kmode = "practice"; save(); show(); window.scrollTo(0, 0); };
  const lgP = $("#lgP"); if (lgP) lgP.onclick = () => { S.leechOnly = true; S.tab = "practice"; P = null; save(); show(); window.scrollTo(0, 0); };
  $("#exF").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([exportData()], { type: "application/json" }));
    a.download = `tien-do-n5-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  $("#exC").onclick = async () => {
    try { await navigator.clipboard.writeText(exportData()); toast("Đã sao chép mã tiến độ. Dán vào máy kia bằng nút “Dán mã”."); }
    catch (e) { $("#bk").innerHTML = `<div class="mute" style="margin-top:8px">Không sao chép tự động được, hãy chọn và sao chép đoạn mã dưới đây:</div><textarea class="code" rows="4" readonly>${esc(exportData())}</textarea>`; $("#bk textarea").select(); }
  };
  $("#imF").onchange = e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => importData(String(rd.result)); rd.readAsText(f); };
  $("#imC").onclick = () => {
    $("#bk").innerHTML = `<textarea class="code" rows="4" placeholder="Dán mã tiến độ vào đây"></textarea><button class="btn sm" id="imGo" style="margin-top:6px">Nhập</button>`;
    $("#bk textarea").focus(); $("#imGo").onclick = () => importData($("#bk textarea").value);
  };
  $("#rs").onclick = () => { if (confirm("Xóa toàn bộ tiến độ học (từ vựng, ngữ pháp, kanji) và chuỗi ngày? Mẹo nhớ sẽ được giữ lại.")) { S.cards = {}; S.gram = {}; S.kanji = {}; S.days = {}; save(); reset(); show(); } };
}
function exportData() { return JSON.stringify({ app: "n5mnn", v: 1, at: new Date().toISOString(), cards: S.cards, gram: S.gram, kanji: S.kanji, notes: S.notes, days: S.days, goal: S.goal }); }
function importData(text) {
  let d; try { d = JSON.parse(text); } catch (e) { toast("Mã không hợp lệ."); return; }
  if (!d || d.app !== "n5mnn" || typeof d.cards !== "object" || !d.cards) { toast("Đây không phải dữ liệu của web này."); return; }
  const merge = (dst, src, ok) => {
    let n = 0;
    for (const id in src || {}) {
      const a = dst[id], b = src[id];
      if (!ok[id] || !b || typeof b.box !== "number" || typeof b.due !== "number") continue;
      if (!a || (b.last || 0) > (a.last || 0) || ((b.last || 0) === (a.last || 0) && (b.n || 0) > (a.n || 0))) { dst[id] = b; n++; }
    }
    return n;
  };
  const n = merge(S.cards, d.cards, BYID), ng = d.gram && typeof d.gram === "object" ? merge(S.gram, d.gram, GBYID) : 0,
    nk = d.kanji && typeof d.kanji === "object" ? merge(S.kanji, d.kanji, KBYID) : 0;
  for (const id in d.notes || {}) if (BYID[id] && !S.notes[id] && typeof d.notes[id] === "string") S.notes[id] = d.notes[id];
  for (const day in d.days || {}) {
    const a = S.days[day] || {}, b = d.days[day] || {};
    S.days[day] = { a: Math.max(+a.a || 0, +b.a || 0), n: Math.max(+a.n || 0, +b.n || 0) };
  }
  save(); reset(); show(); toast(`Đã nhập xong: cập nhật ${n} từ${ng ? `, ${ng} mẫu ngữ pháp` : ""}${nk ? `, ${nk} kanji` : ""}.`);
}

/* ---------- Phím tắt ---------- */
document.addEventListener("keydown", e => {
  const km = $("#kmodal");
  if (km) { // đang mở chi tiết kanji
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") km.step(e.key === "ArrowLeft" ? -1 : 1);
    return;
  }
  if (/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (S.tab === "study" && Q.length) {
    const intro = !card(Q[0]);
    if (e.code === "Space" || (intro && e.key === "Enter")) { e.preventDefault(); intro ? cont() : flip(); }
    else if (!intro && flipped && "123".includes(e.key)) answer(+e.key);
  } else if (S.tab === "practice" && P && P.cur) {
    const q = P.cur;
    if (!q.answered && q.opts && /^[1-4]$/.test(e.key)) pickOpt(+e.key - 1);
    else if (q.answered && e.key === "Enter") { e.preventDefault(); nextQ(); }
  } else if (S.tab === "grammar" && S.gmode === "practice" && GQ && GQ.cur) {
    if (!GQ.cur.answered && /^[1-4]$/.test(e.key)) pickG(+e.key - 1);
    else if (GQ.cur.answered && e.key === "Enter") { e.preventDefault(); nextG(); }
  } else if (S.tab === "kanji" && S.kmode === "practice" && KQ && KQ.cur) {
    if (!KQ.cur.answered && /^[1-4]$/.test(e.key)) pickK(+e.key - 1);
    else if (KQ.cur.answered && e.key === "Enter") { e.preventDefault(); nextK(); }
  }
});

/* ---------- Khởi động ---------- */
WORDS.forEach(w => {
  w.cloze = clozeFor(w);
  w.search = fold(`${w.kana} ${w.kanji} ${w.vi}`) + " " + canon(variants(w.kana)[0]);
});
renderChips(); show();
