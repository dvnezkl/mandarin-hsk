/* =========================================================
   Mesin kuis generik
   Item:
     { type:"mcq", prompt:html, say?:teks, options:[html], answer:idx, explain?:html }
     { type:"order", prompt:html, tokens:[..], say?:teks, explain?:html }
   ========================================================= */
App.quiz = (function () {
  const u = App.u;

  /* buat MCQ dari [benar, salah, salah] dengan pengacakan */
  function mcq(prompt, opts, extra = {}) {
    const order = u.shuffle(opts.map((_, i) => i));
    return Object.assign({ type: "mcq", prompt, options: order.map((i) => opts[i]), answer: order.indexOf(0) }, extra);
  }

  function run(root, items, { title = "", passMark = 0.8, onFinish, onRetry, passText } = {}) {
    let i = 0, correct = 0, answered = false;
    const wrong = [];
    root.innerHTML = `<div class="quiz">
      <div class="quiz-top"><span class="small muted q-count"></span><div class="progress"><i style="width:0"></i></div></div>
      <div class="q-body"></div></div>`;
    const body = u.$(".q-body", root), bar = u.$(".progress > i", root), cnt = u.$(".q-count", root);

    function next() {
      if (i >= items.length) return end();
      answered = false;
      cnt.textContent = `${i + 1} / ${items.length}`;
      bar.style.width = `${(i / items.length) * 100}%`;
      const it = items[i];
      body.innerHTML = `<div class="quiz-prompt">${it.prompt}${it.say ? ` <div style="margin-top:8px"><button class="btn sm" data-say="${u.esc(it.say)}">${u.ic("sound")} Putar</button> <button class="btn sm" data-say="${u.esc(it.say)}" data-rate="0.55">${u.ic("slow")} Pelan</button></div>` : ""}</div>
        <div class="q-area"></div><div class="q-fb"></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary q-next" hidden>Lanjut →</button></div>`;
      if (it.say && it.autoplay !== false) setTimeout(() => App.audio.speak(it.say), 250);
      it.type === "order" ? renderOrder(it) : renderMCQ(it);
      u.$(".q-next", body).onclick = () => { i++; next(); };
    }

    function feedback(ok, it) {
      answered = true;
      if (ok) correct++; else wrong.push(it);
      const fb = u.$(".q-fb", body);
      fb.innerHTML = `<div class="quiz-fb ${ok ? "ok" : "no"}">${ok ? "Benar!" : "Belum tepat."} ${it.explain ? `<span>${it.explain}</span>` : ""}</div>`;
      const nb = u.$(".q-next", body); nb.hidden = false; nb.focus();
    }

    function renderMCQ(it) {
      const area = u.$(".q-area", body);
      area.innerHTML = `<div class="quiz-opts">${it.options.map((o, k) => `<button class="opt" data-k="${k}"><kbd>${k + 1}</kbd> ${o}</button>`).join("")}</div>`;
      u.$$(".opt", area).forEach((b) => b.onclick = () => {
        if (answered) return;
        const k = +b.dataset.k, ok = k === it.answer;
        u.$$(".opt", area).forEach((x) => { x.disabled = true; if (+x.dataset.k === it.answer) x.classList.add("correct"); });
        if (!ok) b.classList.add("wrong");
        feedback(ok, it);
      });
    }

    function renderOrder(it) {
      const area = u.$(".q-area", body);
      const bank = u.shuffle(it.tokens.map((t, k) => ({ t, k })));
      area.innerHTML = `<div class="order-zone"></div><div class="order-bank"></div>
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn sm o-clear">↺ Ulang</button><button class="btn primary sm o-check">Periksa</button></div>`;
      const zone = u.$(".order-zone", area), bk = u.$(".order-bank", area);
      bank.forEach((b) => {
        const g = it.gloss && it.gloss(b.t);
        const el = u.h(`<button class="tok" data-t="${u.esc(b.t)}">${u.esc(b.t)}${g ? `<small class="tok-g">${g}</small>` : ""}</button>`);
        el.onclick = () => { if (answered) return; (el.parentNode === bk ? zone : bk).appendChild(el); };
        bk.appendChild(el);
      });
      u.$(".o-clear", area).onclick = () => { if (!answered) u.$$(".tok", zone).forEach((t) => bk.appendChild(t)); };
      u.$(".o-check", area).onclick = () => {
        if (answered) return;
        const got = u.$$(".tok", zone).map((t) => t.dataset.t).join("");
        const ok = got === it.tokens.join("");
        if (!ok) it.explain = `Jawaban: <span class="zh">${u.esc(it.answerText || it.tokens.join(""))}</span>` + (it.explain0 ? ` — ${it.explain0}` : "");
        else it.explain = it.explain0 || "";
        u.$(".o-check", area).disabled = true;
        feedback(ok, it);
      };
    }

    function end() {
      const score = items.length ? correct / items.length : 0;
      bar.style.width = "100%";
      const pass = score >= passMark;
      cnt.textContent = "Selesai";
      body.innerHTML = `<div class="quiz-end">
        <div class="big-score" style="color:var(--${pass ? "good" : "warn"})">${Math.round(score * 100)}%</div>
        <p>${correct} dari ${items.length} benar. ${pass ? (passText || "Lulus! Skill ini ditandai selesai.") : `Butuh ≥ ${Math.round(passMark * 100)}% untuk lulus. Coba lagi — pengulangan adalah kuncinya.`}</p>
        ${wrong.length ? `<details style="text-align:left;margin:10px 0"><summary class="muted">Lihat ${wrong.length} soal yang salah</summary><ul>${wrong.map((w) => `<li>${w.reviewText || w.prompt}</li>`).join("")}</ul></details>` : ""}
        <div class="row" style="justify-content:center"><button class="btn q-retry">↺ Ulangi</button></div></div>`;
      u.$(".q-retry", body).onclick = () => onRetry ? onRetry() : run(root, u.shuffle(items), { title, passMark, onFinish, onRetry, passText });
      onFinish && onFinish(score, pass);
    }

    if (root._keyH) document.removeEventListener("keydown", root._keyH);
    const keyH = root._keyH = (e) => {
      if (!root.isConnected) return document.removeEventListener("keydown", keyH);
      if (e.target.matches("input, textarea, select")) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 9) { const b = u.$(`.opt[data-k="${n - 1}"]`, body); b && b.click(); }
      if (e.key === "Enter") { const nb = u.$(".q-next", body); if (nb && !nb.hidden) { e.preventDefault(); nb.click(); } }
    };
    document.addEventListener("keydown", keyH, { signal: App.viewSignal });
    next();
  }

  return { run, mcq };
})();
