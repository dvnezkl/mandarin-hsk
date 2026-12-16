/* =========================================================
   Bedah hanzi + struktur kalimat + penerapan grammar
   App.hanzi.formula(hz)          → "学 belajar + 生 orang → pelajar"
   App.hanzi.breakdown(hz, opts)  → kartu per karakter (data bersumber: Make Me a Hanzi, CC-CEDICT)
   App.hanzi.structure(zh, opts)  → kalimat diwarnai per jenis kata + pinyin + arti
   App.hanzi.applies(gid, zh)     → apakah kalimat memakai pola grammar tsb
   ========================================================= */
App.hanzi = (function () {
  const u = App.u;
  const D = () => App.data;
  const isHan = (c) => /[㐀-鿿]/.test(c);
  const short = (m) => String(m).split(/[;(]/)[0].trim();
  const PUNCT = /^[，。！？、；：,.!?]+$/;
  const NUM = /^[零一二三四五六七八九十百千两]+$/;

  function info(c) { return HSK.hanzi && HSK.hanzi[c]; }
  /* data bersumber: Make Me a Hanzi (karakter) & CC-CEDICT (kata) — lihat js/data/sources.js */
  const SRC = (c) => HSK.src && HSK.src.chars[c];       // [ids, jenis, petunjuk_en, petunjuk_id, makna, bunyi, def_en, py]
  const CED = (w) => HSK.src && HSK.src.words[w];       // [pinyin bernomor, arti_en]
  function typeBadge(t) {
    const x = HSK.hanziTypes[t]; if (!x) return "";
    return `<span class="hz-type t-${t}" title="${u.esc(x[2])}">${x[0]} ${x[1]}</span>`;
  }
  /* IDS (⿰亻尔) → "亻 + 尔" + nama tata letak */
  const IDC = { "⿰": "kiri–kanan", "⿱": "atas–bawah", "⿲": "kiri–tengah–kanan", "⿳": "atas–tengah–bawah", "⿴": "dikelilingi penuh", "⿵": "dikelilingi dari atas", "⿶": "dikelilingi dari bawah", "⿷": "dikelilingi dari kiri", "⿸": "dari kiri-atas", "⿹": "dari kanan-atas", "⿺": "dari kiri-bawah", "⿻": "bertumpuk" };
  function idsParts(ids) {
    const parts = [...(ids || "")].filter((ch) => !IDC[ch]);
    return { layout: IDC[[...(ids || "")][0]] || "", parts: parts.map((ch) => ch === "？" ? "?" : ch) };
  }
  function structLine(c) {
    const x = SRC(c); if (!x) return "";
    const { layout, parts } = idsParts(x[0]);
    if (!layout || parts.length < 2) return `<span class="muted">tidak diurai lagi (bentuk dasar)</span>`;
    return `<span class="zh">${parts.map(u.esc).join(" + ")}</span> <span class="muted small">(${layout})</span>`;
  }
  /* pinyin per karakter di dalam kata tertentu (mengikuti nada di kata itu) */
  function charPy(hz, i) {
    const w = D().wordMap[hz]; if (!w) return info(hz[i])?.[0] || "";
    const sy = u.sylls(w.py), n = [...hz].length;
    return (sy.length === n && sy[i]) || info(hz[i])?.[0] || "";
  }

  /* ---------- rumus kata: hanya arti tiap karakter → arti kata (tanpa tafsiran) ---------- */
  function formula(hz) {
    const cs = [...hz].filter(isHan), w = D().wordMap[hz];
    if (cs.length === 1) {
      const x = info(cs[0]); if (!x) return "";
      const st = SRC(cs[0]);
      const { layout, parts } = idsParts(st ? st[0] : "");
      return `<span class="hz-formula"><span class="zh">${cs[0]}</span>${layout && parts.length > 1 ? ` = <span class="zh">${parts.map(u.esc).join(" + ")}</span>` : ""} <span class="muted">· ${u.esc(x[1])}</span></span>`;
    }
    const parts = cs.map((c) => { const x = info(c); return `<span class="hzf-p"><span class="zh">${c}</span> <span class="muted">${u.esc(x ? short(x[1]) : "")}</span></span>`; });
    return `<span class="hz-formula">${parts.join(` <b class="hzf-op">+</b> `)} <b class="hzf-op">→</b> ${u.esc(w ? short(w.mean) : "")}</span>`;
  }
  function cedLine(hz) {
    const e = CED(hz); if (!e) return "";
    return `<div class="src-line">CC-CEDICT: <i>${u.esc(e[1])}</i> <span class="faint">[${u.esc(e[0])}]</span></div>`;
  }

  /* ---------- kartu bedah per karakter (semua bagian bersumber) ---------- */
  /* baris ala HanziCraft: radikal, frekuensi, seri bunyi, mirip bentuk (HSK.hzx) */
  function extraRows(c, compact) {
    const X = HSK.hzx; if (!X || !X.freq[c]) return "";
    const f = X.freq[c], r = X.rad[c], st = SRC(c), pho = st && st[1] === "b" && st[5], ph = pho && X.phon[pho], sim = X.sim[c] || [];
    const band = f <= 100 ? "100" : f <= 500 ? "500" : f <= 1000 ? "1.000" : f <= 2000 ? "2.000" : "";
    const mini = (o, sub) => `<button class="hz-mini" data-stroke="${o}" title="${u.esc((HSK.hanzi[o] || [])[1] || "")}"><span class="zh">${o}</span><small>${u.esc((HSK.hanzi[o] || [])[0] || "")}${sub ? ` · ${u.esc(sub)}` : ""}</small></button>`;
    return `<div class="hz-row"><span class="hz-k">Radikal</span> <span class="zh">${u.esc(r)}</span>${r === c ? ` <span class="small muted">(karakter ini sendiri radikal)</span>` : ""}</div>
      <div class="hz-row"><span class="hz-k">Frekuensi</span> <span><b>#${f}</b> <span class="small muted">dari 9.933 karakter${band ? ` · termasuk ${band} karakter paling sering` : ""}</span></span></div>
      ${!compact && ph ? `<div class="hz-row"><span class="hz-k">Seri bunyi</span> <span>komponen bunyi <span class="zh">${u.esc(pho)}</span> <small>${u.esc(ph[0])}</small> · dipakai ${ph[2]} karakter di dataset${ph[1].length > 1 ? `<br>${ph[1].filter((o) => o !== c).map((o) => mini(o)).join("")}` : ""}</span></div>` : ""}
      ${!compact && sim.length ? `<div class="hz-row"><span class="hz-k">Mirip</span> <span>${sim.map(([o, w]) => mini(o, "sama: " + w)).join("")}</span></div>` : ""}`;
  }

  function breakdown(hz, { compact = false, family = true } = {}) {
    const cs = [...hz].filter(isHan);
    const seen = new Set();
    const cards = cs.map((c, i) => {
      if (seen.has(c)) return ""; seen.add(c);
      const x = info(c); if (!x) return "";
      const st = SRC(c);
      const py = charPy(hz, i), tone = u.toneOf ? u.toneOf(py) : 5;
      const fam = family ? D().wordsWithChar(c).filter((w) => w.hz !== hz) : [];
      const sem = st && st[4], pho = st && st[5];
      return `<div class="hz-card ${compact ? "compact" : ""}">
        <div class="hz-head"><span class="hz-big zh t${tone}">${c}</span>
          <div><div><b>${u.esc(py)}</b> · ${u.esc(x[1])}</div>
            ${st ? `<div class="src-line">Unihan: <i>${u.esc(st[6])}</i></div>` : ""}</div></div>
        ${st ? `<div class="hz-row"><span class="hz-k">Struktur</span> ${structLine(c)}</div>
          <div class="hz-row"><span class="hz-k">Jenis</span> ${st[1] ? typeBadge(st[1]) : `<span class="muted">tidak ada data di sumber</span>`}
            ${sem || pho ? ` <span class="small">${sem ? `makna dari <span class="zh">${u.esc(sem)}</span>` : ""}${sem && pho ? " · " : ""}${pho ? `bunyi dari <span class="zh">${u.esc(pho)}</span>` : ""}</span>` : ""}</div>
          ${st[2] ? `<div class="hz-row"><span class="hz-k">Petunjuk</span> <span>“${u.esc(st[2])}”${st[3] && st[3] !== st[2] ? `<br><span class="muted">→ ${u.esc(st[3])}</span>` : ""}</span></div>` : ""}` : ""}
        ${extraRows(c, compact)}
        ${!compact ? `<div class="hz-src">Sumber: Make Me a Hanzi (dari Unihan & CJKlib) · cek juga: <a href="https://hanzicraft.com/character/${encodeURIComponent(c)}" target="_blank" rel="noopener">HanziCraft</a> · <a href="https://en.wiktionary.org/wiki/${encodeURIComponent(c)}#Chinese" target="_blank" rel="noopener">Wiktionary</a> · <a href="https://www.zdic.net/hans/${encodeURIComponent(c)}" target="_blank" rel="noopener">汉典 zdic</a> · <a href="https://ctext.org/dictionary.pl?if=en&char=${encodeURIComponent(c)}" target="_blank" rel="noopener">說文解字 (ctext)</a><br>Frekuensi: daftar <i>Modern Chinese</i> Jun Da (笪骏) · seri bunyi & kemiripan dihitung dari Make Me a Hanzi · <a href="#/karakter">semua karakter</a></div>` : ""}
        ${fam.length ? `<div class="hz-fam"><span class="small faint">Kata HSK 1 lain dengan ${c} (${fam.length}):</span> ${fam.slice(0, compact ? 5 : 12).map((w) => {
          const s2 = App.store.wordStatus(w.hz);
          return `<button class="fam-w ${s2}" data-say="${w.hz}" title="${u.esc(w.py)} · ${u.esc(w.mean)}"><span class="zh">${w.hz}</span><small>${u.esc(short(w.mean))}</small></button>`;
        }).join("")}</div>` : ""}
      </div>`;
    }).join("");
    return `<div class="hz-break">${cs.length > 1 ? `<div class="hz-sum">${formula(hz)}${cedLine(hz)}</div>` : cedLine(hz) ? `<div class="hz-sum">${cedLine(hz)}</div>` : ""}${cards}
      ${!compact ? `<p class="small faint" style="margin:6px 0 0">Struktur, jenis, dan petunjuk dikutip dari dataset <b>Make Me a Hanzi</b> (teks Inggris asli dalam tanda kutip; → terjemahan Indonesia oleh AI). Petunjuk dataset ini adalah alat bantu ingat, bukan kajian sejarah aksara; untuk asal-usul ilmiah lihat tautan 說文解字 / Wiktionary. Arti Indonesia = terjemahan AI dari CC-CEDICT/Unihan. Hijau = kata yang sudah kamu pelajari.</p>` : ""}</div>`;
  }

  /* ---------- struktur kalimat ---------- */
  const TIME = new Set(["今天", "明天", "昨天", "今年", "明年", "去年", "早上", "上午", "中午", "下午", "晚上", "现在", "白天", "星期日", "星期天", "时候"]);
  const CLS = {
    pron: ["subj", "kata ganti"], name: ["subj", "nama"], n: ["obj", "kata benda"], time: ["time", "waktu"], v: ["verb", "kata kerja"],
    adj: ["adj", "kata sifat"], adv: ["place", "keterangan"], qw: ["key", "kata tanya"], num: ["num", "angka"], mw: ["num", "kata satuan"],
    part: ["part", "partikel"], conj: ["part", "penghubung"], int: ["part", "seruan"], frasa: ["part", "ungkapan"], other: ["part", "—"]
  };
  function classify(t, prev) {
    const w = D().wordMap[t];
    if (HSK.names && HSK.names[t]) return "name";
    if (TIME.has(t)) return "time";
    if (prev === "星期" && NUM.test(t)) return "time";
    if (t === "星期") return "time";
    if (w) return CLS[w.pos] ? w.pos : "other";
    if (NUM.test(t)) return "num";
    return "other";
  }
  function tokens(zh) {
    const raw = zh.trim().split(/\s+/);
    let prev = null;
    return raw.map((t) => {
      if (PUNCT.test(t)) return { t, punct: true };
      const pos = classify(t, prev); prev = t;
      const w = D().wordMap[t];
      let py = w ? w.py : "", mean = w ? short(w.mean) : "";
      if (!w && HSK.names && HSK.names[t]) { mean = HSK.names[t]; py = HSK.namePy?.[t] || ""; }
      if (!w && !HSK.names?.[t]) { py = [...t].map((c) => info(c)?.[0] || "").join(" "); mean = [...t].map((c) => info(c) ? short(info(c)[1]) : "").join(" + "); }
      if (NUM.test(t) && !w) mean = "angka";
      return { t, pos, py, mean };
    });
  }
  function structure(zh, { py, id, say = true, legend = false } = {}) {
    const T = tokens(zh), full = zh.replace(/\s+/g, "");
    const used = new Set();
    const html = T.map((x) => {
      if (x.punct) return `<span class="st-punct zh">${x.t}</span>`;
      const [c, lbl] = CLS[x.pos]; used.add(x.pos);
      return `<span class="st-tok c-${c}" title="${u.esc(lbl)}"><span class="st-lbl">${u.esc(lbl)}</span><span class="zh">${u.esc(x.t)}</span><span class="st-py">${u.esc(x.py)}</span><span class="st-mean">${u.esc(x.mean)}</span></span>`;
    }).join("");
    return `<div class="st-sent">${say ? `<button class="icon-btn sm" data-say="${u.esc(full)}" title="Dengar" aria-label="Dengarkan">${u.ic("sound")}</button>` : ""}<div class="st-body"><div class="st-row">${html}</div>
      ${py || id ? `<div class="st-trans">${py ? `<span class="muted">${u.esc(py)}</span>` : ""}${id ? ` <span class="idb">ID</span> ${u.esc(id)}` : ""}</div>` : ""}</div></div>`;
  }
  function wordsIn(list) {
    const out = new Map();
    for (const zh of list) for (const x of tokens(zh)) if (!x.punct && D().wordMap[x.t]) out.set(x.t, D().wordMap[x.t]);
    return [...out.values()];
  }

  /* ---------- deteksi penerapan pola grammar dalam kalimat ---------- */
  const has = (...ws) => (T) => T.some((x) => ws.includes(x.t));
  const nextVerbBeforeEnd = (T, i) => { for (let k = i + 1; k < T.length; k++) { if (T[k].punct) return false; if (T[k].pos === "v") return true; } return false; };
  const DET = {
    "g-shi": has("是"), "g-ma": has("吗"), "g-bu": has("不"), "g-men": (T) => T.some((x) => /们$/.test(x.t)),
    "g-jiao": has("叫"), "g-qw": (T) => T.some((x) => ["什么", "谁", "哪", "哪个", "哪国"].includes(x.t)), "g-ne": has("呢"), "g-yedou": has("也", "都"),
    "g-num": (T) => T.some((x) => x.pos === "num" && /[十百千]/.test(x.t) || (x.pos === "num" && x.t.length > 1)),
    "g-mw": (T) => T.some((x, i) => x.pos === "mw" && i > 0 && (T[i - 1].pos === "num" || ["这", "那", "哪", "几"].includes(T[i - 1].t))),
    "g-liang": has("两"), "g-jiduoshao": has("几", "多少"), "g-sui": has("岁"), "g-you": has("有", "没有"), "g-de": has("的"), "g-he": has("和"), "g-kou": has("口"),
    "g-date": has("年", "月", "号"), "g-xingqi": (T) => T.some((x) => /^星期/.test(x.t)), "g-clock": has("点", "分"),
    "g-timepos": (T) => T.some((x, i) => x.pos === "time" && nextVerbBeforeEnd(T, i)), "g-hen": has("很"),
    "g-routine": (T) => T.some((x, i) => (x.pos === "time" || x.t === "点") && nextVerbBeforeEnd(T, i)),
    "g-zai": has("再"), "g-xiang-yao": has("想", "要"), "g-ba": has("吧"), "g-hao-v": has("好吃", "好看", "好听", "好玩儿"),
    "g-zhena": (T) => T.some((x, i) => (["这", "那", "哪"].includes(x.t) && T[i + 1] && T[i + 1].pos === "mw") || ["这个", "那个", "这些", "那些", "哪个", "哪些"].includes(x.t)),
    "g-price": (T) => has("钱", "块", "元")(T), "g-tai": has("太"), "g-yixie": has("一些", "有的", "有些", "些"),
    "g-zai-loc": (T) => T.some((x, i) => x.t === "在" && !nextVerbBeforeEnd(T, i)),
    "g-fangwei": (T) => T.some((x, i) => ["上", "下", "里", "外", "前", "后", "外边", "这边", "那边", "边"].includes(x.t) && i > 0 && ["n", "pron"].includes(T[i - 1].pos)),
    "g-zai-v": (T) => T.some((x, i) => x.t === "在" && nextVerbBeforeEnd(T, i) && T[i + 1] && T[i + 1].pos !== "v"),
    "g-vo": has("上课", "下课", "读书", "睡觉", "起床", "上班", "下班", "做饭", "打电话", "上学", "开车", "看病", "生病", "说话"),
    "g-wen": has("问"), "g-adj-de": (T) => T.some((x, i) => x.t === "的" && i > 0 && T[i - 1].pos === "adj"),
    "g-qulai": has("去", "来", "回"), "g-zuo": (T) => has("坐")(T) && has("去", "回", "来")(T), "g-zenme": has("怎么"),
    "g-le": has("了"), "g-yixia": has("一下"), "g-xihuan": has("喜欢"), "g-jian": has("看见", "听见"), "g-zhen": has("真", "非常"),
    "g-modal": has("会", "能", "可以"), "g-gei": has("给"), "g-zhengzai": (T) => has("正在")(T) || T.some((x, i) => x.t === "在" && T[i + 1] && T[i + 1].pos === "v"),
    "g-youdian": has("有点儿", "一点儿"), "g-zenmeyang": has("怎么样"), "g-le-change": has("了"),
    "g-anota": (T) => T.some((x, i) => x.t === "不" && i > 0 && T[i + 1] && T[i - 1].t === T[i + 1].t), "g-buyao": has("不要"), "g-hai": has("还"), "g-dui": has("对"),
    "g-wei": has("喂"), "g-di": has("第"), "g-bei": has("杯"),
    "g-cunxian": (T) => T.some((x, i) => ["上", "下", "里", "外", "前", "后", "边", "外边", "这边", "那边"].includes(x.t) && i > 0 && T[i + 1] && ["有", "是"].includes(T[i + 1].t)),
    "g-liandong": (T) => T.some((x, i) => ["去", "来"].includes(x.t) && T.slice(i + 2).some((y) => y.pos === "v")),
    "g-he-dui": (T) => T.some((x, i) => x.t === "对" && i > 0 && T[i + 1] && ["pron", "n", "name"].includes(T[i + 1].pos)),
    "g-fuju": (T) => T.some((x) => /^[，,]$/.test(x.t)) && T.some((x) => ["也", "还"].includes(x.t))
  };
  function applies(gid, zh) { const f = DET[gid]; return f ? f(tokens(zh)) : false; }

  /* semua kalimat yang sudah/akan dipraktikkan: dari misi (susun & tanya-jawab) */
  let pool = null;
  function sentencePool() {
    if (pool) return pool;
    pool = [];
    for (const m of D().missions) for (const t of m.tasks) {
      if (t[0] === "build") pool.push({ zh: t[2], py: t[3], id: t[4], m });
    }
    return pool;
  }
  /* penerapan pola: kalimat misi yang memakai pola ini (urut misi) */
  function applications(gid) { return sentencePool().filter((s) => applies(gid, s.zh)); }


  /* =========================================================
     🆕 KATA BARU — penanda otomatis
     Setiap elemen dengan data-nw-mis="mXX" dipindai: kata Mandarin yang
     BELUM dipelajari sampai misi itu ditandai BARU + pinyin + arti, lalu
     dijelaskan di kotak "Kata baru" (di elemen data-nw-box terdekat).
     ========================================================= */
  let dict = null, maxL = 1;
  function buildDict() {
    dict = new Map();
    for (const w of D().words) dict.set(w.hz, { hz: w.hz, py: w.py, mean: w.mean, pos: w.pos, kind: "hsk" });
    for (const [k, v] of Object.entries(HSK.names || {})) dict.set(k, { hz: k, py: HSK.namePy?.[k] || "", mean: v, pos: "name", kind: "name" });
    for (const [k, v] of Object.entries(HSK.extraWords || {})) if (!dict.has(k)) dict.set(k, { hz: k, py: v[0], mean: v[1], note: v[2], kind: v[2] === "nama" ? "extraName" : "extra" });
    maxL = Math.max(...[...dict.keys()].map((k) => k.length));
  }
  function lookup(seg) {
    if (!dict) buildDict();
    if (dict.has(seg)) return dict.get(seg);
    const x = info(seg);
    return { hz: seg, py: x ? x[0] : "", mean: x ? short(x[1]) : "", kind: "char" };
  }
  /* potong teks Mandarin menjadi kata (cocok terpanjang) */
  function segment(text) {
    if (!dict) buildDict();
    const out = [];
    for (const part of text.split(/([\u3400-\u9fff]+)/)) {
      if (!part) continue;
      if (!isHan(part[0])) { out.push({ t: part }); continue; }
      let i = 0;
      while (i < part.length) {
        let L = Math.min(maxL, part.length - i);
        while (L > 1 && !dict.has(part.substr(i, L))) L--;
        out.push({ t: part.substr(i, L), han: true }); i += L;
      }
    }
    return out;
  }
  function pinyinOf(text) {
    return segment(text).map((s) => s.han ? lookup(s.t).py : s.t.replace(/\s+/g, "")).join(" ").replace(/\s+([，。！？、,.!?])/g, "$1").replace(/\s+/g, " ").trim();
  }
  const knownCache = {};
  function knownAt(mid) {
    if (knownCache[mid]) return knownCache[mid];
    const ms = D().missions, idx = ms.findIndex((m) => m.id === mid);
    const set = new Set(Object.keys(HSK.names || {}));
    ms.slice(0, idx < 0 ? ms.length : idx + 1).forEach((m) => m.words.forEach((w) => set.add(w)));
    return (knownCache[mid] = set);
  }
  const isNew = (seg, known) => !known.has(seg) && !(NUM.test(seg) && [...seg].every((c) => known.has(c)));

  const SKIP = ".nw,.nw-box,.nw-b,.st-tok,.tok,.word,.fam-w,.tool-chip,.stroke-btn,.hz-break,.flash-card>.hz,.tool-f,.mis-chip,script,style,textarea,input, .syl, .syl-tbl, .syl-src";
  const COMPACT = ".fx,.btn,.mis-sent .zh,.ex-line .zh";
  function glossTag(e, compact) {
    const g = `${e.py ? e.py + " · " : ""}${short(e.mean)}`;
    return `<span class="nw" data-nw="${u.esc(e.hz)}" title="KATA BARU · ${u.esc(g)}">${u.esc(e.hz)}${compact ? "" : `<span class="nw-g">${u.esc(g)}</span>`}<sup class="nw-b">BARU</sup></span>`;
  }
  function processScope(scope) {
    const known = knownAt(scope.dataset.nwMis);
    /* 1) teks biasa */
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => /[\u3400-\u9fff]/.test(n.nodeValue) && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const segs = segment(n.nodeValue);
      if (!segs.some((s) => s.han && isNew(s.t, known))) continue;
      const compact = !!n.parentElement.closest(COMPACT);
      const span = document.createElement("span");
      span.innerHTML = segs.map((s) => s.han && isNew(s.t, known) ? glossTag(lookup(s.t), compact) : u.esc(s.t)).join("");
      n.replaceWith(...span.childNodes);
    }
    /* 2) kepingan struktur kalimat */
    u.$$(".st-tok:not([data-nwd])", scope).forEach((el) => {
      el.dataset.nwd = "1";
      const hz = el.querySelector(".zh")?.textContent || "";
      if (!hz || !isNew(hz, known)) return;
      /* kepingan gabungan (mis. 哪国): cukup tandai bagian yang benar-benar baru */
      const parts = dict.has(hz) ? [hz] : segment(hz).filter((x) => x.han && isNew(x.t, known)).map((x) => x.t);
      if (!parts.length) return;
      el.classList.add("nw-tok"); el.dataset.nw = parts[0];
      parts.slice(1).forEach((p) => el.insertAdjacentHTML("beforeend", `<i hidden data-nw="${u.esc(p)}"></i>`));
      el.insertAdjacentHTML("beforeend", `<b class="nw-b">BARU</b>`);
    });
    /* 3) kotak penjelasan */
    const boxes = new Set([scope, ...u.$$("[data-nw-box]", scope)].filter((b) => b === scope ? scope.hasAttribute("data-nw-box") : true));
    boxes.forEach((box) => {
      const words = [...new Set(u.$$("[data-nw]", box).filter((x) => x.closest("[data-nw-box]") === box && !x.closest(".nw-box")).map((x) => x.dataset.nw))];
      const sig = words.join("|");
      let el = [...box.children].find((c) => c.classList.contains("nw-box"));
      if ((el ? el.dataset.sig : "") === sig) return;
      if (el) el.remove();
      if (!words.length) return;
      box.insertAdjacentHTML("beforeend", newBox(words, sig));
    });
  }
  function newBox(words, sig) {
    const POS = (p) => CLS[p] ? CLS[p][1] : "";
    return `<div class="nw-box" data-sig="${u.esc(sig)}"><div class="nw-h">Kata baru di bagian ini <span class="small faint">— belum kamu pelajari, cukup kenali dulu artinya. Pinyin & arti: daftar kata aplikasi ini (terjemahan AI, belum dicek kamus).</span></div>
      ${words.map((hz) => {
        const e = lookup(hz), m = D().missionOfWord[hz];
        const where = m ? `Dipelajari lengkap di <a href="#/misi/${m.id}/kosakata">${m.icon} Misi ${m.no}: ${u.esc(m.title)}</a>`
          : e.kind === "char" ? `Satu karakter (bukan kata sendiri di HSK 1)${D().words.some((w) => w.hz.includes(hz) && w.hz !== hz) ? ` — ada di kata ${D().words.filter((w) => w.hz.includes(hz) && w.hz !== hz).slice(0, 3).map((w) => `<span class="zh">${w.hz}</span>`).join(", ")}` : ""}`
          : e.kind === "extraName" ? "Nama — tidak perlu dihafal" : "Di luar HSK 1 — cukup dikenali";
        const tone = e.py ? u.toneOf(e.py.split(" ")[0]) : 5;
        return `<div class="nw-item"><button class="nw-hz zh t${tone}" data-say="${u.esc(hz)}" title="Dengar">${u.esc(hz)}</button>
          <div class="nw-txt"><div><b>${u.esc(e.py)}</b> · ${u.esc(e.mean)} ${POS(e.pos) ? `<span class="tag-pos">${u.esc(POS(e.pos))}</span>` : ""}</div>
            ${e.note && e.kind !== "extraName" ? `<div class="small">${u.esc(e.note)}</div>` : ""}
            ${cedLine(hz)}
            ${[...hz].every((c) => info(c)) ? `<div class="small">${formula(hz)}</div>` : ""}
            <div class="small faint">${where}</div></div>
          ${[...hz].every((c) => info(c)) ? `<button class="stroke-btn" data-stroke="${u.esc(hz)}" title="Goresan & bedah hanzi" aria-label="Urutan goresan">${u.ic("pen")}</button>` : ""}</div>`;
      }).join("")}</div>`;
  }
  /* amati #view: setiap kali isi berubah (ganti langkah, soal kuis berikutnya) → pindai ulang */
  let pend = new Set(), raf = 0, obs = null;
  function flush() {
    raf = 0; const scopes = new Set();
    pend.forEach((el) => { const s = el.closest("[data-nw-mis]"); if (s) scopes.add(s); else u.$$("[data-nw-mis]", el).forEach((x) => scopes.add(x)); });
    pend.clear();
    scopes.forEach((s) => { if (s.isConnected) { try { processScope(s); } catch (e) { console.warn("kata baru:", e); } } });
    // Buang catatan mutasi yang dibuat processScope sendiri: tanpa ini, setiap penandaan
    // memicu pemindaian ulang dan bisa berputar tanpa henti bila markup penanda berubah.
    if (obs) obs.takeRecords();
  }
  function onMutations(ms) {
    for (const m of ms) for (const n of m.addedNodes) {
      const el = n.nodeType === 1 ? n : n.parentElement;
      if (!el || el.closest(".nw,.nw-box,.nw-b")) continue;
      pend.add(el);
    }
    if (pend.size && !raf) raf = setTimeout(flush, 0);
  }
  function watch() {
    const root = document.getElementById("view"); if (!root || obs) return;
    obs = new MutationObserver(onMutations);
    obs.observe(root, { childList: true, subtree: true });
    pend.add(root); flush();   // pindai yang sudah tampil
  }
  if (document.getElementById("view")) watch(); else document.addEventListener("DOMContentLoaded", watch);

  return { info, cedLine, structLine, formula, breakdown, structure, tokens, wordsIn, applies, applications, typeBadge, CLS, segment, pinyinOf, knownAt, lookup };
})();
