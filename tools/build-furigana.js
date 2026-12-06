/* Sinh furigana.js cho câu tiếng Nhật trong grammar.js.
   Cách chạy (cần Node.js):  npm install kuromoji && node tools/build-furigana.js
   Kết quả: furigana.js = { "câu gốc": "câu có {漢字|かんじ}" }.
   Cách đọc sai của từ điển được sửa bằng bảng FIX bên dưới. */
const fs = require("fs"), path = require("path");
const kuromoji = require("kuromoji");
const ROOT = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(ROOT, "grammar.js"), "utf8");
const GRAMMAR = new Function(src + "; return GRAMMAR;")();

// Từ đọc đặc biệt hoặc từ điển hay đọc sai: ghi cả từ
const FIX = {
  "一人": "ひとり", "二人": "ふたり", "日本": "にほん", "今日": "きょう", "明日": "あした", "昨日": "きのう",
  "今朝": "けさ", "今年": "ことし", "去年": "きょねん", "一緒": "いっしょ", "一度": "いちど", "大人": "おとな",
  "何人": "なんにん", "何時": "なんじ", "何曜日": "なんようび", "何枚": "なんまい", "何台": "なんだい", "何回": "なんかい",
  "一つ": "ひとつ", "二つ": "ふたつ", "三つ": "みっつ", "四つ": "よっつ", "五つ": "いつつ", "六つ": "むっつ",
  "七つ": "ななつ", "八つ": "やっつ", "九つ": "ここのつ", "上手": "じょうず", "下手": "へた", "眼鏡": "めがね",
  "お土産": "おみやげ", "果物": "くだもの", "時計": "とけい", "部屋": "へや", "お手洗い": "おてあらい",
  "一日": "いちにち", "1日": "いちにち", "二十歳": "はたち", "お母さん": "おかあさん", "お父さん": "おとうさん",
  "兄弟": "きょうだい", "家族": "かぞく", "自分": "じぶん", "大丈夫": "だいじょうぶ", "生け花": "いけばな",
  "お花見": "おはなみ", "1億円": "いちおくえん", "1か月": "いっかげつ", "2か月": "にかげつ", "1週間": "いっしゅうかん",
  "1回": "いっかい", "2回": "にかい", "3回": "さんかい", "1年": "いちねん", "3年": "さんねん", "25歳": "にじゅうごさい",
  "9歳": "きゅうさい", "8時": "はちじ", "7時": "しちじ", "4時": "よじ", "9時": "くじ", "10時": "じゅうじ",
  "5時": "ごじ", "6時": "ろくじ", "11時": "じゅういちじ", "12時": "じゅうにじ", "2時間半": "にじかんはん",
  "10分": "じっぷん", "15分": "じゅうごふん", "20人": "にじゅうにん", "30人": "さんじゅうにん", "3人": "さんにん",
  "16番": "じゅうろくばん", "3月": "さんがつ", "2月": "にがつ", "2階": "にかい", "5枚": "ごまい", "3台": "さんだい",
  "4つ": "よっつ", "8つ": "やっつ", "2つ": "ふたつ", "1人": "ひとり", "2人": "ふたり", "3,000円": "さんぜんえん",
  // giá trị có dấu { } là đã ghi sẵn furigana
  "来る": "{来|く}る", "日本語": "{日本|にほん}{語|ご}", "読み方": "{読|よ}み{方|かた}", "あの方": "あの{方|かた}",
  "今本": "{今|いま}{本|ほん}", "描いた": "{描|か}いた", "空きました": "{空|す}きました"
};
// Đáp án nhiễu cố tình chia sai (書った, 飲いて…): đọc chữ đầu theo gốc động từ
const STEM = { 待: "ま", 持: "も", 書: "か", 行: "い", 読: "よ", 遊: "あそ", 買: "か", 飲: "の", 話: "はな", 着: "つ", 来: "き" };
// Sửa sau cùng những chỗ từ điển đọc sai theo ngữ cảnh
const POST = [
  [/\[の\{中\|ちゅう\}\]/g, "[の{中|なか}]"], [/\{今\|こん\}/g, "{今|いま}"], [/\{台\|たい\}/g, "{台|だい}"],
  [/\{形\|(かたち|がた)\}/g, "{形|けい}"], [/\{紙\|し\}/g, "{紙|かみ}"], [/\{薬\|やく\}/g, "{薬|くすり}"],
  [/\{行\|おこな\}っ/g, "{行|い}っ"], [/\{高\|こう\}＿＿/g, "{高|たか}＿＿"], [/\{辛\|つら\}い/g, "{辛|から}い"],
  [/\{間\|ま\}/g, "{間|あいだ}"], [/\{分\|ぶん\}/g, "{分|ふん}"], [/(\d)\{月\|つき\}/g, "$1{月|がつ}"],
  [/〜\{年\|とし\}/g, "〜{年|ねん}"], [/\{時\|とき\}/g, "{時|じ}"], [/\{国\|こく\}へ/g, "{国|くに}へ"],
  [/\{何\|なに\}です/g, "{何|なん}です"], [/\{何\|なに\}([での]),/g, "{何|なん}$1,"], [/\{何\|なに\}の\)/g, "{何|なん}の)"],
  [/\{何\|なに\} \+ đơn vị/g, "{何|なん} + đơn vị"], [/〜\{人\|ひと\}/g, "〜{人|にん}"], [/\{人\|ひと\}: người \(/g, "{人|にん}: người ("]
];
// Lấy phần furigana của đoạn [start, end) (tính theo câu gốc) trong câu đã gắn furigana; null nếu cắt ngang một từ
function extract(annot, start, end) {
  let out = "", i = 0;
  for (const t of annot.match(/\{[^|}]+\|[^}]+\}|[\s\S]/g)) {
    const m = t.match(/^\{([^|]+)\|[^}]+\}$/), b = i + (m ? m[1].length : t.length);
    if (b > start && i < end) { if (i < start || b > end) return null; out += t; }
    i = b;
  }
  return out;
}
const KANJI = /[一-鿿々〆ヶ]/;
const kata2hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

