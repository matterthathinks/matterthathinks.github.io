/* Quants Mock — Mixed Timed Test pulling live from all 5 chapters
 * Pulls live from all 6 Quant chapters (incl. Data Interpretation).
 */
(function () {
  const THEME_KEY = "quants.theme";
  const FALLBACK_THEME_KEY = "english.theme";
  const SCALE_KEY = "quants.scale";
  const STORE_KEY = "quantsMock.v1";
  const SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';

  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = sec => { const s = Math.max(0, Math.floor(sec || 0)), m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const normTita = v => String(v ?? "").trim().replace(/,/g, "").replace(/\s+/g, "").toLowerCase();

  function toast(msg) {
    let w = document.getElementById("toasts");
    if (!w) { w = document.createElement("div"); w.id = "toasts"; w.className = "toast-wrap"; document.body.appendChild(w); }
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .25s"; setTimeout(() => el.remove(), 260); }, 1800);
  }
  function getTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY) || localStorage.getItem(FALLBACK_THEME_KEY);
      if (t === "dark" || t === "light") return t;
    } catch (e) {}
    return "light";
  }
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = document.getElementById("btnTheme");
    if (b) b.innerHTML = t === "dark" ? SUN : MOON;
  }
  try {
    const s = localStorage.getItem(SCALE_KEY) || localStorage.getItem("english.scale");
    if (s === "sm" || s === "md" || s === "lg") document.documentElement.dataset.scale = s;
  } catch (e) {}

  let store = { examHistory: [] };
  try { const r = localStorage.getItem(STORE_KEY); if (r) store = { examHistory: [], ...JSON.parse(r) }; } catch (e) {}
  const saveStore = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };

  const pools = {
    arithmetic: window.ARITHMETIC_QUESTIONS || [],
    algebra: window.ALGEBRA_QUESTIONS || [],
    geometry: window.GEOMETRY_QUESTIONS || [],
    numberSystem: window.NUMBER_SYSTEM_QUESTIONS || [],
    modernMaths: window.MODERN_MATHS_QUESTIONS || [],
    dataInterpretation: window.DI_QUESTIONS || []
  };
  const totalPool = Object.values(pools).reduce((s, a) => s + a.length, 0);
  let ses = null, paused = false;

  document.getElementById("app").innerHTML = `
    <header class="top">
      <div class="top-left"><a class="icon-btn" href="index.html" title="Back to Quants" aria-label="Back to Quants" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></a><a class="icon-btn" href="../" title="OpenPrep" aria-label="OpenPrep Home" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg></a><a class="brand" href="index.html">Quants</a></div>
      <div class="top-center"></div>
      <div class="top-right"><button class="icon-btn round" id="btnTheme" aria-label="Toggle theme"></button></div>
    </header>

    <main class="page">
      <section id="setupView">
        <div class="book-intro">
          <h1>Mock Tests</h1>
          <p id="poolSub">${totalPool ? `Mixed timed tests across ${totalPool} questions from all six chapters` : "Timed mixed Quant tests pulled live from all six chapters"}</p>
        </div>

        ${totalPool === 0 ? `
          <div class="wt-card">
            <h2>Question bank ready for CAT 2025 QA</h2>
            <p class="wt-sub">All formulas, tricks, and worked lessons are live inside the chapter sessions. Reload once question files finish loading to start a timed Quant mock.</p>
            <div class="wt-row">
              <a class="btn btn-primary" href="arithmetic/index.html">Open Arithmetic</a>
              <a class="btn" href="index.html">Back to overview</a>
            </div>
          </div>
        ` : `
          <div class="preset-grid">
            <button class="preset" data-n="10" data-s="90"><strong>10 questions</strong><span>15 min · mixed sprint</span></button>
            <button class="preset" data-n="22" data-s="109"><strong>22 questions (CAT QA)</strong><span>40 min · CAT pattern</span></button>
            <button class="preset" data-n="30" data-s="90"><strong>30 questions</strong><span>45 min · mixed drill</span></button>
            <button class="preset" data-n="${Math.min(totalPool, 50)}" data-s="90"><strong>${Math.min(totalPool, 50)} questions</strong><span>Full mixed set</span></button>
          </div>
          <details class="chapter">
            <summary>Custom mix</summary>
            <div class="chapter-body">
              <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
                <label class="chk"><input type="checkbox" id="cAr" checked /> Arithmetic (${pools.arithmetic.length})</label>
                <label class="chk"><input type="checkbox" id="cAl" checked /> Algebra (${pools.algebra.length})</label>
                <label class="chk"><input type="checkbox" id="cGe" checked /> Geometry (${pools.geometry.length})</label>
                <label class="chk"><input type="checkbox" id="cNs" checked /> Number System (${pools.numberSystem.length})</label>
                <label class="chk"><input type="checkbox" id="cMm" checked /> Modern Maths (${pools.modernMaths.length})</label>
                <label class="chk"><input type="checkbox" id="cDi" checked /> Data Interpretation (${pools.dataInterpretation.length})</label>
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
                <select id="exN" class="select"><option value="10">10 Qs</option><option value="15" selected>15 Qs</option><option value="22">22 Qs</option><option value="30">30 Qs</option></select>
                <select id="exT" class="select"><option value="60">60s / Q</option><option value="90" selected>90s / Q</option><option value="110">110s / Q</option><option value="0">Untimed</option></select>
              </div>
              <button class="btn btn-primary" id="btnStartCustom">Start</button>
            </div>
          </details>
        `}

        <div class="hub-divider">Single-chapter study</div>
        <div class="solo-links">
          <a href="arithmetic/index.html">Arithmetic →</a>
          <a href="algebra/index.html">Algebra →</a>
          <a href="geometry/index.html">Geometry →</a>
          <a href="number-system/index.html">Number System →</a>
          <a href="modern-maths/index.html">Modern Maths →</a>
          <a href="data-interpretation/index.html">Data Interpretation →</a>
        </div>

        <div style="margin-top:24px;">
          <button class="btn btn-sm btn-quiet" id="btnHist">Past mocks (${store.examHistory.length})</button>
        </div>
      </section>

      <section id="examView" style="display:none;">
        <div class="util-bar">
          <div class="util-left"><span class="util-pos" id="ePos"></span><span class="util-topic" id="eTopic"></span></div>
          <div class="util-right">
            <button class="timer-chip" id="eTimer">00:00</button>
            <button class="text-btn active" id="eSubmitTop">Submit</button>
          </div>
        </div>
        <div class="thin-bar"><div class="ok" id="eBar"></div></div>
        <div class="card"><div id="eBody"></div></div>
        <div class="q-nav">
          <div class="nav-pair"><button class="btn" id="eClear">Clear</button></div>
          <div class="nav-pair"><button class="btn" id="ePrev">Previous</button><button class="btn btn-primary" id="eNext">Next</button></div>
        </div>
      </section>

      <section id="resultView" style="display:none;"></section>
    </main>

    <div class="modal-bg" id="histModal"><div class="modal">
      <div class="modal-head"><h2>Past mocks</h2><button class="btn btn-sm btn-quiet" id="histClose">Close</button></div>
      <div class="modal-body" id="histBody"></div>
    </div></div>
  `;

  applyTheme(getTheme());
  document.getElementById("btnTheme").onclick = () => {
    const nx = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nx); try { localStorage.setItem(THEME_KEY, nx); } catch (e) {}
  };
  document.getElementById("histClose").onclick = () => document.getElementById("histModal").classList.remove("open");
  document.getElementById("btnHist").onclick = () => {
    const hb = document.getElementById("histBody");
    hb.innerHTML = store.examHistory.length
      ? store.examHistory.slice().reverse().map(x => `<div class="m-row"><div><strong>${esc(x.scope)}</strong><div class="m-sub">${esc(x.date)}</div></div><div style="font-variant-numeric:tabular-nums;"><strong>${x.score}</strong> · ${x.acc}%</div></div>`).join("")
      : `<p class="m-sub">No completed mocks yet.</p>`;
    document.getElementById("histModal").classList.add("open");
  };

  function isCorrect(q, val) {
    if (val === undefined || val === null || val === "") return false;
    if (q.type === "tita") return normTita(val) === normTita(q.answerText ?? q.answer);
    return Number(val) === Number(q.answer);
  }

  let mockHistGuard = false;
  function pushMockState(v, replace) {
    if (mockHistGuard) return;
    try {
      const st = { mttPillarMock: 1, view: v };
      if (replace) history.replaceState(st, "", window.location.href);
      else if (!history.state || history.state.view !== v) history.pushState(st, "", window.location.href);
    } catch (e) {}
  }
  window.addEventListener("popstate", e => {
    const v = (e.state && e.state.mttPillarMock && e.state.view) || "setup";
    mockHistGuard = true;
    if (v === "setup") {
      document.getElementById("examView").style.display = "none";
      document.getElementById("resultView").style.display = "none";
      document.getElementById("setupView").style.display = "";
      ses = null;
    }
    mockHistGuard = false;
  });
  pushMockState("setup", true);

  function startMock(qs, secPerQ, scope) {
    if (!qs.length) return toast("No questions selected");
    ses = { qs, ans: {}, idx: 0, left: secPerQ ? qs.length * secPerQ : 0, untimed: !secPerQ, scope };
    document.getElementById("setupView").style.display = "none";
    document.getElementById("resultView").style.display = "none";
    document.getElementById("examView").style.display = "";
    pushMockState("exam");
    renderExam();
  }

  function renderExam() {
    const q = ses.qs[ses.idx];
    document.getElementById("ePos").textContent = `${ses.idx + 1} / ${ses.qs.length}`;
    document.getElementById("eTopic").textContent = q.topic;
    document.getElementById("eBar").style.width = `${(Object.keys(ses.ans).length / ses.qs.length) * 100}%`;
    document.getElementById("eTimer").textContent = ses.untimed ? "Untimed" : fmt(ses.left);
    const val = ses.ans[q.id];
    const body = q.type === "tita"
      ? `<div class="tita-row"><input id="eTita" class="tita-input" placeholder="Type exact numeric answer" value="${val !== undefined ? esc(val) : ""}" /></div>`
      : `<div class="options">${q.options.map((o, i) => `<div class="opt-row"><button type="button" class="opt-btn ${Number(val) === i ? "selected" : ""}" data-eo="${i}"><span class="opt-key">${"ABCDE"[i]}</span><span class="opt-txt math-expr">${o}</span></button></div>`).join("")}</div>`;
    document.getElementById("eBody").innerHTML = `<div class="q-prompt math-expr">${q.prompt}</div>${body}`;
    document.querySelectorAll("[data-eo]").forEach(b => b.onclick = () => { ses.ans[q.id] = Number(b.dataset.eo); renderExam(); });
    const et = document.getElementById("eTita");
    if (et) et.oninput = () => { if (et.value.trim()) ses.ans[q.id] = et.value.trim(); else delete ses.ans[q.id]; };
  }

  function finishMock() {
    let ok = 0, wrong = 0, score = 0;
    ses.qs.forEach(q => {
      const a = ses.ans[q.id];
      if (a === undefined) return;
      if (isCorrect(q, a)) { ok++; score += 3; }
      else { wrong++; if (q.type !== "tita") score -= 1; }
    });
    const att = ok + wrong, acc = att ? Math.round((ok / att) * 100) : 0;
    store.examHistory.push({ date: new Date().toLocaleDateString(), scope: ses.scope, score, acc, ok, wrong, total: ses.qs.length });
    saveStore();
    document.getElementById("examView").style.display = "none";
    const rv = document.getElementById("resultView");
    rv.style.display = "";
    rv.innerHTML = `<div class="wt-card">
      <p class="eyebrow">${esc(ses.scope)}</p>
      <h1 style="font-family:var(--serif); margin:6px 0 8px;">Score: ${score} / ${ses.qs.length * 3}</h1>
      <p class="wt-sub">${ok} right · ${wrong} wrong · ${ses.qs.length - att} skipped · ${acc}% accuracy</p>
      <div class="wt-row" style="margin-top:14px;">
        <button class="btn btn-primary" id="rAgain">New mock</button>
        <button class="btn" id="rShare">Share score</button>
        <a class="btn" href="index.html">Back to Quants</a>
      </div>
    </div>
    <div class="mtt-sub-card">
      <div class="sub-top">
        <div>
          <h3>Enjoyed this drill?</h3>
          <p>Get weekly essays on economics, policy &amp; structured thinking from <em>Matter That Thinks</em>.</p>
        </div>
        <a class="btn btn-sm btn-primary" href="https://matterthathinks.substack.com/subscribe?utm_source=mtt_quants&utm_medium=mock_results" target="_blank" rel="noopener">Subscribe ↗</a>
      </div>
      <iframe class="mtt-sub-embed" src="https://matterthathinks.substack.com/embed" title="Subscribe to Matter That Thinks on Substack" frameborder="0" scrolling="no" loading="lazy"></iframe>
    </div>`;
    const rShare = document.getElementById("rShare");
    if (rShare) rShare.onclick = () => {
      const txt = `I just scored ${score} / ${ses.qs.length * 3} (${acc}% accuracy) on ${ses.scope} (Quants) on Matter That Thinks — free prep hub: https://matterthathinks.github.io/quants/`;
      const done = () => { rShare.textContent = "Copied!"; setTimeout(() => { rShare.textContent = "Share score"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(done);
      else done();
    };
    document.getElementById("rAgain").onclick = () => {
      if (history.state && history.state.mttPillarMock && history.state.view !== "setup") history.back();
      else { rv.style.display = "none"; document.getElementById("setupView").style.display = ""; ses = null; pushMockState("setup", true); }
    };
  }

  document.querySelectorAll("[data-n]").forEach(b => b.onclick = () => {
    const all = [].concat(pools.arithmetic, pools.algebra, pools.geometry, pools.numberSystem, pools.modernMaths, pools.dataInterpretation);
    startMock(shuffle(all).slice(0, Number(b.dataset.n)), Number(b.dataset.s), `Mixed ${b.dataset.n}Q`);
  });
  const bc = document.getElementById("btnStartCustom");
  if (bc) bc.onclick = () => {
    let pick = [];
    if (document.getElementById("cAr").checked) pick = pick.concat(pools.arithmetic);
    if (document.getElementById("cAl").checked) pick = pick.concat(pools.algebra);
    if (document.getElementById("cGe").checked) pick = pick.concat(pools.geometry);
    if (document.getElementById("cNs").checked) pick = pick.concat(pools.numberSystem);
    if (document.getElementById("cMm").checked) pick = pick.concat(pools.modernMaths);
    if (document.getElementById("cDi") && document.getElementById("cDi").checked) pick = pick.concat(pools.dataInterpretation);
    const n = Number(document.getElementById("exN").value);
    const t = Number(document.getElementById("exT").value);
    startMock(shuffle(pick).slice(0, n), t, `Custom ${Math.min(n, pick.length)}Q`);
  };
  document.getElementById("eClear").onclick = () => { const q = ses.qs[ses.idx]; delete ses.ans[q.id]; renderExam(); };
  document.getElementById("ePrev").onclick = () => { if (ses.idx > 0) { ses.idx--; renderExam(); } };
  document.getElementById("eNext").onclick = () => { if (ses.idx < ses.qs.length - 1) { ses.idx++; renderExam(); } };
  document.getElementById("eTimer").onclick = () => { paused = !paused; };
  document.getElementById("eSubmitTop").onclick = finishMock;
  setInterval(() => {
    if (!ses || ses.untimed || paused) return;
    if (ses.left > 0) { ses.left--; document.getElementById("eTimer").textContent = fmt(ses.left); }
    else finishMock();
  }, 1000);

  // URL auto-launch from unified Quants hub
  const _qp = new URLSearchParams(window.location.search);
  if (_qp.get("history") === "1") {
    document.getElementById("btnHist").click();
  } else if (_qp.get("autostart") === "1") {
    const reqPools = (_qp.get("pools") || "ar,al,ge,ns,mm,di").split(",").map(s => s.trim());
    let pick = [];
    if (reqPools.includes("ar")) pick = pick.concat(pools.arithmetic);
    if (reqPools.includes("al")) pick = pick.concat(pools.algebra);
    if (reqPools.includes("ge")) pick = pick.concat(pools.geometry);
    if (reqPools.includes("ns")) pick = pick.concat(pools.numberSystem);
    if (reqPools.includes("mm")) pick = pick.concat(pools.modernMaths);
    if (reqPools.includes("di")) pick = pick.concat(pools.dataInterpretation);
    const n = Number(_qp.get("n") || 22);
    const t = _qp.has("s") ? Number(_qp.get("s")) : 90;
    const chosen = shuffle(pick).slice(0, Math.min(n, pick.length));
    if (chosen.length) startMock(chosen, t, `Mixed ${chosen.length}Q`);
  }
})();
