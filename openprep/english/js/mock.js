/* English Mock — Mixed TCS iON Simulator pulling live from all 4 standalone sites */
(function () {
  const THEME_KEY = "english.theme";
  const SCALE_KEY = "english.scale";
  const STORE_KEY = "englishMock.v1";
  const SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';

  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = sec => { const s = Math.max(0, Math.floor(sec || 0)), m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isPyq = q => !!(q.source && /SNAP\s*(202\d|Mock)|Official SNAP/i.test(q.source));

  function toast(msg) {
    let w = document.getElementById("toasts");
    if (!w) { w = document.createElement("div"); w.id = "toasts"; w.className = "toast-wrap"; document.body.appendChild(w); }
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .25s"; setTimeout(() => el.remove(), 260); }, 1800);
  }
  function getTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY) || localStorage.getItem("wordTrainer.theme");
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
    const s = localStorage.getItem(SCALE_KEY);
    if (s === "sm" || s === "md" || s === "lg") document.documentElement.dataset.scale = s;
  } catch (e) {}
  window.addEventListener("storage", e => {
    if (e.key === THEME_KEY || e.key === "wordTrainer.theme") applyTheme(getTheme());
    else if (e.key === SCALE_KEY) {
      try {
        const s = localStorage.getItem(SCALE_KEY);
        if (s === "sm" || s === "md" || s === "lg") document.documentElement.dataset.scale = s;
      } catch (err) {}
    }
  });

  let store = { examHistory: [] };
  try {
    const raw = localStorage.getItem(STORE_KEY) || localStorage.getItem("varc_hub_exam");
    if (raw) store = { examHistory: [], ...JSON.parse(raw) };
  } catch (e) {}
  const saveStore = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };

  const pools = {
    grammar: window.GRAMMAR_QUESTIONS || [],
    idioms: window.IDIOMS_QUESTIONS || [],
    reading: window.READING_QUESTIONS || []
  };
  let wordQs = [];
  const loaded = {};
  window.addSession = (n, d) => { loaded[n] = d; };

  function buildWordQs() {
    const all = [];
    Object.entries(loaded).forEach(([n, s]) => (s.words || []).forEach(w => all.push({ ...w, session: n })));
    if (all.length < 4) return [];
    return all.map((w, i) => {
      const opts = shuffle([w, ...shuffle(all.filter(x => x.word !== w.word && x.meaning !== w.meaning)).slice(0, 3)]);
      return {
        id: 10000 + i, topic: `Words · S${w.session}`, source: "Vocabulary",
        prompt: `Choose the meaning of <strong>${esc(w.word)}</strong>:`,
        options: opts.map(o => o.meaning), answer: opts.findIndex(o => o.word === w.word),
        explanation: `${w.word}: ${w.meaning}. ${(w.example || "").replace(/\[|\]/g, "")}`,
        hook: w.roots?.length ? `Roots: ${w.roots.join(", ")}` : ""
      };
    });
  }

  let ses = null, paused = false, optCache = {}, elim = {}, palTab = "all";

  document.getElementById("app").innerHTML = `
    <header class="top">
      <div class="top-left">
        <a class="icon-btn" href="index.html" title="Back to English" aria-label="Back to English" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></a>
        <a class="icon-btn" href="../" title="OpenPrep" aria-label="OpenPrep Home" style="width:32px;height:32px;"><svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg></a>
        <a class="brand" href="index.html">English</a>
      </div>
      <div class="top-center"></div>
      <div class="top-right">
        <button class="icon-btn round" id="btnTheme" aria-label="Toggle theme"></button>
      </div>
    </header>

    <main class="page">
      <section id="setupView">
        <div class="book-intro">
          <h1>Mock Tests</h1>
          <p id="poolSub">Mixed timed tests from all four sites</p>
        </div>

        <div class="preset-grid">
          <button class="preset" data-p="q15"><strong>15 questions</strong><span>11 min · mixed</span></button>
          <button class="preset" data-p="q25"><strong>25 questions</strong><span>18 min · mixed</span></button>
          <button class="preset" data-p="q40"><strong>40 questions</strong><span>30 min · mixed</span></button>
          <button class="preset" data-p="q60"><strong>60 questions</strong><span>45 min · mixed</span></button>
        </div>

        <details class="chapter" id="customWrap">
          <summary>Custom mix</summary>
          <div class="chapter-body">
            <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
              <label class="chk"><input type="checkbox" id="cG" checked /> Grammar (${pools.grammar.length})</label>
              <label class="chk"><input type="checkbox" id="cI" checked /> Idioms (${pools.idioms.length})</label>
              <label class="chk"><input type="checkbox" id="cR" checked /> Reading (${pools.reading.length})</label>
              <label class="chk"><input type="checkbox" id="cW" checked /> Words (<span id="wCnt">0</span>)</label>
            </div>
            <div id="soloHint" style="display:none; font-size:0.82rem; color:var(--accent); margin-bottom:10px;"></div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
              <select id="exN" class="select"><option value="15" selected>15 Qs</option><option value="25">25 Qs</option><option value="30">30 Qs</option><option value="40">40 Qs</option><option value="60">60 Qs</option></select>
              <select id="exT" class="select"><option value="45" selected>45s / Q</option><option value="40">40s / Q</option><option value="60">60s / Q</option><option value="0">Untimed</option></select>
            </div>
            <button class="btn btn-primary" id="btnStartCustom">Start</button>
          </div>
        </details>

        <div class="hub-divider">Single-subject practice</div>
        <div class="solo-links">
          <a href="vocabulary/index.html">Vocabulary →</a>
          <a href="grammar/index.html">Grammar →</a>
          <a href="idioms/index.html">Idioms &amp; Phrases →</a>
          <a href="reading/index.html">Reading &amp; Logic →</a>
        </div>

        <div style="margin-top:24px;">
          <button class="btn btn-sm btn-quiet" id="btnHist">Past mocks (${store.examHistory.length})</button>
        </div>
      </section>

      <section id="examView" style="display:none;">
        <div class="util-bar">
          <div class="util-left">
            <span class="util-pos" id="ePos"></span>
            <span class="util-topic" id="eTopic"></span>
          </div>
          <div class="util-right">
            <button class="timer-chip" id="eTimer" title="Tap to pause/resume">00:00</button>
            <button class="text-btn" id="ePalBtn">Palette</button>
            <button class="text-btn active" id="eSubmitTop">Submit</button>
          </div>
        </div>
        <div class="thin-bar"><div class="ok" id="eBar"></div></div>

        <div class="card">
          <div class="q-meta">
            <div class="q-meta-tags" id="eMeta"></div>
            <div class="q-meta-actions" id="eScoreChip"></div>
          </div>
          <div id="eBody"></div>
        </div>

        <div class="q-nav">
          <div class="nav-pair">
            <button class="btn btn-mark" id="eMark">Mark for Review &amp; Next</button>
            <button class="btn" id="eClear">Clear Response</button>
          </div>
          <div class="nav-pair">
            <button class="btn" id="ePrev">Previous</button>
            <button class="btn btn-primary" id="eNext">Save &amp; Next</button>
          </div>
        </div>
      </section>
    </main>

    <div class="sheet-backdrop" id="eSheet">
      <div class="sheet">
        <div class="sheet-head"><span>Questions</span><button class="btn btn-sm btn-quiet" id="eClosePal">Close</button></div>
        <div class="seg" style="width:100%; display:grid; grid-template-columns:repeat(4,1fr);">
          <button data-ep="all" class="active">All</button>
          <button data-ep="new">New</button>
          <button data-ep="ans">Done</button>
          <button data-ep="rev">Review</button>
        </div>
        <div class="pal-scroll"><div class="pal-grid" id="eGrid"></div></div>
        <button class="btn btn-primary" id="eSubmit" style="width:100%;">Submit</button>
        <button class="btn" id="eNew" style="display:none; width:100%;">New mock</button>
        <button class="btn btn-sm btn-quiet" id="eExit" style="width:100%;">Exit</button>
        <div class="legend" id="eLegend"></div>
      </div>
    </div>

    <div class="modal-bg" id="repModal"><div class="modal">
      <div class="modal-head"><h2 id="repTitle">Results</h2><button class="btn btn-sm btn-quiet" data-close="repModal">Close</button></div>
      <div class="modal-body" id="repBody"></div>
    </div></div>

    <div class="modal-bg" id="cModal"><div class="modal narrow">
      <div class="modal-head"><h2 id="cTitle">Confirm</h2><button class="btn btn-sm btn-quiet" data-close="cModal">Close</button></div>
      <div class="modal-body">
        <p id="cMsg" style="font-size:0.9rem; color:var(--ink-soft); margin-bottom:16px;"></p>
        <div style="display:flex; justify-content:flex-end; gap:8px;">
          <button class="btn" data-close="cModal">Cancel</button>
          <button class="btn btn-primary" id="cOk">Confirm</button>
        </div>
      </div>
    </div></div>
  `;

  applyTheme(getTheme());
  document.getElementById("btnTheme").onclick = () => {
    const nx = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nx);
    try {
      localStorage.setItem(THEME_KEY, nx);
      localStorage.setItem("wordTrainer.theme", nx);
    } catch (e) {}
  };
  document.querySelectorAll(".modal-bg").forEach(m => m.onclick = e => { if (e.target === m) m.classList.remove("open"); });
  document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => document.getElementById(b.dataset.close).classList.remove("open"));
  document.getElementById("eSheet").onclick = e => { if (e.target.id === "eSheet") e.target.classList.remove("open"); };

  function confirmBox(title, msg, okTxt, fn, danger) {
    document.getElementById("cTitle").textContent = title;
    document.getElementById("cMsg").textContent = msg;
    const b = document.getElementById("cOk"); b.textContent = okTxt; b.className = danger ? "btn btn-danger" : "btn btn-primary";
    b.onclick = () => { document.getElementById("cModal").classList.remove("open"); fn(); };
    document.getElementById("cModal").classList.add("open");
  }

  // Solo redirect hint inside custom mix
  function updateSoloHint() {
    const checks = [
      ["cG", "Grammar", "grammar/index.html"],
      ["cI", "Idioms & Phrases", "idioms/index.html"],
      ["cR", "Reading & Logic", "reading/index.html"],
      ["cW", "Vocabulary", "vocabulary/index.html"]
    ].filter(([id]) => document.getElementById(id).checked);
    const el = document.getElementById("soloHint");
    if (checks.length === 1) {
      el.style.display = "block";
      el.innerHTML = `Practicing only ${checks[0][1]}? <a href="${checks[0][2]}" style="text-decoration:underline;">Open ${checks[0][1]} directly →</a>`;
    } else {
      el.style.display = "none";
    }
  }
  ["cG", "cI", "cR", "cW"].forEach(id => document.getElementById(id).onchange = updateSoloHint);

  // Load Vocabulary words silently from vocabulary/data/
  (async () => {
    const s = document.createElement("script");
    s.src = "vocabulary/data/sessions.js";
    s.onload = async () => {
      const list = typeof SESSION_LIST !== "undefined" ? SESSION_LIST : [];
      await Promise.all(list.map(n => new Promise(done => {
        const sc = document.createElement("script");
        sc.src = `vocabulary/data/session-${String(n).padStart(2, "0")}.js`;
        sc.onload = done; sc.onerror = done; document.body.appendChild(sc);
      })));
      wordQs = buildWordQs();
      document.getElementById("wCnt").textContent = wordQs.length;
      const tot = pools.grammar.length + pools.idioms.length + pools.reading.length + wordQs.length;
      document.getElementById("poolSub").textContent = `${tot} questions pulled live from all four sites`;
    };
    s.onerror = () => { document.getElementById("cW").checked = false; };
    document.body.appendChild(s);
  })();

  let mockHistGuard = false;
  function pushMockState(v, replace) {
    if (mockHistGuard) return;
    try {
      const st = { mttEngMock: 1, view: v };
      if (replace) history.replaceState(st, "", window.location.href);
      else if (!history.state || history.state.view !== v) history.pushState(st, "", window.location.href);
    } catch (e) {}
  }
  window.addEventListener("popstate", e => {
    const v = (e.state && e.state.mttEngMock && e.state.view) || "setup";
    if (v === "setup" && ses) {
      mockHistGuard = true;
      ses = null; render();
      mockHistGuard = false;
    }
  });
  pushMockState("setup", true);

  function start(label, qs, dur) {
    if (!qs.length) return toast("No questions available");
    optCache = {}; elim = {}; paused = false; palTab = "all";
    ses = { label, qs, answers: {}, rev: {}, idx: 0, dur, rem: dur, elapsed: 0, done: false };
    pushMockState("exam");
    render();
  }

  function submit() {
    if (!ses || ses.done) return;
    ses.done = true;
    document.getElementById("eSheet").classList.remove("open");
    let ok = 0, no = 0, sk = 0; const bk = {};
    ses.qs.forEach((q, i) => {
      if (!bk[q.topic]) bk[q.topic] = { t: 0, c: 0 };
      bk[q.topic].t++;
      const a = ses.answers[i];
      if (a === undefined) sk++; else if (a === q.answer) { ok++; bk[q.topic].c++; } else no++;
    });
    const score = Number((ok - no * 0.25).toFixed(2)), acc = (ok + no) ? Math.round((ok / (ok + no)) * 100) : 0;
    store.examHistory.unshift({ date: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }), scopeLabel: ses.label, total: ses.qs.length, correct: ok, wrong: no, unattempted: sk, score, accuracy: acc, elapsed: ses.elapsed });
    store.examHistory = store.examHistory.slice(0, 30); saveStore();
    document.getElementById("btnHist").textContent = `Past mocks (${store.examHistory.length})`;
    render();

    document.getElementById("repTitle").textContent = `${ses.label} · ${score.toFixed(2)} / ${ses.qs.length}`;
    document.getElementById("repBody").innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:14px; font-size:0.86rem; padding-bottom:12px; margin-bottom:10px; border-bottom:1px solid var(--line);">
        <span style="color:var(--ok);">Correct <strong>${ok}</strong></span>
        <span style="color:var(--no);">Wrong <strong>${no}</strong></span>
        <span>Skipped <strong>${sk}</strong></span>
        <span>Accuracy <strong>${acc}%</strong></span>
        <span>Time <strong>${fmt(ses.elapsed)}</strong></span>
      </div>
      ${Object.entries(bk).map(([t, s]) => `<div class="m-row"><span>${esc(t)}</span><span class="m-sub">${s.c} / ${s.t}</span></div>`).join("")}
      <div class="mtt-sub-inline">
        <p><strong>Enjoyed this drill?</strong> Get weekly essays on economics, policy &amp; structured thinking from <em>Matter That Thinks</em>.</p>
        <a class="btn btn-sm btn-primary" href="https://matterthathinks.substack.com/subscribe?utm_source=mtt_english&utm_medium=mock_results" target="_blank" rel="noopener">Subscribe ↗</a>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:16px;">
        <button class="btn" id="rShare">Share score</button>
        <div style="display:flex; gap:8px;">
          <button class="btn" id="rNew">New mock</button>
          <button class="btn btn-primary" data-close="repModal">Review answers</button>
        </div>
      </div>`;
    const rShare = document.getElementById("rShare");
    if (rShare) rShare.onclick = () => {
      const txt = `I just scored ${score.toFixed(2)} / ${ses.qs.length} (${acc}% accuracy) on ${ses.label} (English) on Matter That Thinks — free prep hub: https://matterthathinks.github.io/english/`;
      const done = () => { rShare.textContent = "Copied!"; setTimeout(() => { rShare.textContent = "Share score"; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(done);
      else done();
    };
    document.getElementById("rNew").onclick = () => { document.getElementById("repModal").classList.remove("open"); ses = null; render(); };
    document.getElementById("repModal").classList.add("open");
  }

  function updTime() {
    if (!ses) return;
    const el = document.getElementById("eTimer"); el.className = "timer-chip";
    const s = ses.done ? ses.elapsed : (ses.dur ? ses.rem : ses.elapsed);
    el.textContent = !ses.done && paused ? "Paused" : fmt(s);
    if (!ses.done && ses.dur) { if (s <= 60) el.classList.add("danger"); else if (s <= 180) el.classList.add("warn"); }
  }

  function renderPalette() {
    const grid = document.getElementById("eGrid"), out = [];
    ses.qs.forEach((it, i) => {
      const a = ses.answers[i], r = !!ses.rev[i];
      if (palTab === "new" && a !== undefined) return;
      if (palTab === "ans" && a === undefined) return;
      if (palTab === "rev" && !r) return;
      let cls = "pal-btn";
      if (i === ses.idx) cls += " current";
      if (ses.done) { if (a !== undefined) cls += a === it.answer ? " ok" : " no"; }
      else if (r) cls += " rev";
      else if (a !== undefined) cls += " ans";
      out.push(`<button class="${cls}" data-ej="${i}">${i + 1}</button>`);
    });
    grid.innerHTML = out.length ? out.join("") : `<div style="grid-column:1/-1; text-align:center; padding:18px; color:var(--muted); font-size:0.82rem;">None</div>`;
    grid.querySelectorAll("[data-ej]").forEach(b => b.onclick = () => { ses.idx = Number(b.dataset.ej); document.getElementById("eSheet").classList.remove("open"); render(); });
    document.getElementById("eLegend").innerHTML = ses.done
      ? `<span class="leg"><i class="dot" style="background:var(--ok);"></i>Correct</span><span class="leg"><i class="dot" style="background:var(--no);"></i>Wrong</span>`
      : `<span class="leg"><i class="dot" style="background:var(--accent);"></i>Answered</span><span class="leg"><i class="dot" style="background:var(--rev);"></i>Review</span>`;
  }

  function render() {
    document.getElementById("setupView").style.display = ses ? "none" : "block";
    document.getElementById("examView").style.display = ses ? "block" : "none";
    if (!ses) return;

    const q = ses.qs[ses.idx], ch = ses.answers[ses.idx];
    const doneCnt = Object.keys(ses.answers).length;
    document.getElementById("ePos").textContent = `${ses.idx + 1} / ${ses.qs.length}`;
    document.getElementById("eTopic").textContent = `· ${q.topic}`;
    document.getElementById("eBar").style.width = `${(doneCnt / ses.qs.length) * 100}%`;
    document.getElementById("eMeta").innerHTML = `<span>${esc(q.topic)}</span>`;

    if (ses.done) {
      let c = 0, w = 0; ses.qs.forEach((it, i) => { const a = ses.answers[i]; if (a !== undefined) { if (a === it.answer) c++; else w++; } });
      document.getElementById("eScoreChip").textContent = `Score ${(c - w * 0.25).toFixed(2)}`;
    } else {
      document.getElementById("eScoreChip").textContent = `${doneCnt} answered`;
    }

    if (!optCache[ses.idx]) optCache[ses.idx] = shuffle([0, 1, 2, 3]);
    const order = optCache[ses.idx], letters = ["A", "B", "C", "D"], el = elim[ses.idx] || {};

    document.getElementById("eBody").innerHTML = `
      <div class="q-prompt">${q.prompt}</div>
      <div class="options">${order.map((oi, dp) => {
        let cls = "opt-btn", mk = "";
        if (ses.done) {
          if (oi === q.answer) { cls += " correct"; mk = `<span class="opt-mark">Correct</span>`; }
          else if (oi === ch) { cls += " wrong"; mk = `<span class="opt-mark">Yours</span>`; }
        } else if (oi === ch) cls += " selected";
        else if (el[oi]) cls += " elim";
        return `<div class="opt-row"><button class="${cls}" ${ses.done ? "disabled" : ""} data-eo="${oi}"><span class="opt-key">${letters[dp]}</span><span class="opt-txt">${esc(q.options[oi])}</span>${mk}</button>
          ${!ses.done ? `<button class="strike ${el[oi] ? "active" : ""}" data-ee="${oi}" aria-label="Cross out">×</button>` : ""}</div>`;
      }).join("")}</div>
      ${ses.done ? `<div class="explain ${ch === q.answer ? "ok" : "no"}"><div class="exp-head ${ch === q.answer ? "ok" : "no"}">${ch === undefined ? "Skipped" : ch === q.answer ? "Correct" : "Incorrect"} · Answer: ${letters[order.indexOf(q.answer)]}</div><div class="exp-body">${esc(q.explanation)}</div>${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}</div>` : ""}`;

    document.querySelectorAll("[data-eo]").forEach(b => b.onclick = () => { if (!ses.done) { ses.answers[ses.idx] = Number(b.dataset.eo); render(); } });
    document.querySelectorAll("[data-ee]").forEach(b => b.onclick = () => {
      const oi = Number(b.dataset.ee); if (!elim[ses.idx]) elim[ses.idx] = {};
      if (elim[ses.idx][oi]) delete elim[ses.idx][oi]; else elim[ses.idx][oi] = true; render();
    });

    document.getElementById("eMark").style.display = ses.done ? "none" : "inline-flex";
    document.getElementById("eMark").classList.toggle("active", !!ses.rev[ses.idx]);
    document.getElementById("eClear").style.display = ses.done ? "none" : "inline-flex";
    document.getElementById("eClear").disabled = ch === undefined;
    document.getElementById("ePrev").disabled = ses.idx === 0;
    const isLast = ses.idx === ses.qs.length - 1;
    document.getElementById("eNext").textContent = ses.done ? "Next" : (isLast ? "Submit" : "Save & Next");
    document.getElementById("eNext").disabled = ses.done && isLast;
    const stop = document.getElementById("eSubmitTop");
    if (stop) {
      stop.style.display = "inline-flex";
      stop.textContent = ses.done ? "Results" : "Submit";
      stop.classList.toggle("active", !ses.done);
    }
    document.getElementById("eSubmit").style.display = ses.done ? "none" : "inline-flex";
    document.getElementById("eNew").style.display = ses.done ? "inline-flex" : "none";
    renderPalette();
    updTime();
  }

  setInterval(() => {
    if (!ses || ses.done || paused || document.hidden || document.querySelector(".modal-bg.open")) return;
    ses.elapsed++;
    if (ses.dur) { ses.rem = Math.max(0, ses.rem - 1); if (ses.rem === 0) { submit(); return; } }
    updTime();
  }, 1000);

  document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
    const k = b.dataset.p;
    const all = shuffle([...pools.grammar, ...pools.idioms, ...pools.reading, ...wordQs]);
    if (k === "q15") start("15 questions", all.slice(0, 15), 11 * 60);
    if (k === "q25") start("25 questions", all.slice(0, 25), 18 * 60);
    if (k === "q40") start("40 questions", all.slice(0, 40), 30 * 60);
    if (k === "q60") start("60 questions", all.slice(0, 60), 45 * 60);
  });
  document.getElementById("btnStartCustom").onclick = () => {
    const pool = [];
    if (document.getElementById("cG").checked) pool.push(...pools.grammar);
    if (document.getElementById("cI").checked) pool.push(...pools.idioms);
    if (document.getElementById("cR").checked) pool.push(...pools.reading);
    if (document.getElementById("cW").checked) pool.push(...wordQs);
    const n = parseInt(document.getElementById("exN").value, 10), pace = parseInt(document.getElementById("exT").value, 10);
    const chosen = shuffle(pool).slice(0, n);
    start("Custom", chosen, pace * chosen.length);
  };
  document.getElementById("eTimer").onclick = () => { if (!ses || ses.done) return; paused = !paused; updTime(); };
  document.getElementById("ePalBtn").onclick = () => { renderPalette(); document.getElementById("eSheet").classList.add("open"); };
  document.getElementById("eClosePal").onclick = () => document.getElementById("eSheet").classList.remove("open");
  document.getElementById("eMark").onclick = () => { ses.rev[ses.idx] = true; if (ses.idx < ses.qs.length - 1) ses.idx++; render(); };
  document.getElementById("eClear").onclick = () => { delete ses.answers[ses.idx]; render(); };
  document.getElementById("ePrev").onclick = () => { if (ses.idx > 0) { ses.idx--; render(); } };
  function askSubmit() {
    document.getElementById("eSheet").classList.remove("open");
    const sk = ses.qs.length - Object.keys(ses.answers).length;
    confirmBox("Submit mock?", sk ? `${sk} unanswered. Submit now?` : "Submit and view results?", "Submit", submit);
  }
  document.getElementById("eNext").onclick = () => {
    if (!ses.done) delete ses.rev[ses.idx];
    if (ses.idx < ses.qs.length - 1) { ses.idx++; render(); }
    else if (!ses.done) askSubmit();
  };
  document.getElementById("eSubmitTop").onclick = () => {
    if (!ses) return;
    if (ses.done) document.getElementById("repModal").classList.add("open");
    else askSubmit();
  };
  document.getElementById("eSubmit").onclick = askSubmit;
  document.getElementById("eNew").onclick = () => { ses = null; render(); };
  document.getElementById("eExit").onclick = () => {
    document.getElementById("eSheet").classList.remove("open");
    if (!ses.done) confirmBox("Exit mock?", "This attempt will not be saved.", "Exit", () => { ses = null; render(); }, true);
    else { ses = null; render(); }
  };
  document.querySelectorAll("[data-ep]").forEach(b => b.onclick = () => {
    palTab = b.dataset.ep; document.querySelectorAll("[data-ep]").forEach(x => x.classList.toggle("active", x === b)); renderPalette();
  });
  document.getElementById("btnHist").onclick = () => {
    document.getElementById("repTitle").textContent = "Past mocks";
    document.getElementById("repBody").innerHTML = store.examHistory.length
      ? store.examHistory.map(e => `<div class="m-row"><div><strong>${esc(e.scopeLabel)}</strong><div class="m-sub">${esc(e.date)}</div></div><span>${e.score.toFixed(2)}/${e.total} · ${e.accuracy}%</span></div>`).join("")
      : `<p style="color:var(--muted); font-size:0.88rem;">No mocks yet.</p>`;
    document.getElementById("repModal").classList.add("open");
  };

  // URL auto-launch from unified English hub
  const _qp = new URLSearchParams(window.location.search);
  if (_qp.get("history") === "1") {
    document.getElementById("btnHist").click();
  } else if (_qp.get("autostart") === "1") {
    const reqPools = (_qp.get("pools") || "g,i,r,w").split(",").map(s => s.trim());
    const pool = [];
    if (reqPools.includes("g")) pool.push(...pools.grammar);
    if (reqPools.includes("i")) pool.push(...pools.idioms);
    if (reqPools.includes("r")) pool.push(...pools.reading);
    if (reqPools.includes("w")) pool.push(...wordQs);
    const n = parseInt(_qp.get("n") || "25", 10);
    const pace = _qp.has("s") ? parseInt(_qp.get("s"), 10) : 45;
    const chosen = shuffle(pool).slice(0, Math.min(n, pool.length));
    if (chosen.length) start(`${chosen.length} questions`, chosen, pace * chosen.length);
  }
})();