// Ghép cách đọc của một từ vào từng cụm kanji (bỏ phần okurigana)
function align(surface, reading) {
  if (!KANJI.test(surface)) return surface;
  const parts = surface.match(/[一-鿿々〆ヶ]+|[^一-鿿々〆ヶ]+/g);
  const re = new RegExp("^" + parts.map(p => KANJI.test(p) ? "(.+?)" : kata2hira(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("") + "$");
  const m = kata2hira(reading).match(re);
  if (!m) return `{${surface}|${kata2hira(reading)}}`;
  let k = 1;
  return parts.map(p => KANJI.test(p) ? `{${p}|${m[k++]}}` : p).join("");
}

kuromoji.builder({ dicPath: path.join(ROOT, "node_modules/kuromoji/dict") }).build((err, tk) => {
  if (err) throw err;
  const fixKeys = Object.keys(FIX).sort((a, b) => b.length - a.length);
  const fixRe = new RegExp("(" + fixKeys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")");
  const pairs = {};
  function plain(seg) { // seg không có từ trong FIX
    return tk.tokenize(seg).map(t => {
      if (!KANJI.test(t.surface_form)) return t.surface_form;
      const r = t.reading && t.reading !== "*" ? t.reading : null;
      const a = r ? align(t.surface_form, r) : t.surface_form;
      (pairs[t.surface_form + " → " + (r ? kata2hira(r) : "?")] ||= 0); pairs[t.surface_form + " → " + (r ? kata2hira(r) : "?")]++;
      return a;
    }).join("");
  }
  function annotate(text) {
    // giữ nguyên phần trong 「」 của câu hỏi cách đọc (không được lộ đáp án)
    if (/の読み方は/.test(text)) return text.replace(/(「[^」]*」)|([^「]+)/g, (m, q, rest) => q ? q : core(rest));
    return core(text);
  }
  function core(text) {
    // cách ghi tay 来(く)る → {来|く}る
    return text.split(/([一-鿿々]+[(（][ぁ-ゖ]+[)）])/).map(seg => {
      const m = seg.match(/^([一-鿿々]+)[(（]([ぁ-ゖ]+)[)）]$/);
      if (m) return `{${m[1]}|${m[2]}}`;
      return seg.split(fixRe).map(s => FIX[s] ? (FIX[s].includes("{") ? FIX[s] : `{${s}|${FIX[s]}}`) : (s ? plain(s) : "")).join("");
    }).join("");
  }
  const out = {};
  const full = t => { let a = annotate(t); for (const [re, to] of POST) a = a.replace(re, to); return a; };
  const stem = t => /^[\u4e00-\u9fff][ぁ-ゖ]+$/.test(t) && STEM[t[0]] && !FIX[t] ? `{${t[0]}|${STEM[t[0]]}}${t.slice(1)}` : null;
  const add = (t, opt) => {
    if (typeof t !== "string" || !KANJI.test(t) || t in out) return;
    const a = (opt && stem(t)) || full(t);
    if (a !== t) out[t] = a;
  };
  // Đáp án: đọc theo câu mà nó được điền vào (vd. 何 trong 「日本語で何ですか」 là なん). Khóa: "câu\tđáp án"
  const addOpt = (sent, o) => {
    if (!KANJI.test(o)) return;
    const [pre, post] = sent.split("＿＿");
    const a = (o === "人" && /\d$/.test(pre) && "{人|にん}") || stem(o) || extract(full(pre + o + post), pre.length, pre.length + o.length) || full(o);
    if (a !== o) out[sent + "\t" + o] = a;
  };
  for (const l in GRAMMAR) for (const g of GRAMMAR[l]) {
    add(g.p); add(g.m); add(g.e);
    g.ex.forEach(x => add(x[0]));
    g.q.forEach(q => { add(q[0]); [q[1], ...q[2]].forEach(o => addOpt(q[0], o)); });
  }
  fs.writeFileSync(path.join(ROOT, "furigana.js"),
    "/* Tự sinh bởi tools/build-furigana.js — không sửa tay. {漢字|かんじ} = chữ kèm cách đọc */\nconst FURI = " +
    JSON.stringify(out, null, 0).replace(/","/g, '",\n"') + ";\n");
  if (process.argv.includes("--pairs")) for (const k of Object.keys(pairs).sort()) console.log(k, pairs[k]);
  console.log("furigana.js:", Object.keys(out).length, "câu");
});
