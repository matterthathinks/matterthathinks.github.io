/* Matter That Thinks — Shared GA, GK & Computer Aptitude Engine
 * Mirrors /english/ & /reasoning/ architecture, shared once across all chapters.
 * Renders pure semantic HTML + Unicode + compact tables (zero raw LaTeX, zero CDN dependency).
 */
(function () {
  const GAPS = [0, 1, 3, 7, 16, 35];
  const THEME_KEY = "gk.theme";
  const FALLBACK_THEME_KEY = "english.theme";
  const SCALE_KEY = "gk.scale";
  const FALLBACK_SCALE_KEY = "english.scale";
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>'
  };

  const today = () => {
    const d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  };
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = sec => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60), r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };
  const shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const normTita = v => String(v ?? "").trim().replace(/,/g, "").replace(/\s+/g, "").toLowerCase();

  function toast(msg) {
    let w = document.getElementById("toasts");
    if (!w) { w = document.createElement("div"); w.id = "toasts"; w.className = "toast-wrap"; document.body.appendChild(w); }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    w.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .25s"; setTimeout(() => el.remove(), 260); }, 1800);
  }

  function getTheme() {
    try {
      const t = (localStorage.getItem("mtt-theme") || localStorage.getItem("mockTestThemeV1") || localStorage.getItem(THEME_KEY) || localStorage.getItem(FALLBACK_THEME_KEY) || "").replace(/"/g, "").trim();
      if (t === "dark" || t === "light") return t;
    } catch (e) {}
    return "light";
  }
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = document.getElementById("btnTheme");
    if (b) { b.innerHTML = t === "dark" ? ICON.sun : ICON.moon; b.setAttribute("aria-label", t === "dark" ? "Light mode" : "Dark mode"); }
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { ["mtt-theme", "english.theme", "quants.theme", "reasoning.theme", "gk.theme", "wordTrainer.theme"].forEach(k => localStorage.setItem(k, next)); localStorage.setItem("mockTestThemeV1", JSON.stringify(next)); } catch (e) {}
  }

  function getScale() {
    try {
      const s = localStorage.getItem(SCALE_KEY) || localStorage.getItem(FALLBACK_SCALE_KEY);
      if (s === "sm" || s === "md" || s === "lg") return s;
    } catch (e) {}
    return "md";
  }
  function applyScale(s) {
    document.documentElement.dataset.scale = s;
    document.querySelectorAll("[data-sc]").forEach(b => b.classList.toggle("active", b.dataset.sc === s));
  }
  function setScale(s) {
    applyScale(s);
    try { localStorage.setItem(SCALE_KEY, s); } catch (e) {}
  }

  function defaultState() {
    return {
      answers: {}, history: {}, bookmarks: {}, guesses: {}, notes: {}, cards: {},
      readTopics: {}, course: {}, days: {},
      streak: { current: 0, best: 0 }, sessionSeconds: 0,
      ui: {
        view: "home", mode: "mcq", level: "all", topic: "ALL", status: "all",
        timer: "per_q", shufOpt: false, shufQ: false, lastQId: null,
        lastSession: null, guidePage: null, progTab: "session", hideFormulas: false
      }
    };
  }

  function loadState(key) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const p = JSON.parse(raw), d = defaultState();
        return {
          ...d, ...p,
          answers: { ...(p.answers || {}) },
          history: { ...(p.history || {}) },
          bookmarks: { ...(p.bookmarks || {}) },
          guesses: { ...(p.guesses || {}) },
          notes: { ...(p.notes || {}) },
          cards: { ...(p.cards || {}) },
          readTopics: { ...(p.readTopics || {}) },
          course: { ...(p.course || {}) },
          days: { ...(p.days || {}) },
          streak: { ...d.streak, ...(p.streak || {}) },
          ui: { ...d.ui, ...(p.ui || {}) }
        };
      }
    } catch (e) {}
    return defaultState();
  }

  window.startGkSite = function (cfg) {
    const QS = Array.isArray(cfg.questions) ? cfg.questions : [];
    const RULES = Array.isArray(cfg.rules) ? cfg.rules : [];
    const COURSE = cfg.course || null;
    const BY_ID = Object.create(null);
    QS.forEach(q => { BY_ID[q.id] = q; });

    const totalFormulas = RULES.reduce((sum, r) => sum + ((r.formulas || []).length), 0);
    const rawTopics = [...new Set(QS.map(q => q.topic).concat(RULES.map(r => r.title)))];
    const ORDERED_TOPICS = Array.isArray(cfg.topicOrder)
      ? cfg.topicOrder.filter(t => rawTopics.includes(t)).concat(rawTopics.filter(t => !cfg.topicOrder.includes(t)))
      : rawTopics;

    let S = loadState(cfg.key);
    let saveT = null;
    const save = (now = false) => {
      const go = () => { try { localStorage.setItem(cfg.key, JSON.stringify(S)); } catch (e) {} };
      if (saveT) clearTimeout(saveT);
      if (now) go(); else saveT = setTimeout(go, 100);
    };

    let qStr = "", formulaSearch = "", ids = [], idx = 0, drawerOpen = false, palTab = "all";
    let drillActive = false, drillIds = [], peeking = false, flipped = false, noteOpen = null;
    let shufIds = [], optCache = {}, elim = {}, paused = false, qSec = 0, lastQId = null;
    let navStack = [];
    let revealedSet = new Set();
    let sessionWrongTries = Object.create(null);
    let sessionPeek = Object.create(null);

    document.getElementById("app").innerHTML = `
      <header class="top">
        <div class="top-left">
          <nav class="crumb-nav" id="crumbNav" style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;" aria-label="Breadcrumb">
            <a href="../../" style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--ink);text-decoration:none;">OpenPrep</a>
            <span style="color:var(--muted);opacity:0.55;">/</span>
            <a href="../index.html" style="font-family:var(--serif);font-size:16.5px;font-weight:500;color:var(--muted);text-decoration:none;">GA &amp; GK</a>
          </nav>
          <button class="icon-btn round" id="btnBack" type="button" aria-label="Back" style="display:none;">${ICON.back}</button>
        </div>
        <div class="top-center">
          <a class="brand" href="#home" id="brandHome">${esc(cfg.title)}</a>
        </div>
        <div class="top-right">
          <button class="icon-btn round" id="btnTheme" type="button" aria-label="Toggle theme"></button>
        </div>
      </header>

      <main class="page has-tabs">
        <section id="homeView" style="display:none;"></section>
        <section id="topicsView" style="display:none;"></section>
        <section id="topicView" style="display:none;"></section>
        <section id="formulasView" style="display:none;"></section>
        <section id="reviewView" style="display:none;"></section>
        <section id="progressView" style="display:none;"></section>

        <section id="practiceView" style="display:none;">
          <div class="util-bar">
            <div class="util-left">
              <span class="util-pos" id="uPos"></span>
              <span class="util-topic" id="uTopic"></span>
            </div>
            <div class="util-right">
              <button class="timer-chip" id="uTimer" title="Tap to pause/resume">00:00</button>
              <button class="text-btn" id="btnFilters">Filters</button>
              <button class="text-btn" id="btnPal">Palette</button>
            </div>
          </div>
          <div class="thin-bar"><div class="ok" id="bOk"></div><div class="no" id="bNo"></div></div>

          <div class="drawer" id="drawer">
            <div class="drawer-stats">
              <div class="ds-item"><span>Score</span><strong id="dsScore">0.00</strong></div>
              <div class="ds-item ok"><span>Correct</span><strong id="dsOk">0</strong></div>
              <div class="ds-item no"><span>Wrong</span><strong id="dsNo">0</strong></div>
              <div class="ds-item"><span>Accuracy</span><strong id="dsAcc">—</strong></div>
              <div class="ds-item"><span>Attempted</span><strong id="dsAtt">0</strong></div>
            </div>

            ${cfg.levels ? `<div class="drawer-row"><span class="drawer-label">Level</span><div class="seg">${cfg.levels.map(l => `<button data-lv="${l.id}">${esc(l.label)}</button>`).join("")}</div></div>` : ""}

            <div class="drawer-row">
              <span class="drawer-label">Topic</span>
              <select id="topicSel" class="select"></select>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Show</span>
              <div class="pills">
                <button class="pill" data-st="all">All <span id="nAll"></span></button>
                <button class="pill" data-st="unseen">New <span id="nUnseen"></span></button>
                <button class="pill" data-st="wrong">Wrong <span id="nWrong"></span></button>
                <button class="pill" data-st="saved">Saved <span id="nSaved"></span></button>
              </div>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Search</span>
              <input id="searchEl" class="input" placeholder="Keyword, topic, year…" />
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Timer</span>
              <div class="seg">
                <button id="tQ">Per Q</button>
                <button id="tTot">Total</button>
                <button id="tOff">Off</button>
              </div>
              <button class="text-btn" id="btnShufOpt">Shuffle options</button>
              <button class="text-btn" id="btnShufQ">Shuffle Qs</button>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Text</span>
              <div class="seg scale-seg">
                <button type="button" data-sc="sm">S</button>
                <button type="button" data-sc="md">M</button>
                <button type="button" data-sc="lg">L</button>
              </div>
            </div>

            <div class="drawer-foot">
              <button class="btn btn-sm" id="btnRetryWrongDrawer">Retry wrong</button>
              <button class="btn btn-sm btn-quiet" id="btnDrawerProg">Progress &amp; backup</button>
            </div>
          </div>

          <div class="banner" id="banner"><span id="bannerTxt"></span><div id="bannerAct" style="display:flex; gap:6px;"></div></div>

          <div class="card" id="qCard">
            <div class="q-meta">
              <div class="q-meta-tags" id="qTags"></div>
              <div class="q-meta-actions">
                <button class="btn btn-sm btn-quiet" id="btnSaveQ">Save</button>
                <button class="btn btn-sm btn-quiet" id="btnRuleQ">Sheet</button>
              </div>
            </div>
            <div id="qBody"></div>
          </div>

          <div class="q-nav" id="qNav">
            <div class="nav-pair">
              <button class="btn btn-mark" id="btnMark">Mark for Review &amp; Next</button>
              <button class="btn" id="btnClear">Clear Response</button>
            </div>
            <div class="nav-pair">
              <button class="btn" id="btnPrev">Previous</button>
              <button class="btn btn-primary" id="btnNext">Save &amp; Next</button>
            </div>
          </div>

          <div class="finish-card" id="finishCard"></div>
        </section>
      </main>

      <nav class="bottom-tabs" id="bottomTabs" aria-label="Section navigation">
        <button type="button" data-tab="home">Home</button>
        <button type="button" data-tab="topics">Sessions</button>
        <button type="button" data-tab="formulas">Sheets</button>
        <button type="button" data-tab="review">Review</button>
        <button type="button" data-tab="progress">Progress</button>
      </nav>

      <div class="sheet-backdrop" id="palSheet">
        <div class="sheet">
          <div class="sheet-head"><span>Questions</span><button class="btn btn-sm btn-quiet" id="btnClosePal">Close</button></div>
          <div class="seg" style="width:100%; display:grid; grid-template-columns:repeat(4,1fr);">
            <button data-pt="all" class="active">All</button>
            <button data-pt="unseen">New</button>
            <button data-pt="wrong">Wrong</button>
            <button data-pt="saved">Saved</button>
          </div>
          <div class="pal-scroll"><div class="pal-grid" id="palGrid"></div></div>
          <div class="jump-row">
            <input id="jumpEl" type="number" min="1" class="input" style="padding:6px 9px;" placeholder="Q #" />
            <button class="btn btn-sm" id="btnJump">Go</button>
            <button class="btn btn-sm" id="btnNextNew">Next new</button>
          </div>
          <div class="legend">
            <span class="leg"><i class="dot" style="background:var(--ok);"></i>Correct</span>
            <span class="leg"><i class="dot" style="background:var(--no);"></i>Wrong</span>
            <span class="leg"><i class="dot" style="background:var(--warn); border-radius:50%;"></i>Saved</span>
          </div>
        </div>
      </div>

      <div class="modal-bg" id="ruleModal"><div class="modal">
        <div class="modal-head"><h2 id="ruleTitle">Concept sheet</h2><button class="btn btn-sm btn-quiet" data-close="ruleModal">Close</button></div>
        <div class="modal-body" id="ruleBody"></div>
      </div></div>

      <div class="modal-bg" id="confirmModal"><div class="modal narrow">
        <div class="modal-head"><h2 id="cTitle">Confirm</h2><button class="btn btn-sm btn-quiet" data-close="confirmModal">Close</button></div>
        <div class="modal-body">
          <p id="cMsg" style="font-size:0.9rem; color:var(--ink-soft); margin-bottom:16px;"></p>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button class="btn" data-close="confirmModal">Cancel</button>
            <button class="btn btn-primary" id="cOk">Confirm</button>
          </div>
        </div>
      </div></div>
    `;

    applyTheme(getTheme());
    applyScale(getScale());
    document.querySelectorAll(".modal-bg").forEach(m => m.onclick = e => { if (e.target === m) m.classList.remove("open"); });
    document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => document.getElementById(b.dataset.close).classList.remove("open"));
    document.getElementById("palSheet").onclick = e => { if (e.target.id === "palSheet") e.target.classList.remove("open"); };

    const isCorrect = (q, ans) => {
      if (ans === undefined || ans === null || ans === "") return false;
      if (q.type === "tita") return normTita(ans) === normTita(q.answerText ?? q.answer);
      return Number(ans) === Number(q.answer);
    };
    const isWrong = q => {
      const a = S.answers[q.id];
      return a !== undefined && (!isCorrect(q, a) || !!S.guesses[q.id]);
    };
    const lvPool = () => (!cfg.levels || S.ui.level === "all") ? QS : QS.filter(q => q.level === S.ui.level);
    const curQ = () => ids.length ? BY_ID[ids[idx]] : null;
    const optOrder = q => {
      const n = (q.options || []).length;
      const base = Array.from({ length: n }, (_, i) => i);
      if (!S.ui.shufOpt || q.type === "tita") return base;
      if (!optCache[q.id]) optCache[q.id] = shuffle(base);
      return optCache[q.id];
    };
    const courseProgress = sid => {
      if (!S.course[sid]) S.course[sid] = { step: 0, done: false, best: 0 };
      return S.course[sid];
    };
    const findSession = sid => (COURSE && Array.isArray(COURSE.sessions)) ? (COURSE.sessions.find(s => s.id === Number(sid)) || null) : null;
    const sessionSteps = s => (s.steps || []).concat([{ kind: "done" }]);
    const sessionQIds = s => (s.steps || []).filter(st => st.kind === "quiz" && BY_ID[st.qid]).map(st => st.qid);

    function confirmBox(title, msg, okTxt, fn, danger) {
      document.getElementById("cTitle").textContent = title;
      document.getElementById("cMsg").textContent = msg;
      const b = document.getElementById("cOk");
      b.textContent = okTxt;
      b.className = danger ? "btn btn-danger" : "btn btn-primary";
      b.onclick = () => { document.getElementById("confirmModal").classList.remove("open"); fn(); };
      document.getElementById("confirmModal").classList.add("open");
    }

    let isRestoringHistory = false, histDepth = 0;
    function pushViewHistory(v, replace) {
      if (isRestoringHistory) return;
      try {
        const st = { mttAppNav: 1, key: cfg.key, view: v, session: S.ui.lastSession, guidePage: S.ui.guidePage, topic: S.ui.topic, drillActive };
        if (replace) history.replaceState(st, "", window.location.href);
        else {
          const cur = history.state;
          if (cur && cur.mttAppNav && cur.key === cfg.key && cur.view === st.view && cur.session === st.session && cur.guidePage === st.guidePage) return;
          history.pushState(st, "", window.location.href);
          histDepth++;
        }
      } catch (e) {}
    }
    window.addEventListener("popstate", e => {
      if (histDepth > 0) histDepth--;
      const st = e.state;
      isRestoringHistory = true;
      if (!st || !st.mttAppNav || st.key !== cfg.key) {
        if (S.ui.view !== "home") { S.ui.view = "home"; navStack = []; save(); render(); window.scrollTo(0, 0); }
      } else {
        S.ui.view = st.view || "home";
        if (st.session !== undefined) S.ui.lastSession = st.session;
        if (st.guidePage !== undefined) S.ui.guidePage = st.guidePage;
        save(); render(); window.scrollTo(0, 0);
      }
      isRestoringHistory = false;
    });
    pushViewHistory(S.ui.view || "home", true);

    function goView(v, opts = {}) {
      if (opts.push) navStack.push({ view: S.ui.view, session: S.ui.lastSession, guidePage: S.ui.guidePage });
      if (opts.tab) navStack = [];
      if (opts.session !== undefined) S.ui.lastSession = opts.session;
      if (opts.guidePage !== undefined) S.ui.guidePage = opts.guidePage;
      S.ui.view = v;
      revealedSet.clear();
      save();
      render();
      pushViewHistory(v, !!opts.replace);
      window.scrollTo(0, 0);
    }
    function goBack() {
      if (histDepth > 0 && history.state && history.state.mttAppNav && history.state.key === cfg.key && history.state.view !== "home") {
        history.back();
        return;
      }
      if (navStack.length) {
        const prev = navStack.pop();
        S.ui.view = prev.view;
        if (prev.session !== undefined) S.ui.lastSession = prev.session;
        if (prev.guidePage !== undefined) S.ui.guidePage = prev.guidePage;
        save(); render(); window.scrollTo(0, 0);
      } else if (S.ui.view !== "home") {
        goView("home", { tab: true });
      } else {
        window.location.href = cfg.homeUrl || "../index.html";
      }
    }

    function rebuildList(keep = true) {
      const prev = ids[idx];
      if (drillActive) {
        ids = drillIds.filter(id => !!BY_ID[id]);
      } else {
        const term = qStr.trim().toLowerCase();
        const base = S.ui.shufQ && shufIds.length ? shufIds.map(id => BY_ID[id]).filter(Boolean) : lvPool();
        ids = base.filter(q => {
          if (cfg.levels && S.ui.level !== "all" && q.level !== S.ui.level) return false;
          if (S.ui.topic !== "ALL" && q.topic !== S.ui.topic) return false;
          if (S.ui.status === "unseen" && S.answers[q.id] !== undefined) return false;
          if (S.ui.status === "wrong" && !isWrong(q)) return false;
          if (S.ui.status === "saved" && !S.bookmarks[q.id]) return false;
          if (term) {
            const hay = `${q.prompt} ${q.topic} ${q.subtopic || ""} ${q.examTag || ""} ${(q.options || []).join(" ")}`.replace(/<[^>]+>/g, " ").toLowerCase();
            if (!hay.includes(term)) return false;
          }
          return true;
        }).map(q => q.id);
      }
      if (keep && prev !== undefined) {
        const np = ids.indexOf(prev);
        idx = np >= 0 ? np : Math.min(idx, Math.max(0, ids.length - 1));
      } else {
        idx = Math.min(idx, Math.max(0, ids.length - 1));
      }
    }

    function streakDays() {
      const days = S.days || {}, td = today();
      if (!days[td] && !days[td - 1]) return { n: 0, today: false };
      let cur = days[td] ? td : td - 1, n = 0;
      while (days[cur]) { n++; cur--; }
      return { n, today: !!days[td] };
    }

    function topicSummary() {
      const qTopics = [...new Set(QS.map(q => q.topic))];
      return qTopics.map(t => {
        const list = QS.filter(q => q.topic === t);
        const done = list.filter(q => S.answers[q.id] !== undefined).length;
        const right = list.filter(q => isCorrect(q, S.answers[q.id]) && !S.guesses[q.id]).length;
        const wrong = list.filter(isWrong).length;
        return { t, tot: list.length, d: done, ok: right, w: wrong, acc: done ? Math.round((right / done) * 100) : null };
      });
    }

    function pick(qid, ansVal) {
      const q = BY_ID[qid];
      if (!q) return;
      const wasAnswered = S.answers[qid] !== undefined;
      S.answers[qid] = ansVal;
      const ok = isCorrect(q, ansVal);
      if (!wasAnswered) {
        const h = S.history[qid] || { attempts: 0, right: 0, wrong: 0, everWrong: false, fixed: false, totalTime: 0, lastTime: null };
        h.attempts++;
        if (ok) { h.right++; if (h.everWrong) h.fixed = true; S.streak.current = (S.streak.current || 0) + 1; S.streak.best = Math.max(S.streak.best || 0, S.streak.current); }
        else { h.wrong++; h.everWrong = true; h.fixed = false; S.streak.current = 0; }
        h.lastTime = qSec; h.totalTime = (h.totalTime || 0) + qSec;
        S.history[qid] = h;
      }
      if (!S.days) S.days = {};
      S.days[today()] = 1;
      save();
      render();
    }

    function clearOne() {
      const q = curQ(); if (!q) return;
      delete S.answers[q.id];
      delete S.guesses[q.id];
      delete optCache[q.id];
      delete elim[q.id];
      peeking = false;
      save();
      render();
    }

    function startWrongDrill(topicFilter = null) {
      const list = QS.filter(q => isWrong(q) && (!topicFilter || q.topic === topicFilter)).map(q => q.id);
      if (!list.length) { toast("No missed questions yet"); return; }
      list.forEach(id => { delete S.answers[id]; delete S.guesses[id]; delete optCache[id]; delete elim[id]; });
      drillIds = list; drillActive = true; idx = 0; peeking = false; qSec = 0; lastQId = null;
      save(true); rebuildList(false); render();
    }

    function renderHome() {
      const tot = QS.length;
      const sessions = COURSE ? COURSE.sessions : [];
      const doneSessions = sessions.filter(s => courseProgress(s.id).done).length;
      let ok = 0, no = 0;
      QS.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (isCorrect(q, a) && !S.guesses[q.id]) ok++; else no++; } });
      const done = ok + no;
      const pct = tot ? Math.round((done / tot) * 100) : (sessions.length ? Math.round((doneSessions / sessions.length) * 100) : 0);
      const lastS = COURSE && S.ui.lastSession ? findSession(S.ui.lastSession) : null;
      const lastSP = lastS ? courseProgress(lastS.id) : null;
      const resumeS = lastS && lastSP && !lastSP.done && lastSP.step > 0;
      const st = streakDays();
      const rhythm = st.n
        ? (st.today ? `${st.n === 1 ? "Good to see you today" : `Day ${st.n} in a row`}` : `${st.n}-day streak waiting for you`)
        : "";
      const subText = resumeS
        ? `Session ${lastS.id}: ${esc(lastS.title)}`
        : tot
          ? `${done} of ${tot} questions done · ${sessions.length} sessions · ${totalFormulas} anchors`
          : `${doneSessions} of ${sessions.length} sessions completed · ${totalFormulas} anchors ready to drill`;
      const btnText = resumeS ? "Continue" : "Open sessions";

      document.getElementById("homeView").innerHTML = `
        <div class="wt-hero">
          <p class="eyebrow">${esc(cfg.chapterLabel || "Chapter")}</p>
          <h1>${esc(cfg.title)}</h1>
          ${rhythm ? `<p class="small" style="margin:-8px 0 16px; font-size:13px; color:var(--muted);">${esc(rhythm)}</p>` : ""}
        </div>
        <div class="wt-card">
          <h2>${resumeS || doneSessions || done ? "Where you left off" : "Start learning"}</h2>
          <p class="wt-sub">${subText}</p>
          <span class="wt-bar"><i style="width:${pct}%"></i></span>
          <div class="wt-row">
            <button class="btn btn-primary" id="hmGoSessions">${btnText}</button>
            <button class="btn" id="hmGoFormulas">Concept sheet (${totalFormulas})</button>
          </div>
        </div>
        ${COURSE && !Object.keys(S.course || {}).length && COURSE.intro && COURSE.intro[0] ? `
          <div class="wt-card">
            <h2>New here?</h2>
            <p class="wt-sub">Two minutes on how these short concept + memory-hook sessions work.</p>
            <button class="btn" id="hmStartHere">Start here</button>
          </div>` : ""}
        <div class="wt-card">
          <h2>${tot ? `${QS.filter(isWrong).length} to review` : "Practice queue"}</h2>
          <p class="wt-sub">${tot ? `${QS.filter(q => !!S.bookmarks[q.id]).length} saved · ${Math.max(0, tot - done)} unseen` : "Use Concept sheet recall mode while practice questions load."}</p>
          <button class="btn" id="hmGoReview">${tot ? "Go to review" : "Open review"}</button>
        </div>`;
      document.getElementById("hmGoSessions").onclick = () => {
        if (resumeS) goView("topic", { push: true, session: lastS.id, guidePage: null });
        else goView("topics", { tab: true });
      };
      document.getElementById("hmGoFormulas").onclick = () => goView("formulas", { tab: true });
      const hsh = document.getElementById("hmStartHere");
      if (hsh) hsh.onclick = () => goView("topic", { push: true, guidePage: COURSE.intro[0].id });
      document.getElementById("hmGoReview").onclick = () => goView("review", { tab: true });
    }

    function renderTopics() {
      if (!COURSE || !Array.isArray(COURSE.chapters)) {
        document.getElementById("topicsView").innerHTML = `<div class="empty"><h3>No sessions yet</h3></div>`;
        return;
      }
      const last = S.ui.lastSession ? +S.ui.lastSession : 0;
      const introOpen = !last;
      const introHtml = (COURSE.intro || []).length ? `
        <details class="wt-chapter" ${introOpen ? "open" : ""}>
          <summary><span class="eyebrow">Before you begin</span><h2>Getting started</h2></summary>
          ${COURSE.intro.map(pg => `<button type="button" class="pagerow-card" data-gpage="${esc(pg.id)}"><span>Read</span>${esc(pg.title)}</button>`).join("")}
        </details>` : "";
      const chHtml = COURSE.chapters.map((ch, ci) => {
        const [title, from, to] = ch;
        const inside = (COURSE.sessions || []).filter(s => s.id >= from && s.id <= to);
        if (!inside.length) return "";
        const open = last ? (last >= from && last <= to) : true;
        const cards = inside.map(s => {
          const p = courseProgress(s.id);
          const allSteps = sessionSteps(s);
          const pct = p.step ? Math.round((p.step / Math.max(1, allSteps.length - 1)) * 100) : (p.done ? 100 : 0);
          const status = p.step ? `In progress, step ${p.step + 1}` : p.done ? `Completed${p.best ? ` · ${p.best}%` : ""}` : "Not started";
          const fcnt = (s.steps || []).filter(st => st.kind === "cards").reduce((a, st) => a + (st.items || []).length, 0);
          const qcnt = sessionQIds(s).length;
          const meta = [fcnt ? `${fcnt} anchors` : "", qcnt ? `${qcnt} checks` : ""].filter(Boolean).join(" · ");
          return `<div class="wt-card">
            <p class="eyebrow">Session ${s.id} · ${status}</p>
            <h2>${esc(s.title)}</h2>
            <p class="wt-sub" style="margin-bottom:10px;">${esc(s.summary || "")}${meta ? ` · ${meta}` : ""}</p>
            <span class="wt-bar" style="margin:6px 0 14px;"><i style="width:${pct}%"></i></span>
            <div class="wt-row">
              <button class="btn btn-primary btn-sm" data-sopen="${s.id}">${p.step ? "Continue" : p.done ? "Study again" : "Start"}</button>
              ${p.step ? `<button class="btn btn-sm" data-sreset="${s.id}">Start over</button>` : ""}
            </div>
          </div>`;
        }).join("");
        return `<details class="wt-chapter" ${open ? "open" : ""}>
          <summary><span class="eyebrow">Unit ${ci + 1}</span><h2>${esc(title)}</h2></summary>
          ${cards}
        </details>`;
      }).join("");
      document.getElementById("topicsView").innerHTML = `
        <div class="book-intro">
          <h1>Sessions</h1>
          <p>${COURSE.sessions.length} focused sessions · ${totalFormulas} anchors &amp; memory hooks · blur to test recall.</p>
        </div>${introHtml}${chHtml}`;
      document.querySelectorAll("[data-gpage]").forEach(b => b.onclick = () => goView("topic", { push: true, guidePage: b.dataset.gpage }));
      document.querySelectorAll("[data-sopen]").forEach(b => b.onclick = () => goView("topic", { push: true, session: Number(b.dataset.sopen), guidePage: null }));
      document.querySelectorAll("[data-sreset]").forEach(b => b.onclick = () => { const p = courseProgress(Number(b.dataset.sreset)); p.step = 0; save(); renderTopics(); });
    }

    function renderGuidePage(pg) {
      const idxP = (COURSE.intro || []).findIndex(x => x.id === pg.id);
      const nextPg = idxP >= 0 && idxP < COURSE.intro.length - 1 ? COURSE.intro[idxP + 1] : null;
      const firstS = COURSE.sessions && COURSE.sessions[0] ? COURSE.sessions[0] : null;
      document.getElementById("topicView").innerHTML = `
        <div class="book-intro">
          <p class="eyebrow">Getting started</p>
          <h1>${esc(pg.title)}</h1>
        </div>
        <div class="wt-card">
          ${(pg.sections || []).map(([h, t]) => `<div class="guide-item"><div class="guide-term">${esc(h)}</div><div class="guide-def">${t}</div></div>`).join("")}
        </div>
        <div class="session-pager">
          <button class="btn" id="gpBack">All sessions</button>
          ${nextPg ? `<button class="btn btn-primary end" id="gpNext">Next: ${esc(nextPg.title)}</button>` : firstS ? `<button class="btn btn-primary end" id="gpStart">Start Session ${firstS.id}</button>` : ""}
        </div>`;
      document.getElementById("gpBack").onclick = () => goView("topics", { tab: true });
      const gn = document.getElementById("gpNext");
      if (gn) gn.onclick = () => { S.ui.guidePage = nextPg.id; save(); renderTopicLesson(); window.scrollTo(0, 0); };
      const gs = document.getElementById("gpStart");
      if (gs) gs.onclick = () => goView("topic", { push: true, session: firstS.id, guidePage: null });
    }

    function renderSessionStep() {
      const s = findSession(S.ui.lastSession) || COURSE.sessions[0];
      S.ui.lastSession = s.id;
      if (S.ui.guidePage) {
        const pg = (COURSE.intro || []).find(x => x.id === S.ui.guidePage);
        if (pg) { renderGuidePage(pg); return; }
        S.ui.guidePage = null;
      }
      const p = courseProgress(s.id);
      const all = sessionSteps(s);
      p.step = Math.min(Math.max(0, p.step || 0), all.length - 1);
      save();
      const step = all[p.step];
      const pct = Math.round(((p.step + 1) / all.length) * 100);
      let body = "";
      let isQuiz = false;

      if (step.kind === "story") {
        body = `<div class="wt-card">
          <h2>${esc(step.heading || s.title)}</h2>
          ${(step.text || []).map(line => `<p class="lesson-lead">${line}</p>`).join("")}
          ${step.tip ? `<div class="lesson-tip"><strong>Quick trick:</strong> ${step.tip}</div>` : ""}
        </div>`;
      } else if (step.kind === "cards") {
        const hideAll = !!S.ui.hideFormulas;
        body = `<div class="wt-card">
          <div class="formula-head-row">
            <h2>${esc(step.heading || "Concept anchors")}</h2>
            <button type="button" class="btn btn-sm formula-recall-btn ${hideAll ? "active" : ""}" id="btnToggleRecall">${hideAll ? "Show all answers" : "Test recall (blur)"}</button>
          </div>
          ${(step.items || []).map((it, ii) => {
            const key = `f:${s.id}:${p.step}:${ii}`;
            const concealed = hideAll && !revealedSet.has(key);
            const nk = `card:${s.id}:${ii}`;
            const hasNote = !!S.notes[nk];
            const openN = noteOpen === nk || hasNote;
            return `<div class="formula-item">
              <div class="formula-label-row">
                <span class="formula-label">${it.label}</span>
              </div>
              <div class="formula-math math-expr ${concealed ? "concealed" : ""}" data-reveal="${esc(key)}"><div>${it.html}</div></div>
              ${it.note ? `<div class="guide-ex" style="margin-top:6px;">${it.note}</div>` : ""}
              <div class="note-wrap" style="margin-top:6px;">
                <button type="button" class="note-toggle" data-cnote="${esc(nk)}">${hasNote ? "Your note" : "+ Add memory hook"}</button>
                ${openN ? `<textarea class="note-area" data-carea="${esc(nk)}" style="min-height:56px;" placeholder="Write your own memory hook…">${esc(S.notes[nk] || "")}</textarea>` : ""}
              </div>
            </div>`;
          }).join("")}
          ${step.tip ? `<div class="lesson-tip"><strong>Memory hook:</strong> ${step.tip}</div>` : ""}
        </div>`;
      } else if (step.kind === "quiz") {
        const q = BY_ID[step.qid];
        if (!q) {
          body = `<div class="wt-card"><p class="wt-sub">Practice question pending.</p></div>`;
        } else {
          isQuiz = true;
          const chosen = S.answers[q.id];
          const done = chosen !== undefined;
          const ok = done && isCorrect(q, chosen);
          let inputHtml = "";
          if (q.type === "tita") {
            inputHtml = `<div class="tita-row">
              <input id="sqTita" class="tita-input ${done ? (ok ? "correct" : "wrong") : ""}" placeholder="Type exact numeric answer" value="${done ? esc(chosen) : ""}" />
              <button type="button" class="btn btn-primary" id="sqTitaSub">Check</button>
            </div>`;
          } else {
            const tries = sessionWrongTries[q.id] || [];
            const activeWrong = sessionPeek[q.id];
            const order = optOrder(q);
            const letters = "ABCDE";
            inputHtml = `<div class="options">${order.map((oi, dp) => {
              const isC = oi === q.answer;
              const isPeekW = activeWrong === oi;
              const isSavedW = done && activeWrong === undefined && Number(chosen) === oi && !isC;
              const triedWrong = tries.includes(oi);
              let cls = "opt-btn";
              if (isPeekW || isSavedW) cls += " wrong";
              else if (done && activeWrong === undefined && isC) cls += " correct";
              else if (triedWrong) cls += " wrong";
              const mark = (isPeekW || isSavedW) ? "Try again" : (done && activeWrong === undefined && isC) ? "Correct" : (triedWrong ? "Try again" : "");
              return `<div class="opt-row"><button type="button" class="${cls}" data-sq="${q.id}" data-oi="${oi}">
                <span class="opt-key">${letters[dp]}</span><span class="opt-txt math-expr">${q.options[oi]}</span>
                ${mark ? `<span class="opt-mark">${mark}</span>` : ""}
              </button></div>`;
            }).join("")}</div>`;
          }
          const showingWrong = q.type !== "tita" && (sessionPeek[q.id] !== undefined || (!done && (sessionWrongTries[q.id] || []).length > 0));
          const expHtml = showingWrong
            ? `<div class="explain no" style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                <span class="exp-head no" style="margin:0;">Not this one. Try again.</span>
                <button type="button" class="btn btn-sm" id="sqReveal">Show answer</button>
              </div>`
            : done ? `<div class="explain ${ok ? "ok" : "no"}">
                <div class="exp-head ${ok ? "ok" : "no"}">${ok ? "Correct." : `Answer: ${q.type === "tita" ? esc(q.answerText ?? q.answer) : "ABCDE"[optOrder(q).indexOf(q.answer)]}`}</div>
                <div class="exp-body math-expr">${q.explanation || ""}</div>
                ${q.hook ? `<div class="exp-hook math-expr">${q.hook}</div>` : ""}
              </div>` : "";
          body = `<div class="wt-card">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <p class="eyebrow" style="margin:0;">${esc(step.label || q.examTag || "Check")}</p>
              <button type="button" class="btn btn-sm btn-quiet" id="sqSave" style="${S.bookmarks[q.id] ? "color:var(--warn);" : ""}">${S.bookmarks[q.id] ? "Saved" : "Save"}</button>
            </div>
            <div class="q-prompt math-expr" style="margin-top:8px;">${q.prompt}</div>
            ${inputHtml}
            ${expHtml}
          </div>`;
        }
      } else {
        const qids = sessionQIds(s);
        const right = qids.filter(id => isCorrect(BY_ID[id], S.answers[id])).length;
        const missed = qids.filter(id => S.answers[id] !== undefined && !isCorrect(BY_ID[id], S.answers[id]));
        const scorePct = qids.length ? Math.round((right / qids.length) * 100) : 100;
        p.done = true;
        p.best = Math.max(p.best || 0, scorePct);
        p.step = 0;
        if (!S.days) S.days = {};
        S.days[today()] = 1;
        save();
        const sIdx = COURSE.sessions.findIndex(x => x.id === s.id);
        const nextS = sIdx >= 0 && sIdx < COURSE.sessions.length - 1 ? COURSE.sessions[sIdx + 1] : null;
        document.getElementById("topicView").innerHTML = `
          <div class="wt-card">
            <p class="eyebrow">Session ${s.id}</p>
            <h1 style="font-family:var(--serif); font-size:calc(30px * var(--scale)); margin:6px 0 10px;">Done.</h1>
            <p class="lesson-lead">${qids.length ? `${right} of ${qids.length} right (${scorePct}%).${missed.length ? ` ${missed.length} worth another look.` : " Every check right."}` : "All concept anchors &amp; memory hooks reviewed. Session marked complete."}</p>
            <div class="wt-row" style="margin-top:14px;">
              ${missed.length ? `<button class="btn btn-danger" id="sdRetry">Retry ${missed.length}</button>` : ""}
              <button class="btn" id="sdAll">All sessions</button>
              ${nextS ? `<button class="btn btn-primary" id="sdNext">Next: Session ${nextS.id} →</button>` : ""}
            </div>
          </div>`;
        const sr = document.getElementById("sdRetry");
        if (sr) sr.onclick = () => {
          missed.forEach(id => { delete S.answers[id]; delete S.guesses[id]; delete optCache[id]; delete elim[id]; });
          drillIds = missed.slice(); drillActive = true; idx = 0; peeking = false; qSec = 0; lastQId = null;
          navStack.push({ view: "topics" }); S.ui.view = "practice"; save(true); rebuildList(false); render();
        };
        document.getElementById("sdAll").onclick = () => goView("topics", { tab: true });
        const sn = document.getElementById("sdNext");
        if (sn) sn.onclick = () => { S.ui.lastSession = nextS.id; S.ui.guidePage = null; save(); renderTopicLesson(); window.scrollTo(0, 0); };
        return;
      }

      const answered = isQuiz && S.answers[step.qid] !== undefined;
      const nextLabel = isQuiz && !answered ? "Skip" : (p.step === all.length - 2 ? "Finish" : "Next");
      document.getElementById("topicView").innerHTML = `
        <p class="eyebrow">Session ${s.id} · step ${p.step + 1} of ${all.length}</p>
        <span class="wt-bar" style="margin:8px 0 18px;"><i style="width:${pct}%"></i></span>
        ${body}
        <div class="session-pager">
          <button class="btn" id="ssPrev" ${p.step ? "" : "disabled"}>Previous</button>
          <button class="btn btn-primary end" id="ssNext">${nextLabel}</button>
        </div>`;

      document.getElementById("ssPrev").onclick = () => { if (p.step > 0) { p.step--; revealedSet.clear(); save(); renderTopicLesson(); window.scrollTo(0, 0); } };
      document.getElementById("ssNext").onclick = () => { if (p.step < all.length - 1) { p.step++; revealedSet.clear(); save(); renderTopicLesson(); window.scrollTo(0, 0); } };

      const tr = document.getElementById("btnToggleRecall");
      if (tr) tr.onclick = () => { S.ui.hideFormulas = !S.ui.hideFormulas; revealedSet.clear(); save(); renderTopicLesson(); };
      document.querySelectorAll("[data-reveal]").forEach(el => {
        el.onclick = () => { if (el.classList.contains("concealed")) { revealedSet.add(el.dataset.reveal); renderTopicLesson(); } };
      });
      document.querySelectorAll("[data-cnote]").forEach(b => b.onclick = () => {
        const k = b.dataset.cnote;
        noteOpen = noteOpen === k ? null : k;
        renderTopicLesson();
        if (noteOpen === k) {
          const ta = [...document.querySelectorAll("[data-carea]")].find(x => x.dataset.carea === k);
          if (ta) ta.focus();
        }
      });
      document.querySelectorAll("[data-carea]").forEach(ta => ta.oninput = () => {
        const k = ta.dataset.carea;
        if (ta.value.trim()) S.notes[k] = ta.value; else delete S.notes[k];
        save();
      });

      document.querySelectorAll("[data-sq]").forEach(b => b.onclick = () => {
        const qid = b.dataset.sq, oi = Number(b.dataset.oi);
        const q = BY_ID[qid]; if (!q) return;
        if (oi !== q.answer) {
          sessionPeek[qid] = oi;
          if (!sessionWrongTries[qid]) sessionWrongTries[qid] = [];
          if (!sessionWrongTries[qid].includes(oi)) sessionWrongTries[qid].push(oi);
          renderTopicLesson();
          return;
        }
        delete sessionPeek[qid]; delete sessionWrongTries[qid];
        if (!isCorrect(q, S.answers[qid])) { delete S.answers[qid]; delete S.guesses[qid]; pick(qid, oi); }
        else renderTopicLesson();
      });
      const sqts = document.getElementById("sqTitaSub");
      if (sqts && isQuiz) sqts.onclick = () => {
        const val = document.getElementById("sqTita").value.trim();
        if (!val) return toast("Enter an answer");
        pick(step.qid, val);
      };
      const sqRev = document.getElementById("sqReveal");
      if (sqRev && isQuiz) sqRev.onclick = () => {
        const q = BY_ID[step.qid];
        const lastW = sessionPeek[q.id] !== undefined ? sessionPeek[q.id] : (sessionWrongTries[q.id] || []).slice(-1)[0];
        delete sessionPeek[q.id]; delete sessionWrongTries[q.id];
        if (S.answers[q.id] === undefined) pick(q.id, lastW !== undefined ? lastW : (q.answer === 0 ? 1 : 0));
        else renderTopicLesson();
      };
      const sqSav = document.getElementById("sqSave");
      if (sqSav && isQuiz) sqSav.onclick = () => {
        if (S.bookmarks[step.qid]) { delete S.bookmarks[step.qid]; toast("Removed"); }
        else { S.bookmarks[step.qid] = true; toast("Saved"); }
        save(); renderTopicLesson();
      };
    }

    function renderTopicLesson() { renderSessionStep(); }

    function renderFormulas() {
      const term = formulaSearch.trim().toLowerCase();
      const hideAll = !!S.ui.hideFormulas;
      const groups = RULES.map(r => {
        const items = (r.formulas || []).filter(f => {
          if (!term) return true;
          return `${r.title} ${f.label} ${f.html}`.replace(/<[^>]+>/g, " ").toLowerCase().includes(term);
        });
        if (term && !items.length && !r.title.toLowerCase().includes(term)) return "";
        const showItems = items.length ? items : (r.formulas || []);
        return `<details class="chapter" open>
          <summary>${esc(r.title)} <span class="chapter-count">${showItems.length}</span></summary>
          <div class="chapter-body">
            ${r.trick ? `<div class="lesson-tip" style="margin:0 0 12px;"><strong>Memory hook:</strong> ${r.trick}</div>` : ""}
            <div class="sheet-grid">
              ${showItems.map((f, fi) => {
                const key = `fs:${r.id}:${fi}`;
                const concealed = hideAll && !revealedSet.has(key);
                const isWide = f.wide || /<table/i.test(f.html);
                return `<div class="sheet-card${isWide ? " wide" : ""}">
                  <div class="formula-label">${f.label}</div>
                  <div class="math-expr ${concealed ? "formula-math concealed" : ""}" style="${concealed ? "padding:10px 8px;margin-top:2px;" : ""}" data-fsreveal="${esc(key)}"><div>${f.html}</div></div>
                </div>`;
              }).join("")}
            </div>
          </div>
        </details>`;
      }).join("");

      document.getElementById("formulasView").innerHTML = `
        <div class="book-intro">
          <h1>Concept sheet</h1>
          <p>${RULES.length} topics · ${totalFormulas} high-yield anchors, tables &amp; memory hooks — 100% offline.</p>
        </div>
        <div class="formula-filter-row">
          <input id="formulaSearchEl" class="input" placeholder="Search anchors (e.g. RBI, OSI, F12, ELSS, Article 170)…" value="${esc(formulaSearch)}" />
          <button type="button" class="btn btn-sm formula-recall-btn ${hideAll ? "active" : ""}" id="fsToggleRecall">${hideAll ? "Show all" : "Blur for recall"}</button>
        </div>
        ${groups || `<div class="empty"><h3>No matching formulas</h3><p>Try a shorter keyword.</p></div>`}`;

      const el = document.getElementById("formulaSearchEl");
      el.oninput = e => {
        formulaSearch = e.target.value;
        renderFormulas();
        const nf = document.getElementById("formulaSearchEl");
        nf.focus();
        nf.setSelectionRange(nf.value.length, nf.value.length);
      };
      document.getElementById("fsToggleRecall").onclick = () => {
        S.ui.hideFormulas = !S.ui.hideFormulas;
        revealedSet.clear();
        save();
        renderFormulas();
      };
      document.querySelectorAll("[data-fsreveal]").forEach(node => {
        node.onclick = () => {
          if (node.classList.contains("concealed")) {
            revealedSet.add(node.dataset.fsreveal);
            renderFormulas();
          }
        };
      });
    }

    function renderReview() {
      const missed = QS.filter(isWrong);
      const saved = QS.filter(q => !!S.bookmarks[q.id]);
      if (!QS.length) {
        document.getElementById("reviewView").innerHTML = `
          <div class="book-intro">
            <h1>Review</h1>
            <p>Missed questions, saved items, and topic-filtered drills.</p>
          </div>
          <div class="wt-card">
            <h2>Practice questions coming next</h2>
            <p class="wt-sub">All ${totalFormulas} formulas and quick tricks are live in <strong>Sessions</strong> and <strong>Formulas</strong>. In the next step, CAT 2025 QA Slots 1–3 MCQs &amp; TITAs will populate right here automatically.</p>
            <div class="wt-row">
              <button class="btn btn-primary" id="rvGoRecall">Blur &amp; recall formulas</button>
              <button class="btn" id="rvGoSessions">Open sessions</button>
            </div>
          </div>`;
        document.getElementById("rvGoRecall").onclick = () => { S.ui.hideFormulas = true; goView("formulas", { tab: true }); };
        document.getElementById("rvGoSessions").onclick = () => goView("topics", { tab: true });
        return;
      }

      const topics = [...new Set(QS.map(q => q.topic))];
      const snippet = q => {
        const plain = String(q.prompt || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        return plain.length > 82 ? plain.slice(0, 82) + "…" : plain;
      };
      document.getElementById("reviewView").innerHTML = `
        <div class="book-intro">
          <h1>Review</h1>
          <p>Mixed drills, missed items, and saved questions across this chapter.</p>
        </div>
        <div class="wt-card">
          <h2>Quick practice</h2>
          <div style="display:flex; flex-direction:column; gap:10px; margin:10px 0 14px;">
            <select id="rvTopic" class="select">
              <option value="ALL">All topics (${QS.length})</option>
              ${topics.map(t => `<option value="${esc(t)}">${esc(t)} (${QS.filter(q => q.topic === t).length})</option>`).join("")}
            </select>
            <select id="rvStatus" class="select">
              <option value="all">All questions</option>
              <option value="unseen">Unseen only (${QS.filter(q => S.answers[q.id] === undefined).length})</option>
              <option value="wrong">Missed only (${missed.length})</option>
              <option value="saved">Saved only (${saved.length})</option>
            </select>
          </div>
          <div class="wt-row">
            <button class="btn btn-primary" id="rvStart">Start</button>
            <label class="chk" style="margin-left:auto;"><input type="checkbox" id="rvShuf" ${S.ui.shufQ ? "checked" : ""} /> Shuffle</label>
          </div>
        </div>
        <div class="wt-card">
          <h2>More PYQs across exams</h2>
          <p class="wt-sub">Drill all 543 unique SBI, IBPS RRB, RBI Grade A &amp; XAT GA, GK &amp; Computer Aptitude questions live from the shared Mock Portal — zero duplicates.</p>
          <a class="btn" href="../../mock-tests/topic-drill.html?pillar=ga">Open GA / GK Topic Drill →</a>
        </div>
        <div class="wt-card">
          <h2>Missed questions${missed.length ? ` (${missed.length})` : ""}</h2>
          ${missed.length ? `
            <div style="margin:6px 0 14px;">
              ${missed.slice(0, 8).map(q => `<div class="guide-item"><div class="guide-def"><strong>${esc(q.topic)}</strong> · ${esc(snippet(q))}</div></div>`).join("")}
              ${missed.length > 8 ? `<p class="wt-sub" style="margin:8px 0 0;">and ${missed.length - 8} more</p>` : ""}
            </div>
            <button class="btn btn-danger" id="rvRetry">Retry missed</button>`
            : `<p class="wt-sub" style="margin:0;">Nothing missed yet.</p>`}
        </div>`;
      document.getElementById("rvStart").onclick = () => {
        S.ui.topic = document.getElementById("rvTopic").value;
        S.ui.status = document.getElementById("rvStatus").value;
        if (cfg.levels) S.ui.level = "all";
        S.ui.shufQ = document.getElementById("rvShuf").checked;
        if (S.ui.shufQ) shufIds = shuffle(QS.map(q => q.id));
        drillActive = false; drawerOpen = false; idx = 0; peeking = false;
        rebuildList(false);
        if (!ids.length) return toast("No questions match that filter");
        goView("practice", { push: true });
      };
      const rr = document.getElementById("rvRetry");
      if (rr) rr.onclick = () => { navStack.push({ view: "review" }); S.ui.view = "practice"; startWrongDrill(); };
    }

    function renderProgress() {
      const sessions = COURSE ? COURSE.sessions : [];
      const doneSessions = sessions.filter(s => courseProgress(s.id).done).length;
      let ok = 0, no = 0;
      QS.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (isCorrect(q, a) && !S.guesses[q.id]) ok++; else no++; } });
      const done = ok + no;
      const backupStr = JSON.stringify({ app: cfg.key, state: S });
      const listHtml = sessions.map(s => {
        const p = courseProgress(s.id);
        const allSteps = sessionSteps(s);
        const pct = p.done ? 100 : (p.step ? Math.round((p.step / Math.max(1, allSteps.length - 1)) * 100) : 0);
        const qids = sessionQIds(s);
        const qr = qids.filter(id => isCorrect(BY_ID[id], S.answers[id])).length;
        return `<div style="margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.86rem; gap:8px;">
            <span>Session ${s.id}: ${esc(s.title)}</span>
            <span style="color:var(--muted); font-variant-numeric:tabular-nums;">${p.done ? "Done" : `${pct}%`}${qids.length ? ` · ${qr}/${qids.length} Qs` : ""}</span>
          </div>
          <span class="wt-bar" style="margin:5px 0 0;"><i style="width:${pct}%"></i></span>
        </div>`;
      }).join("");

      document.getElementById("progressView").innerHTML = `
        <div class="book-intro">
          <h1>Progress</h1>
          <p>${doneSessions} of ${sessions.length} sessions done · ${totalFormulas} anchors${QS.length ? ` · ${done}/${QS.length} Qs (${done ? Math.round((ok / done) * 100) : 0}%)` : ""}</p>
        </div>
        <div class="wt-card">
          <h2>By session</h2>
          ${listHtml}
        </div>
        <div class="wt-card">
          <h2>Display &amp; backup</h2>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
            <span class="wt-sub" style="margin:0;">Text size</span>
            <div class="seg scale-seg">
              <button type="button" data-sc="sm">S</button>
              <button type="button" data-sc="md">M</button>
              <button type="button" data-sc="lg">L</button>
            </div>
          </div>
          <textarea id="pgBkText" class="note-area" style="min-height:92px; margin-bottom:10px;">${esc(backupStr)}</textarea>
          <div class="wt-row">
            <button class="btn btn-sm btn-primary" id="pgBkCopy">Copy</button>
            <button class="btn btn-sm" id="pgBkRestore">Restore</button>
            <button class="btn btn-sm" id="pgBkDown">Download</button>
            <button class="btn btn-sm btn-danger" id="pgReset" style="margin-left:auto;">Reset</button>
          </div>
        </div>`;
      applyScale(getScale());
      document.querySelectorAll("#progressView [data-sc]").forEach(b => b.onclick = () => setScale(b.dataset.sc));
      document.getElementById("pgBkCopy").onclick = () => {
        const ta = document.getElementById("pgBkText"); ta.select();
        if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => toast("Copied"));
        else { document.execCommand("copy"); toast("Copied"); }
      };
      document.getElementById("pgBkRestore").onclick = () => {
        try {
          const p = JSON.parse(document.getElementById("pgBkText").value);
          const st = (p && p.state) ? p.state : p;
          if (!st || typeof st !== "object") throw new Error();
          S = { ...defaultState(), ...st };
          save(true); renderProgress(); toast("Restored");
        } catch (e) { toast("Invalid backup JSON"); }
      };
      document.getElementById("pgBkDown").onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([backupStr], { type: "application/json" }));
        a.download = `${cfg.key}-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click(); URL.revokeObjectURL(a.href);
      };
      document.getElementById("pgReset").onclick = () => confirmBox(
        `Reset ${cfg.title}?`,
        "This clears completed sessions, notes, saved items, and answers for this chapter only.",
        "Reset",
        () => { S = defaultState(); save(true); renderProgress(); toast("Progress cleared"); },
        true
      );
    }

    function updateTimer() {
      const el = document.getElementById("uTimer");
      if (!el) return;
      if (S.ui.timer === "off") { el.textContent = "Timer off"; return; }
      const val = S.ui.timer === "per_q" ? qSec : S.sessionSeconds;
      el.textContent = (paused ? "⏸ " : "") + fmt(val);
    }

    function renderPractice() {
      const drawer = document.getElementById("drawer");
      drawer.classList.toggle("open", drawerOpen);
      const tSel = document.getElementById("topicSel");
      const qTopics = [...new Set(QS.map(q => q.topic))];
      tSel.innerHTML = `<option value="ALL">All topics (${QS.length})</option>` + qTopics.map(t => `<option value="${esc(t)}">${esc(t)} (${QS.filter(q => q.topic === t).length})</option>`).join("");
      tSel.value = qTopics.includes(S.ui.topic) ? S.ui.topic : "ALL";
      document.getElementById("nAll").textContent = QS.length;
      document.getElementById("nUnseen").textContent = QS.filter(q => S.answers[q.id] === undefined).length;
      document.getElementById("nWrong").textContent = QS.filter(isWrong).length;
      document.getElementById("nSaved").textContent = QS.filter(q => !!S.bookmarks[q.id]).length;
      document.querySelectorAll("[data-st]").forEach(b => b.classList.toggle("active", b.dataset.st === S.ui.status));
      document.querySelectorAll("[data-lv]").forEach(b => b.classList.toggle("active", b.dataset.lv === S.ui.level));
      document.getElementById("tQ").classList.toggle("active", S.ui.timer === "per_q");
      document.getElementById("tTot").classList.toggle("active", S.ui.timer === "session");
      document.getElementById("tOff").classList.toggle("active", S.ui.timer === "off");
      document.getElementById("btnShufOpt").classList.toggle("active", !!S.ui.shufOpt);
      document.getElementById("btnShufQ").classList.toggle("active", !!S.ui.shufQ);

      let ok = 0, no = 0;
      QS.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (isCorrect(q, a) && !S.guesses[q.id]) ok++; else no++; } });
      const att = ok + no;
      document.getElementById("dsOk").textContent = ok;
      document.getElementById("dsNo").textContent = no;
      document.getElementById("dsAtt").textContent = att;
      document.getElementById("dsAcc").textContent = att ? `${Math.round((ok / att) * 100)}%` : "—";
      document.getElementById("dsScore").textContent = (ok - no * 0.25).toFixed(2);
      document.getElementById("bOk").style.width = `${ids.length ? (ids.filter(id => S.answers[id] !== undefined && isCorrect(BY_ID[id], S.answers[id])).length / ids.length) * 100 : 0}%`;
      document.getElementById("bNo").style.width = `${ids.length ? (ids.filter(id => S.answers[id] !== undefined && !isCorrect(BY_ID[id], S.answers[id])).length / ids.length) * 100 : 0}%`;

      const ban = document.getElementById("banner");
      if (drillActive) {
        ban.classList.add("show");
        document.getElementById("bannerTxt").textContent = `Wrong-only drill · ${ids.length} questions`;
        document.getElementById("bannerAct").innerHTML = `<button class="btn btn-sm" id="bExitDrill">Exit drill</button>`;
        document.getElementById("bExitDrill").onclick = () => { drillActive = false; rebuildList(false); render(); };
      } else {
        ban.classList.remove("show");
      }

      const q = curQ();
      const qBody = document.getElementById("qBody");
      const qNav = document.getElementById("qNav");
      const fc = document.getElementById("finishCard");
      if (!q) {
        document.getElementById("uPos").textContent = "0 / 0";
        document.getElementById("uTopic").textContent = "";
        qBody.innerHTML = `<div class="empty"><h3>No questions in this view</h3><p>Reset filters or open a guided session to review concept sheets.</p><button class="btn btn-primary" id="empSessions">Open sessions</button></div>`;
        qNav.style.display = "none";
        fc.classList.remove("show");
        document.getElementById("empSessions").onclick = () => goView("topics", { tab: true });
        return;
      }

      if (q.id !== lastQId) { qSec = 0; lastQId = q.id; S.ui.lastQId = q.id; }
      qNav.style.display = "";
      document.getElementById("uPos").textContent = `${idx + 1} / ${ids.length}`;
      document.getElementById("uTopic").textContent = q.topic;
      document.getElementById("qTags").innerHTML = `<span class="badge-soft">${esc(q.topic)}</span>${q.examTag ? `<span class="badge-soft">${esc(q.examTag)}</span>` : ""}${q.type === "tita" ? `<span class="badge-soft">TITA</span>` : ""}`;
      const bs = document.getElementById("btnSaveQ");
      bs.textContent = S.bookmarks[q.id] ? "Saved" : "Save";
      bs.style.color = S.bookmarks[q.id] ? "var(--warn)" : "";

      const chosen = S.answers[q.id];
      const done = chosen !== undefined;
      const ansOk = done && isCorrect(q, chosen);
      let inputHtml = "";
      if (q.type === "tita") {
        inputHtml = `<div class="tita-row">
          <input id="pTita" class="tita-input ${done ? (ansOk ? "correct" : "wrong") : ""}" placeholder="Type exact numeric answer" value="${done ? esc(chosen) : ""}" />
          <button type="button" class="btn btn-primary" id="pTitaSub">Check</button>
        </div>`;
      } else {
        const order = optOrder(q);
        const letters = "ABCDE";
        inputHtml = `<div class="options">${order.map((oi, dp) => {
          const isC = oi === q.answer;
          const isPick = done && Number(chosen) === oi;
          let cls = "opt-btn";
          if (done && isC) cls += " correct";
          else if (done && isPick && !isC) cls += " wrong";
          return `<div class="opt-row"><button type="button" class="${cls}" data-po="${oi}">
            <span class="opt-key">${letters[dp]}</span><span class="opt-txt math-expr">${q.options[oi]}</span>
            ${done && isC ? `<span class="opt-mark">Correct</span>` : (done && isPick ? `<span class="opt-mark">Wrong</span>` : "")}
          </button></div>`;
        }).join("")}</div>`;
      }

      const expHtml = done ? `<div class="explain ${ansOk ? "ok" : "no"}">
        <div class="exp-head ${ansOk ? "ok" : "no"}">${ansOk ? "Correct." : `Answer: ${q.type === "tita" ? esc(q.answerText ?? q.answer) : "ABCDE"[optOrder(q).indexOf(q.answer)]}`}</div>
        <div class="exp-body math-expr">${q.explanation || ""}</div>
        ${q.hook ? `<div class="exp-hook math-expr">${q.hook}</div>` : ""}
      </div>` : `<div style="margin-top:10px;"><button type="button" class="btn btn-sm btn-quiet" id="bPeek">${peeking ? "Hide hint" : "Show hint"}</button>${peeking && q.hook ? `<div class="exp-hook math-expr" style="margin-top:8px;">${q.hook}</div>` : ""}</div>`;

      qBody.innerHTML = `<div class="q-prompt math-expr">${q.prompt}</div>${inputHtml}${expHtml}`;
      document.querySelectorAll("[data-po]").forEach(b => b.onclick = () => pick(q.id, Number(b.dataset.po)));
      const pt = document.getElementById("pTitaSub");
      if (pt) pt.onclick = () => {
        const val = document.getElementById("pTita").value.trim();
        if (!val) return toast("Enter an answer");
        pick(q.id, val);
      };
      const bp = document.getElementById("bPeek");
      if (bp) bp.onclick = () => { peeking = !peeking; renderPractice(); };
      updateTimer();
      fc.classList.remove("show");
    }

    function renderPalette() {
      const grid = document.getElementById("palGrid");
      grid.innerHTML = ids.map((id, i) => {
        const q = BY_ID[id];
        const a = S.answers[id];
        if (palTab === "unseen" && a !== undefined) return "";
        if (palTab === "wrong" && !isWrong(q)) return "";
        if (palTab === "saved" && !S.bookmarks[id]) return "";
        const cls = ["pal-btn"];
        if (i === idx) cls.push("current");
        if (a !== undefined) cls.push(isCorrect(q, a) ? "ok" : "no");
        if (S.bookmarks[id]) cls.push("saved");
        return `<button type="button" class="${cls.join(" ")}" data-pi="${i}">${i + 1}</button>`;
      }).join("");
      grid.querySelectorAll("[data-pi]").forEach(b => b.onclick = () => {
        idx = Number(b.dataset.pi); peeking = false;
        document.getElementById("palSheet").classList.remove("open");
        save(); render();
      });
    }

    function openRuleForCurrent() {
      const q = curQ();
      const mapIds = q && cfg.ruleMap && cfg.ruleMap[q.topic];
      const list = mapIds ? RULES.filter(r => mapIds.includes(r.id)) : RULES;
      document.getElementById("ruleTitle").textContent = q && mapIds ? q.topic : `${cfg.title} Sheet`;
      document.getElementById("ruleBody").innerHTML = list.map(r => `
        <details class="chapter" open>
          <summary>${esc(r.title)}</summary>
          <div class="chapter-body">
            ${r.trick ? `<div class="lesson-tip" style="margin:0 0 10px;"><strong>Memory hook:</strong> ${r.trick}</div>` : ""}
            ${(r.formulas || []).map(f => `<div class="formula-item"><div class="formula-label">${f.label}</div><div class="formula-math math-expr">${f.html}</div></div>`).join("")}
          </div>
        </details>`).join("");
      document.getElementById("ruleModal").classList.add("open");
    }

    function render() {
      const views = ["home", "topics", "topic", "formulas", "review", "progress", "practice"];
      views.forEach(v => {
        const el = document.getElementById(v + "View");
        if (el) el.style.display = S.ui.view === v ? "" : "none";
      });
      const _cn = document.getElementById("crumbNav"); const _bb = document.getElementById("btnBack");
      const _root = (S.ui.view === "home" && !navStack.length);
      if (_cn) _cn.style.display = _root ? "inline-flex" : "none";
      if (_bb) _bb.style.display = _root ? "none" : "inline-grid";
      document.querySelectorAll("#bottomTabs [data-tab]").forEach(b => {
        const active = b.dataset.tab === S.ui.view || (b.dataset.tab === "topics" && S.ui.view === "topic") || (b.dataset.tab === "review" && S.ui.view === "practice");
        b.classList.toggle("active", active);
      });
      if (S.ui.view === "home") renderHome();
      else if (S.ui.view === "topics") renderTopics();
      else if (S.ui.view === "topic") renderTopicLesson();
      else if (S.ui.view === "formulas") renderFormulas();
      else if (S.ui.view === "review") renderReview();
      else if (S.ui.view === "progress") renderProgress();
      else if (S.ui.view === "practice") renderPractice();
    }

    // Wire events
    document.getElementById("btnTheme").onclick = toggleTheme;
    document.getElementById("btnBack").onclick = goBack;
    document.getElementById("brandHome").onclick = e => { e.preventDefault(); goView("home", { tab: true }); };
    document.querySelectorAll("#bottomTabs [data-tab]").forEach(b => b.onclick = () => goView(b.dataset.tab, { tab: true }));
    document.getElementById("btnFilters").onclick = () => { drawerOpen = !drawerOpen; render(); };
    document.getElementById("btnPal").onclick = () => { renderPalette(); document.getElementById("palSheet").classList.add("open"); };
    document.getElementById("btnClosePal").onclick = () => document.getElementById("palSheet").classList.remove("open");
    document.getElementById("uTimer").onclick = () => { paused = !paused; updateTimer(); };
    document.getElementById("tQ").onclick = () => { S.ui.timer = "per_q"; paused = false; save(); updateTimer(); };
    document.getElementById("tTot").onclick = () => { S.ui.timer = "session"; paused = false; save(); updateTimer(); };
    document.getElementById("tOff").onclick = () => { S.ui.timer = "off"; save(); updateTimer(); };
    document.getElementById("topicSel").onchange = e => { S.ui.topic = e.target.value; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); };
    document.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { S.ui.status = b.dataset.st; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); });
    document.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { S.ui.level = b.dataset.lv; S.ui.topic = "ALL"; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); });
    document.getElementById("searchEl").oninput = e => { qStr = e.target.value; idx = 0; rebuildList(false); render(); };
    document.getElementById("btnShufOpt").onclick = () => { S.ui.shufOpt = !S.ui.shufOpt; optCache = {}; save(); render(); };
    document.getElementById("btnShufQ").onclick = () => { S.ui.shufQ = !S.ui.shufQ; if (S.ui.shufQ) shufIds = shuffle(QS.map(q => q.id)); idx = 0; save(); rebuildList(false); render(); };
    document.getElementById("btnDrawerProg").onclick = () => goView("progress", { tab: true });
    document.getElementById("btnRetryWrongDrawer").onclick = () => startWrongDrill();
    document.getElementById("btnRuleQ").onclick = openRuleForCurrent;
    document.getElementById("btnSaveQ").onclick = () => {
      const q = curQ(); if (!q) return;
      if (S.bookmarks[q.id]) { delete S.bookmarks[q.id]; toast("Removed"); } else { S.bookmarks[q.id] = true; toast("Saved"); }
      save(); render();
    };
    document.getElementById("btnMark").onclick = () => {
      const q = curQ(); if (!q) return;
      S.bookmarks[q.id] = true; save();
      if (idx < ids.length - 1) { idx++; peeking = false; }
      render();
    };
    document.getElementById("btnClear").onclick = clearOne;
    document.getElementById("btnPrev").onclick = () => { if (idx > 0) { idx--; peeking = false; save(); render(); } };
    document.getElementById("btnNext").onclick = () => { if (idx < ids.length - 1) { idx++; peeking = false; save(); render(); } };
    document.querySelectorAll("[data-pt]").forEach(b => b.onclick = () => {
      palTab = b.dataset.pt;
      document.querySelectorAll("[data-pt]").forEach(x => x.classList.toggle("active", x === b));
      renderPalette();
    });
    document.getElementById("btnJump").onclick = () => {
      const n = parseInt(document.getElementById("jumpEl").value, 10);
      if (!n || n < 1 || n > ids.length) return toast(`1–${ids.length}`);
      document.getElementById("jumpEl").value = ""; idx = n - 1; peeking = false;
      document.getElementById("palSheet").classList.remove("open"); save(); render();
    };
    document.getElementById("btnNextNew").onclick = () => {
      for (let off = 1; off <= ids.length; off++) {
        const i = (idx + off) % ids.length;
        if (S.answers[ids[i]] === undefined) { idx = i; peeking = false; document.getElementById("palSheet").classList.remove("open"); save(); render(); return; }
      }
      toast("All answered");
    };
    document.querySelectorAll(".drawer [data-sc]").forEach(b => b.onclick = () => setScale(b.dataset.sc));

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { document.querySelectorAll(".modal-bg.open, .sheet-backdrop.open").forEach(m => m.classList.remove("open")); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (["input", "textarea", "select"].includes((e.target.tagName || "").toLowerCase())) return;
      if (document.querySelector(".modal-bg.open, .sheet-backdrop.open")) return;
      if (S.ui.view === "topic") {
        if (e.key === "ArrowLeft") { const p = document.getElementById("ssPrev"); if (p && !p.disabled) { e.preventDefault(); p.click(); } return; }
        if (e.key === "ArrowRight") { const n = document.getElementById("ssNext") || document.getElementById("sdNext") || document.getElementById("gpNext") || document.getElementById("gpStart"); if (n) { e.preventDefault(); n.click(); } return; }
      }
    });

    setInterval(() => {
      if (document.hidden || paused || S.ui.view !== "practice" || document.querySelector(".modal-bg.open")) return;
      const q = curQ(); if (!q || S.ui.timer === "off") return;
      if (S.ui.timer === "per_q") { if (S.answers[q.id] === undefined) { qSec++; updateTimer(); } }
      else { S.sessionSeconds++; updateTimer(); }
    }, 1000);
    window.addEventListener("storage", e => {
      if (e.key === THEME_KEY || e.key === FALLBACK_THEME_KEY) applyTheme(getTheme());
      else if (e.key === SCALE_KEY || e.key === FALLBACK_SCALE_KEY) applyScale(getScale());
    });
    window.addEventListener("beforeunload", () => save(true));

    if (S.ui.shufQ) shufIds = shuffle(QS.map(q => q.id));
    rebuildList(false);
    if (S.ui.lastQId !== null) { const p = ids.indexOf(S.ui.lastQId); if (p >= 0) idx = p; }
    render();
  };
})();

