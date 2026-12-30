/* GK & Computer Aptitude Mock — Mixed Timed Concept Sprint across all 4 chapters */
(function () {
  const THEME_KEY = "gk.theme";
  const FALLBACK_THEME_KEY = "english.theme";
  const SCALE_KEY = "gk.scale";
  const STORE_KEY = "gkMock.v1";
  const SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';

  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = sec => { const s = Math.max(0, Math.floor(sec || 0)), m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function toast(msg) {
    let w = document.getElementById("toasts");
    if (!w) { w = document.createElement("div"); w.id = "toasts"; w.className = "toast-wrap"; document.body.appendChild(w); }
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .25s"; setTimeout(() => el.remove(), 260); }, 1800);
  }
  function getTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY) || localStorage.getItem(FALLBACK_THEME_KEY) || localStorage.getItem("reasoning.theme") || localStorage.getItem("quants.theme");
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
    const s = localStorage.getItem(SCALE_KEY) || localStorage.getItem("english.scale") || localStorage.getItem("reasoning.scale");
    if (s === "sm" || s === "md" || s === "lg") document.documentElement.dataset.scale = s;
  } catch (e) {}

  let store = { examHistory: [] };
  try { const r = localStorage.getItem(STORE_KEY); if (r) store = { examHistory: [], ...JSON.parse(r) }; } catch (e) {}
  const saveStore = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };

  const pools = {
    banking: window.BANKING_ECONOMY_QUESTIONS || [],
    current: window.CURRENT_SCHEMES_QUESTIONS || [],
    staticGk: window.STATIC_XAT_QUESTIONS || [],
    computer: window.COMPUTER_APTITUDE_QUESTIONS || []
  };
  const totalPool = Object.values(pools).reduce((s, a) => s + a.length, 0);
  let ses = null, paused = false;

  document.getElementById("app").innerHTML = `
    <header class="top">
      <div class="top-left"><a class="icon-btn" href="index.html" title="Back to GA &amp; GK" aria-label="Back to GA &amp; GK" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></a><a class="icon-btn" href="../" title="OpenPrep" aria-label="OpenPrep Home" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg></a><a class="brand" href="index.html">GA &amp; GK</a></div>
      <div class="top-center"></div>
      <div class="top-right"><button class="icon-btn round" id="btnTheme" aria-label="Toggle theme"></button></div>
    </header>

    <main class="page">
      <section id="setupView">
        <div class="book-intro">
          <h1>Concept Sprint</h1>
          <p>Timed checks across ${totalPool} offline GA, Static GK &amp; Computer Aptitude drill &amp; PYQ questions — or launch the full 313-Q exam PYQ pool below.</p>
        </div>

        <div class="preset-grid">
          <button class="preset" data-n="10" data-s="30"><strong>10 questions</strong><span>5 min · rapid recall</span></button>
          <button class="preset" data-n="20" data-s="30"><strong>20 questions</strong><span>10 min · mixed sprint</span></button>
          <button class="preset" data-n="${totalPool}" data-s="35"><strong>All ${totalPool} questions</strong><span>Full concept deck</span></button>
          <a class="preset" href="../mock-tests/topic-drill.html?pillar=ga" style="border-color:var(--accent);background:var(--accent-soft);"><strong>313 Exam PYQs →</strong><span>CAT, XAT, SBI &amp; RBI live pool</span></a>
        </div>

        <details class="chapter">
          <summary>Custom mix</summary>
          <div class="chapter-body">
            <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
              <label class="chk"><input type="checkbox" id="cBe" checked /> Banking &amp; Economy (${pools.banking.length})</label>
              <label class="chk"><input type="checkbox" id="cCs" checked /> Current &amp; Schemes (${pools.current.length})</label>
              <label class="chk"><input type="checkbox" id="cSx" checked /> Static &amp; XAT (${pools.staticGk.length})</label>
              <label class="chk"><input type="checkbox" id="cCa" checked /> Computer Aptitude (${pools.computer.length})</label>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
              <select id="exN" class="select"><option value="10">10 Qs</option><option value="20" selected>20 Qs</option><option value="30">30 Qs</option><option value="60">All</option></select>
              <select id="exT" class="select"><option value="20">20s / Q</option><option value="30" selected>30s / Q</option><option value="45">45s / Q</option><option value="0">Untimed</option></select>
            </div>
            <button class="btn btn-primary" id="btnStartCustom">Start</button>
          </div>
        </details>

        <div class="hub-divider">Single-chapter study</div>
        <div class="solo-links">
          <a href="banking-economy/index.html">Banking &amp; Economy →</a>
          <a href="current-schemes/index.html">Current &amp; Schemes →</a>
          <a href="static-xat/index.html">Static GK &amp; XAT →</a>
          <a href="computer-aptitude/index.html">Computer Aptitude →</a>
        </div>

        <div style="margin-top:24px;">
          <button class="btn btn-sm btn-quiet" id="btnHist">Past sprints (${store.examHistory.length})</button>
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
      <div class="modal-head"><h2>Past sprints</h2><button class="btn btn-sm btn-quiet" id="histClose">Close</button></div>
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
      : `<p class="m-sub">No completed sprints yet.</p>`;
    document.getElementById("histModal").classList.add("open");
  };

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
    const body = `<div class="options">${q.options.map((o, i) => `<div class="opt-row"><button type="button" class="opt-btn ${Number(val) === i ? "selected" : ""}" data-eo="${i}"><span class="opt-key">${"ABCDE"[i]}</span><span class="opt-txt">${o}</span></button></div>`).join("")}</div>`;
    document.getElementById("eBody").innerHTML = `<div class="q-prompt">${q.prompt}</div>${body}`;
    document.querySelectorAll("[data-eo]").forEach(b => b.onclick = () => { ses.ans[q.id] = Number(b.dataset.eo); renderExam(); });
  }
  function finishMock() {
    let ok = 0, wrong = 0, score = 0;
    ses.qs.forEach(q => {
      const a = ses.ans[q.id];
      if (a === undefined) return;
      if (Number(a) === Number(q.answer)) { ok++; score += 1; }
      else { wrong++; score = +(score - 0.25).toFixed(2); }
    });
    const att = ok + wrong, acc = att ? Math.round((ok / att) * 100) : 0;
    store.examHistory.push({ date: new Date().toLocaleDateString(), scope: ses.scope, score, acc, ok, wrong, total: ses.qs.length });
    saveStore();
    document.getElementById("examView").style.display = "none";
    const rv = document.getElementById("resultView");
    rv.style.display = "";
    rv.innerHTML = `<div class="wt-card">
      <p class="eyebrow">${esc(ses.scope)}</p>
      <h1 style="font-family:var(--serif); margin:6px 0 8px;">Score: ${score} / ${ses.qs.length}</h1>
      <p class="wt-sub">${ok} right · ${wrong} wrong · ${ses.qs.length - att} skipped · ${acc}% accuracy</p>
      <div class="wt-row" style="margin-top:14px;">
        <button class="btn btn-primary" id="rAgain">New sprint</button>
        <button class="btn" id="rShare">Share score</button>
        <a class="btn" href="../mock-tests/topic-drill.html?pillar=ga">Drill 543 PYQs →</a>
      </div>
    </div>
    <div class="mtt-sub-card">
      <div class="sub-top">
        <div>
          <h3>Enjoyed this sprint?</h3>
          <p>Get weekly essays on economics, policy &amp; structured thinking from <em>Matter That Thinks</em>.</p>
        </div>
        <a class="btn btn-sm btn-primary" href="https://matterthathinks.substack.com/subscribe?utm_source=mtt_gk&utm_medium=mock_results" target="_blank" rel="noopener">Subscribe ↗</a>
      </div>
      <iframe class="mtt-sub-embed" src="https://matterthathinks.substack.com/embed" title="Subscribe to Matter That Thinks on Substack" frameborder="0" scrolling="no" loading="lazy"></iframe>
    </div>`;
    const rShare = document.getElementById("rShare");
    if (rShare) rShare.onclick = () => {
      const txt = `I just scored ${score} / ${ses.qs.length} (${acc}% accuracy) on ${ses.scope} (GA, GK & Computer) on Matter That Thinks — free prep hub: https://matterthathinks.github.io/gk/`;
      const done = () => { rShare.textContent = "Copied!"; setTimeout(() => { rShare.textContent = "Share score"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(done);
      else done();
    };
    document.getElementById("rAgain").onclick = () => {
      if (history.state && history.state.mttPillarMock && history.state.view !== "setup") history.back();
      else { rv.style.display = "none"; document.getElementById("setupView").style.display = ""; ses = null; pushMockState("setup", true); }
    };
  }

  document.querySelectorAll("button[data-n]").forEach(b => b.onclick = () => {
    const all = [].concat(pools.banking, pools.current, pools.staticGk, pools.computer);
    startMock(shuffle(all).slice(0, Number(b.dataset.n)), Number(b.dataset.s), `Mixed ${b.dataset.n}Q`);
  });
  document.getElementById("btnStartCustom").onclick = () => {
    let pick = [];
    if (document.getElementById("cBe").checked) pick = pick.concat(pools.banking);
    if (document.getElementById("cCs").checked) pick = pick.concat(pools.current);
    if (document.getElementById("cSx").checked) pick = pick.concat(pools.staticGk);
    if (document.getElementById("cCa").checked) pick = pick.concat(pools.computer);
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

  // URL auto-launch from unified GA & GK hub
  const _qp = new URLSearchParams(window.location.search);
  if (_qp.get("history") === "1") {
    document.getElementById("btnHist").click();
  } else if (_qp.get("autostart") === "1") {
    const reqPools = (_qp.get("pools") || "be,cs,sx,ca").split(",").map(s => s.trim());
    let pick = [];
    if (reqPools.includes("be")) pick = pick.concat(pools.banking);
    if (reqPools.includes("cs")) pick = pick.concat(pools.current);
    if (reqPools.includes("sx")) pick = pick.concat(pools.staticGk);
    if (reqPools.includes("ca")) pick = pick.concat(pools.computer);
    const n = Number(_qp.get("n") || 20);
    const t = _qp.has("s") ? Number(_qp.get("s")) : 30;
    const chosen = shuffle(pick).slice(0, Math.min(n, pick.length));
    if (chosen.length) startMock(chosen, t, `Mixed ${chosen.length}Q`);
  }
})();
