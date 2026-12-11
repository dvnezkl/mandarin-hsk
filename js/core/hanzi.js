/* =========================================================
   Bedah hanzi + struktur kalimat + penerapan grammar
   App.hanzi.formula(hz)          → "学 belajar + 生 orang → pelajar"
   App.hanzi.breakdown(hz, opts)  → kartu per karakter (makna, komponen, cerita, keluarga kata)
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
  function typeBadge(t) {
    const x = HSK.hanziTypes[t]; if (!x) return "";
    return `<span class="hz-type t-${t}" title="${u.esc(x[2])}">${x[0]} ${x[1]}</span>`;
  }
  /* pinyin per karakter di dalam kata tertentu (mengikuti nada di kata itu) */
  function charPy(hz, i) {
    const w = D().wordMap[hz]; if (!w) return info(hz[i])?.[0] || "";
    const sy = u.sylls(w.py), n = [...hz].length;
    return (sy.length === n && sy[i]) || info(hz[i])?.[0] || "";
  }

  /* ---------- rumus kata ---------- */
  function formula(hz, { link = true } = {}) {
    const cs = [...hz].filter(isHan), w = D().wordMap[hz];
    const logic = HSK.wordLogic && HSK.wordLogic[hz];
    if (cs.length === 1) {
      const x = info(cs[0]); if (!x) return "";
      return `<span class="hz-formula">🧬 <span class="zh">${cs[0]}</span> = <span class="zh">${u.esc(x[2])}</span> <span class="muted">· ${u.esc(x[1])}</span></span>`;
    }
    const parts = cs.map((c) => { const x = info(c); return `<span class="hzf-p"><span class="zh">${c}</span> <span class="muted">${u.esc(x ? short(x[1]) : "")}</span></span>`; });
    return `<span class="hz-formula">🧬 ${parts.join(` <b class="hzf-op">+</b> `)} <b class="hzf-op">→</b> ${u.esc(w ? short(w.mean) : "")}${logic ? `<span class="hzf-logic">(${u.esc(logic)})</span>` : ""}</span>`;
  }

  /* ---------- kartu bedah per karakter ---------- */
  function breakdown(hz, { compact = false, family = true } = {}) {
    const cs = [...hz].filter(isHan);
    const seen = new Set();
    const logic = HSK.wordLogic && HSK.wordLogic[hz];
    const cards = cs.map((c, i) => {
      if (seen.has(c)) return ""; seen.add(c);
      const x = info(c); if (!x) return "";
      const py = charPy(hz, i), tone = u.toneOf ? u.toneOf(py) : 5;
      const fam = family ? D().wordsWithChar(c).filter((w) => w.hz !== hz) : [];
      return `<div class="hz-card ${compact ? "compact" : ""}">
        <div class="hz-head"><span class="hz-big zh t${tone}">${c}</span>
          <div><div><b>${u.esc(py)}</b> · ${u.esc(x[1])}</div><div class="hz-comp">${typeBadge(x[3])} <span class="zh">${u.esc(x[2])}</span></div></div></div>
        <div class="hz-story">${u.esc(x[4])}</div>
        ${fam.length ? `<div class="hz-fam"><span class="small faint">Keluarga kata (${fam.length}):</span> ${fam.slice(0, compact ? 5 : 12).map((w) => {
          const st = App.store.wordStatus(w.hz);
          return `<button class="fam-w ${st}" data-say="${w.hz}" title="${u.esc(w.py)} · ${u.esc(w.mean)}"><span class="zh">${w.hz}</span><small>${u.esc(short(w.mean))}</small></button>`;
        }).join("")}</div>` : ""}
      </div>`;
    }).join("");
    return `<div class="hz-break">${cs.length > 1 ? `<div class="hz-sum">${formula(hz)}</div>` : ""}${cards}
      ${!compact ? `<p class="small faint" style="margin:6px 0 0">Cerita = asal-usul bila jelas; bila diperdebatkan, ditulis sebagai “pengingat”. Kata di “keluarga” berwarna hijau = sudah kamu pelajari.</p>` : ""}</div>`;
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
    return `<div class="st-sent">${say ? `<button class="icon-btn sm" data-say="${u.esc(full)}" title="Dengar">🔊</button>` : ""}<div class="st-body"><div class="st-row">${html}</div>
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
    "g-anota": (T) => T.some((x, i) => x.t === "不" && i > 0 && T[i + 1] && T[i - 1].t === T[i + 1].t), "g-buyao": has("不要"), "g-hai": has("还"), "g-dui": has("对")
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

  return { info, formula, breakdown, structure, tokens, wordsIn, applies, applications, typeBadge, CLS };
})();
