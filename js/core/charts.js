/* =========================================================
   Grafik SVG ringan (tanpa library): radar, cincin, heatmap,
   batang bertumpuk, garis. Semua mendukung tooltip hover.
   ========================================================= */
App.charts = (function () {
  const u = App.u;
  const SK = HSK.skills;
  const col = (id) => `var(--s-${id})`;

  /* tooltip bersama */
  let tip;
  function ensureTip() { if (!tip) { tip = document.createElement("div"); tip.className = "chart-tip"; document.body.appendChild(tip); } return tip; }
  function bindTips(root) {
    root.querySelectorAll("[data-tip]").forEach((el) => {
      el.addEventListener("mousemove", (e) => { const t = ensureTip(); t.innerHTML = el.dataset.tip; t.classList.add("show"); t.style.left = e.clientX + 12 + "px"; t.style.top = e.clientY - 34 + "px"; });
      el.addEventListener("mouseleave", () => ensureTip().classList.remove("show"));
    });
    return root;
  }
  const mount = (el, svg) => { el.innerHTML = svg; bindTips(el); };

  /* ---------- cincin progres ---------- */
  function ring(el, value, max, { size = 130, label = "", sub = "", color = "var(--accent)" } = {}) {
    const r = size / 2 - 9, c = 2 * Math.PI * r, p = Math.min(1, max ? value / max : 0);
    mount(el, `<svg class="chart" viewBox="0 0 ${size} ${size}" width="${size}" style="max-width:${size}px">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="11"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p >= 1 ? "var(--good)" : color}" stroke-width="11" stroke-linecap="round"
        stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dasharray .6s"/>
      <text x="50%" y="47%" text-anchor="middle" style="font:800 ${size / 5}px var(--font);fill:var(--text)">${label}</text>
      <text x="50%" y="64%" text-anchor="middle" style="font:500 ${size / 11}px var(--font);fill:var(--text-3)">${sub}</text>
    </svg>`);
  }

  /* ---------- radar 6 skill ---------- */
  function radar(el, values, { size = 300 } = {}) {
    const cx = size / 2, cy = size / 2 + 4, R = size / 2 - 52, n = SK.length;
    const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
    let g = "";
    [0.25, 0.5, 0.75, 1].forEach((lv) => {
      g += `<polygon points="${SK.map((_, i) => pt(i, lv).join(",")).join(" ")}" fill="none" class="grid-line"/>`;
    });
    SK.forEach((_, i) => { const [x, y] = pt(i, 1); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="axis"/>`; });
    const poly = SK.map((s, i) => pt(i, Math.max(0.02, values[s.id] || 0)).join(",")).join(" ");
    g += `<polygon points="${poly}" fill="var(--accent)" fill-opacity=".14" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`;
    SK.forEach((s, i) => {
      const v = values[s.id] || 0, [x, y] = pt(i, Math.max(0.02, v)), [lx, ly] = pt(i, 1.22);
      g += `<circle cx="${x}" cy="${y}" r="5" fill="${col(s.id)}" stroke="var(--surface)" stroke-width="2"/>`;
      g += `<circle cx="${x}" cy="${y}" r="14" fill="transparent" data-tip="${s.icon} ${s.name}: <b>${Math.round(v * 100)}%</b>"/>`;
      g += `<text x="${lx}" y="${ly - 4}" text-anchor="middle" style="font:600 12px var(--font);fill:var(--text)">${s.icon} ${s.short}</text>`;
      g += `<text x="${lx}" y="${ly + 11}" text-anchor="middle" style="font:500 11px var(--font);fill:var(--text-3)">${Math.round(v * 100)}%</text>`;
    });
    mount(el, `<svg class="chart" viewBox="0 0 ${size} ${size + 8}">${g}</svg>`);
  }

  /* ---------- heatmap kalender (gaya GitHub) ---------- */
  function heatmap(el, { weeks = 20, goalMin = 30 } = {}) {
    const S = App.store, cell = 13, gap = 3, top = 18, left = 26;
    const today = u.dayKey(), td = u.parseDay(today);
    const end = u.addDays(today, 6 - td.getDay());       // Sabtu minggu ini
    const start = u.addDays(end, -(weeks * 7 - 1));        // Minggu
    let g = "", lastMonth = -1, lastLabelW = -9;
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < 7; d++) {
        const k = u.addDays(start, w * 7 + d);
        if (k > today) continue;
        const min = S.daySeconds(k) / 60;
        const lv = min <= 0 ? 0 : min < S.ACTIVE_MIN ? 1 : min < goalMin / 2 ? 2 : min < goalMin ? 3 : 4;
        g += `<rect x="${left + w * (cell + gap)}" y="${top + d * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="var(--h${lv})"
          data-tip="${u.fmtDay(k, true)}<br><b>${Math.round(min)} menit</b>${min >= goalMin ? " ✓ target" : ""}"/>`;
        const m = u.parseDay(k).getMonth();
        if (d === 0 && m !== lastMonth) { if (w - lastLabelW >= 3) { g += `<text x="${left + w * (cell + gap)}" y="11">${u.BULAN[m]}</text>`; lastLabelW = w; } lastMonth = m; }
      }
    }
    ["", "Sen", "", "Rab", "", "Jum", ""].forEach((t, i) => { if (t) g += `<text x="0" y="${top + i * (cell + gap) + 10}">${t}</text>`; });
    const W = left + weeks * (cell + gap), H = top + 7 * (cell + gap);
    const lg = `<div class="legend" style="margin-top:6px"><span>Sedikit</span>${[0, 1, 2, 3, 4].map((l) => `<i style="background:var(--h${l});margin:0"></i>`).join("")}<span>Target ${goalMin}+ mnt</span></div>`;
    el.innerHTML = `<svg class="chart heat" viewBox="0 0 ${W} ${H}" style="max-width:${Math.max(W * 1.15, Math.min(W * 1.6, 520))}px">${g}</svg>${lg}`;
    bindTips(el);
  }

  /* ---------- batang bertumpuk menit per skill per hari ---------- */
  function stackedDays(el, { days = 7, goalMin = 30 } = {}) {
    const S = App.store, W = Math.max(300, Math.round(el.clientWidth || 520)), H = 200, pl = 34, pb = 26, pt = 10;
    const keys = []; for (let i = days - 1; i >= 0; i--) keys.push(u.addDays(u.dayKey(), -i));
    const data = keys.map((k) => ({ k, v: S.daySkillSeconds(k) }));
    const maxMin = Math.max(goalMin * 1.2, ...data.map((d) => Object.values(d.v).reduce((a, b) => a + b, 0) / 60));
    const y = (m) => H - pb - (m / maxMin) * (H - pb - pt);
    const bw = Math.min(42, ((W - pl) / days) * 0.62);
    let g = "";
    const step = maxMin > 90 ? 30 : maxMin > 40 ? 15 : 10;
    for (let m = 0; m <= maxMin; m += step) g += `<line x1="${pl}" x2="${W}" y1="${y(m)}" y2="${y(m)}" class="grid-line"/><text x="${pl - 6}" y="${y(m) + 4}" text-anchor="end">${m}</text>`;
    g += `<line x1="${pl}" x2="${W}" y1="${y(goalMin)}" y2="${y(goalMin)}" stroke="var(--accent)" stroke-dasharray="5 4" stroke-width="1.5"/>
          <text x="${W}" y="${y(goalMin) - 5}" text-anchor="end" style="fill:var(--accent)">target ${goalMin} mnt</text>`;
    data.forEach((d, i) => {
      const x = pl + ((W - pl) / days) * (i + 0.5) - bw / 2;
      let acc = 0; const total = Object.values(d.v).reduce((a, b) => a + b, 0) / 60;
      const segs = SK.filter((s) => d.v[s.id] > 0);
      segs.forEach((s, j) => {
        const m = d.v[s.id] / 60, y0 = y(acc), y1 = y(acc + m);
        const hgt = Math.max(0, y0 - y1 - (j < segs.length - 1 ? 2 : 0));
        const isTop = j === segs.length - 1;
        g += isTop
          ? `<path d="M${x},${y0} V${y1 + Math.min(4, hgt)} Q${x},${y1} ${x + 4},${y1} H${x + bw - 4} Q${x + bw},${y1} ${x + bw},${y1 + Math.min(4, hgt)} V${y0} Z" fill="${col(s.id)}"/>`
          : `<rect x="${x}" y="${y0 - hgt}" width="${bw}" height="${hgt}" fill="${col(s.id)}"/>`;
        acc += m;
      });
      const tipTxt = `<b>${u.fmtDay(d.k, true)}</b><br>${SK.map((s) => d.v[s.id] > 0 ? `${s.icon} ${s.name}: ${Math.round(d.v[s.id] / 60)} mnt` : "").filter(Boolean).join("<br>") || "Belum ada aktivitas"}<br>Total: <b>${Math.round(total)} mnt</b>`;
      g += `<rect x="${x - 6}" y="${pt}" width="${bw + 12}" height="${H - pb - pt}" fill="transparent" data-tip="${u.esc(tipTxt)}"/>`;
      const dd = u.parseDay(d.k);
      const every = Math.max(1, Math.ceil((days * 24) / (W - pl)));
      if (days <= 7 || i % every === (days - 1) % every)
        g += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" ${d.k === u.dayKey() ? 'style="font-weight:700;fill:var(--text)"' : ""}>${days <= 7 ? u.HARI[dd.getDay()].slice(0, 3) : dd.getDate()}</text>`;
    });
    g += `<line x1="${pl}" x2="${W}" y1="${H - pb}" y2="${H - pb}" class="axis"/>`;
    el.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>` + legend();
    bindTips(el);
  }
  function legend() { return `<div class="legend" style="margin-top:8px">${SK.map((s) => `<span><i style="background:${col(s.id)}"></i>${s.name}</span>`).join("")}</div>`; }

  /* ---------- batang horizontal total per skill ---------- */
  function skillBars(el, secs) {
    const max = Math.max(1, ...Object.values(secs));
    el.innerHTML = SK.map((s) => `<div class="row" style="gap:8px;margin:6px 0" data-tip="${s.name}: ${u.fmtMin(secs[s.id] || 0)}">
      <span style="width:104px;font-size:.85rem">${s.icon} ${s.name}</span>
      <div style="flex:1;height:14px;background:var(--surface-2);border-radius:4px;overflow:hidden">
        <div style="height:100%;width:${((secs[s.id] || 0) / max) * 100}%;background:${col(s.id)};border-radius:0 4px 4px 0"></div></div>
      <span class="small muted" style="width:76px;text-align:right">${u.fmtMin(secs[s.id] || 0)}</span></div>`).join("");
    bindTips(el);
  }

  /* ---------- garis pertumbuhan kosakata ---------- */
  function vocabLine(el, { days = 30 } = {}) {
    const S = App.store.state, W = Math.max(300, Math.round(el.clientWidth || 520)), H = 170, pl = 34, pb = 24, pt = 12;
    const keys = []; for (let i = days - 1; i >= 0; i--) keys.push(u.addDays(u.dayKey(), -i));
    const added = Object.values(S.srs).map((c) => c.added).sort();
    const pts = keys.map((k) => ({ k, v: added.filter((a) => a <= k).length }));
    const max = Math.max(10, ...pts.map((p) => p.v), 1);
    const x = (i) => pl + (i / (days - 1)) * (W - pl - 8), y = (v) => H - pb - (v / max) * (H - pb - pt);
    let g = "";
    const step = max > 200 ? 100 : max > 80 ? 50 : max > 30 ? 20 : 5;
    for (let v = 0; v <= max; v += step) g += `<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="grid-line"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    const d = pts.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.v)}`).join(" ");
    g += `<path d="${d} L${x(days - 1)},${y(0)} L${x(0)},${y(0)} Z" fill="var(--s-vocab)" fill-opacity=".1"/>`;
    g += `<path d="${d}" fill="none" stroke="var(--s-vocab)" stroke-width="2" stroke-linejoin="round"/>`;
    const last = pts[pts.length - 1];
    g += `<circle cx="${x(days - 1)}" cy="${y(last.v)}" r="4.5" fill="var(--s-vocab)" stroke="var(--surface)" stroke-width="2"/>`;
    g += `<text x="${x(days - 1) - 8}" y="${y(last.v) - 9}" text-anchor="end" style="font-weight:700;fill:var(--text)">${last.v} kata</text>`;
    pts.forEach((p, i) => { g += `<rect x="${x(i) - (W / days) / 2}" y="${pt}" width="${W / days}" height="${H - pb - pt}" fill="transparent" data-tip="${u.fmtDay(p.k)}: <b>${p.v}</b> kata di SRS"/>`; });
    [0, Math.floor(days / 2), days - 1].forEach((i) => { g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${u.fmtDay(keys[i])}</text>`; });
    g += `<line x1="${pl}" x2="${W}" y1="${H - pb}" y2="${H - pb}" class="axis"/>`;
    el.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
    bindTips(el);
  }

  /* ---------- kontur nada (skala Chao) ---------- */
  function toneContour(chao, { w = 90, h = 70, cls = "t1", sw = 4 } = {}) {
    const x = (i) => 10 + (i / (chao.length - 1)) * (w - 20), y = (v) => h - 8 - ((v - 1) / 4) * (h - 16);
    let d;
    if (chao.length === 3) d = `M${x(0)},${y(chao[0])} Q${x(1)},${y(chao[1]) + 14} ${x(2)},${y(chao[2])}`;
    else d = `M${x(0)},${y(chao[0])} L${x(1)},${y(chao[1])}`;
    let grid = ""; for (let v = 1; v <= 5; v++) grid += `<line x1="6" x2="${w - 6}" y1="${y(v)}" y2="${y(v)}" class="grid-line"/>`;
    return `<svg class="chart" viewBox="0 0 ${w} ${h}" style="max-width:${w * 1.4}px;margin:auto">${grid}<path d="${d}" fill="none" stroke="var(--${cls})" stroke-width="${sw}" stroke-linecap="round"/></svg>`;
  }

  return { ring, radar, heatmap, stackedDays, skillBars, vocabLine, toneContour, bindTips, legend };
})();
