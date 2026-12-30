/* Standalone Practice + Study Engine (copied cleanly into /grammar, /idioms, /reading) */
(function () {
  const GAPS = [0, 1, 3, 7, 16, 35];
  const THEME_KEY = "english.theme";
  const LEGACY_THEME_KEY = "wordTrainer.theme";
  const SCALE_KEY = "english.scale";
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6"/></svg>'
  };
  function speakText(text) {
    try {
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\s+vs\.\s+/g, " versus "));
      u.lang = "en-US"; u.rate = 0.88;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  }

  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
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
      const t = (localStorage.getItem("mtt-theme") || localStorage.getItem("mockTestThemeV1") || localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY) || "").replace(/"/g, "").trim();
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
    try {
      ["mtt-theme", "english.theme", "quants.theme", "reasoning.theme", "gk.theme", "wordTrainer.theme"].forEach(k => localStorage.setItem(k, next));
      localStorage.setItem("mockTestThemeV1", JSON.stringify(next));
    } catch (e) {}
  }
  function getScale() {
    try {
      const s = localStorage.getItem(SCALE_KEY);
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
      answers: {}, history: {}, bookmarks: {}, guesses: {}, notes: {}, cards: {}, readTopics: {}, course: {}, days: {},
      streak: { current: 0, best: 0 }, sessionSeconds: 0,
      ui: { view: "home", mode: "mcq", level: "all", topic: "ALL", status: "all", timer: "per_q", shufOpt: false, shufQ: false, lastQId: null, lessonTopic: null, lastSession: null, guidePage: null, progTab: "session" }
    };
  }

  function loadState(key, legacyKey) {
    try {
      let raw = localStorage.getItem(key);
      if (!raw && legacyKey) raw = localStorage.getItem(legacyKey);
      if (raw) {
        const p = JSON.parse(raw), d = defaultState();
        return { ...d, ...p, readTopics: { ...(p.readTopics || {}) }, course: { ...(p.course || {}) }, days: { ...(p.days || {}) }, streak: { ...d.streak, ...(p.streak || {}) }, ui: { ...d.ui, ...(p.ui || {}) } };
      }
    } catch (e) {}
    return defaultState();
  }

  window.startSite = function (cfg) {
    const QS = cfg.questions || [];
    const RULES = cfg.rules || [];
    const LESSONS = cfg.lessons || {};
    const COURSE = cfg.course || null;
    const BY_ID = Object.create(null);
    QS.forEach(q => { BY_ID[q.id] = q; });
    const rawTopics = [...new Set(QS.map(q => q.topic))];
    const ORDERED_TOPICS = Array.isArray(cfg.topicOrder)
      ? cfg.topicOrder.filter(t => rawTopics.includes(t)).concat(rawTopics.filter(t => !cfg.topicOrder.includes(t)))
      : rawTopics;

    let S = loadState(cfg.key, cfg.legacyKey);
    let saveT = null;
    const save = (now = false) => {
      const go = () => { try { localStorage.setItem(cfg.key, JSON.stringify(S)); } catch (e) {} };
      if (saveT) clearTimeout(saveT);
      if (now) go(); else saveT = setTimeout(go, 100);
    };

    let qStr = "", ids = [], idx = 0, drawerOpen = false, palTab = "all";
    let drillActive = false, drillIds = [], peeking = false, flipped = false, noteOpen = null;
    let shufIds = [], optCache = {}, elim = {}, paused = false, qSec = 0, lastQId = null;
    let navStack = [];
    let sessionWrongTries = Object.create(null);
    let sessionPeek = Object.create(null);

    document.getElementById("app").innerHTML = `
      <header class="top">
        <div class="top-left">
          <nav class="crumb-nav" id="crumbNav" style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;" aria-label="Breadcrumb">
            <a href="../../" style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--ink);text-decoration:none;">OpenPrep</a>
            <span style="color:var(--muted);opacity:0.55;">/</span>
            <a href="../index.html" style="font-family:var(--serif);font-size:16.5px;font-weight:500;color:var(--muted);text-decoration:none;">English</a>
          </nav>
          <button class="icon-btn round" id="btnBack" type="button" aria-label="Back" style="display:none;">${ICON.back}</button>
        </div>
        <div class="top-center">
          <a class="brand" href="#home" id="brandHome">${esc(cfg.title)}</a>
        </div>
        <div class="top-right">
          <button class="icon-btn round" id="btnTheme" type="button"></button>
        </div>
      </header>

      <main class="page has-tabs">
        <!-- HOME VIEW (Word Trainer-style landing) -->
        <section id="homeView" style="display:none;"></section>

        <!-- TOPICS VIEW (merged guide + practice) -->
        <section id="topicsView" style="display:none;"></section>

        <!-- SINGLE TOPIC LESSON VIEW (read -> practise) -->
        <section id="topicView" style="display:none;"></section>

        <!-- REVIEW HUB VIEW (matches Word Trainer) -->
        <section id="reviewView" style="display:none;"></section>

        <!-- PROGRESS & BACKUP VIEW -->
        <section id="progressView" style="display:none;"></section>

        <!-- PRACTICE VIEW -->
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
            ${cfg.flashcards ? `<div class="drawer-row"><span class="drawer-label">Format</span><div class="seg"><button id="mMcq">Quiz</button><button id="mCards">Cards</button></div></div>` : ""}

            <div class="drawer-row">
              <span class="drawer-label">Topic</span>
              <select id="topicSel" class="select"></select>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Show</span>
              <div class="pills">
                <button class="pill" data-st="all">All <span id="nAll"></span></button>
                <button class="pill" data-st="unseen">New <span id="nUnseen"></span></button>
                ${cfg.flashcards ? `<button class="pill" data-st="due">Due <span id="nDue"></span></button>` : ""}
                <button class="pill" data-st="wrong">Wrong <span id="nWrong"></span></button>
                <button class="pill" data-st="saved">Saved <span id="nSaved"></span></button>
              </div>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Search</span>
              <input id="searchEl" class="input" placeholder="Word, topic, source…" />
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Timer</span>
              <div class="seg">
                <button id="tQ">Per Q</button>
                <button id="tTot">Total</button>
                <button id="tOff">Off</button>
              </div>
              <button class="text-btn" id="btnShufOpt">Shuffle A–D</button>
              <button class="text-btn" id="btnShufQ">Shuffle Qs</button>
            </div>

            <div class="drawer-row">
              <span class="drawer-label">Text</span>
              <div class="seg scale-seg">
                <button type="button" data-sc="sm" aria-label="Small text">S</button>
                <button type="button" data-sc="md" aria-label="Default text">M</button>
                <button type="button" data-sc="lg" aria-label="Large text">L</button>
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
                <button class="btn btn-sm btn-quiet" id="btnRuleQ">Rule</button>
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

      <!-- BOTTOM TAB BAR (4 clean tabs) -->
      <nav class="bottom-tabs" id="bottomTabs" aria-label="Section navigation">
        <button type="button" data-tab="home">Home</button>
        <button type="button" data-tab="topics">${COURSE ? "Sessions" : "Topics"}</button>
        <button type="button" data-tab="review">Review</button>
        <button type="button" data-tab="progress">Progress</button>
      </nav>

      <!-- SLIDE-OVER PALETTE -->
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

      <!-- MODALS -->
      <div class="modal-bg" id="ruleModal"><div class="modal">
        <div class="modal-head"><h2 id="ruleTitle">Rule</h2><button class="btn btn-sm btn-quiet" data-close="ruleModal">Close</button></div>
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
    document.querySelectorAll(".modal-bg").forEach(m => m.onclick = e => { if (e.target === m) m.classList.remove("open"); });
    document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => document.getElementById(b.dataset.close).classList.remove("open"));
    document.getElementById("palSheet").onclick = e => { if (e.target.id === "palSheet") e.target.classList.remove("open"); };

    const cardStat = id => S.cards[id] || { box: 0, due: 0, seen: 0, miss: 0 };
    const isDue = q => { const c = cardStat(q.id); return c.seen > 0 && c.due <= today(); };
    const isWrong = q => { const a = S.answers[q.id]; return a !== undefined && (a !== q.answer || !!S.guesses[q.id]); };
    const lvPool = () => (!cfg.levels || S.ui.level === "all") ? QS : QS.filter(q => q.level === S.ui.level);
    const curQ = () => ids.length ? BY_ID[ids[idx]] : null;
    const optOrder = q => { if (!S.ui.shufOpt) return [0, 1, 2, 3]; if (!optCache[q.id]) optCache[q.id] = shuffle([0, 1, 2, 3]); return optCache[q.id]; };

    function confirmBox(title, msg, okTxt, fn, danger) {
      document.getElementById("cTitle").textContent = title;
      document.getElementById("cMsg").textContent = msg;
      const b = document.getElementById("cOk");
      b.textContent = okTxt; b.className = danger ? "btn btn-danger" : "btn btn-primary";
      b.onclick = () => { document.getElementById("confirmModal").classList.remove("open"); fn(); };
      document.getElementById("confirmModal").classList.add("open");
    }

    function rebuildList(keep = true) {
      const prev = ids[idx];
      if (drillActive) {
        ids = drillIds.filter(id => !!BY_ID[id]);
      } else {
        const t = qStr.trim().toLowerCase();
        ids = lvPool().filter(q => {
          if (S.ui.topic !== "ALL" && q.topic !== S.ui.topic) return false;
          const a = S.answers[q.id];
          if (S.ui.status === "unseen" && a !== undefined) return false;
          if (S.ui.status === "due" && !isDue(q)) return false;
          if (S.ui.status === "wrong" && !isWrong(q)) return false;
          if (S.ui.status === "saved" && !S.bookmarks[q.id]) return false;
          if (S.ui.status === "pyq" && !isPyq(q)) return false;
          if (t && !`${q.topic} ${q.subtag || ""} ${q.source || ""} ${q.prompt} ${q.options.join(" ")}`.toLowerCase().includes(t)) return false;
          return true;
        }).map(q => q.id);
        if (S.ui.shufQ) {
          const set = new Set(ids), head = shufIds.filter(id => set.has(id)), hs = new Set(head);
          ids = head.concat(ids.filter(id => !hs.has(id)));
        }
      }
      if (keep && prev !== undefined) { const p = ids.indexOf(prev); if (p >= 0) idx = p; }
      if (idx >= ids.length) idx = Math.max(0, ids.length - 1);
    }

    function applyBackupText(txt, closeModalId) {
      const p = JSON.parse(txt), d = defaultState();
      let nx = null;
      if (p && p.app === "english.all" && p.sites && p.sites[cfg.key]) {
        nx = p.sites[cfg.key];
      } else if (p && p.state && p.state.practiceAnswers) {
        const valid = new Set(QS.map(q => String(q.id)));
        const st = defaultState();
        Object.entries(p.state.practiceAnswers || {}).forEach(([id, a]) => { if (valid.has(String(id))) st.answers[id] = a; });
        Object.entries(p.state.history || {}).forEach(([id, h]) => { if (valid.has(String(id))) st.history[id] = h; });
        Object.entries(p.state.bookmarks || {}).forEach(([id, v]) => { if (valid.has(String(id))) st.bookmarks[id] = v; });
        Object.entries(p.state.notes || {}).forEach(([id, v]) => { if (valid.has(String(id))) st.notes[id] = v; });
        nx = st;
      } else {
        nx = p.state || p;
        if (!nx || typeof nx.answers !== "object") throw new Error("Invalid backup");
      }
      S = { ...d, ...nx, streak: { ...d.streak, ...(nx.streak || {}) }, ui: { ...d.ui, ...(nx.ui || {}) } };
      save(true);
      if (closeModalId) document.getElementById(closeModalId).classList.remove("open");
      rebuildList(false); render(); toast("Restored");
    }

    function topicSummary() {
      return ORDERED_TOPICS.map(t => {
        const qs = QS.filter(q => q.topic === t);
        let c = 0, w = 0;
        qs.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (a === q.answer && !S.guesses[q.id]) c++; else w++; } });
        const d = c + w;
        const lesson = LESSONS[t] || {};
        return { t, label: lesson.title || t, tot: qs.length, c, w, d, acc: d ? Math.round((c / d) * 100) : null, read: !!(S.readTopics && S.readTopics[t]) };
      });
    }

    let isRestoringHistory = false, histDepth = 0;
    function pushViewHistory(v, replace) {
      if (isRestoringHistory) return;
      try {
        const st = { mttAppNav: 1, key: cfg.key, view: v, lessonTopic: S.ui.lessonTopic, lastSession: S.ui.lastSession, guidePage: S.ui.guidePage, topic: S.ui.topic, drillActive };
        if (replace) history.replaceState(st, "", window.location.href);
        else {
          const cur = history.state;
          if (cur && cur.mttAppNav && cur.key === cfg.key && cur.view === st.view && cur.lessonTopic === st.lessonTopic && cur.lastSession === st.lastSession && cur.guidePage === st.guidePage) return;
          history.pushState(st, "", window.location.href);
          histDepth++;
        }
      } catch (e) {}
    }
    window.addEventListener("popstate", e => {
      if (histDepth > 0) histDepth--;
      const st = e.state;
      if (!st || !st.mttAppNav || st.key !== cfg.key) {
        if (S.ui.view === "home") return;
        isRestoringHistory = true;
        drillActive = false; S.ui.view = "home"; navStack = [];
        save(); render(); window.scrollTo(0, 0);
        isRestoringHistory = false;
        return;
      }
      isRestoringHistory = true;
      S.ui.view = st.view || "home";
      if (st.lessonTopic !== undefined) S.ui.lessonTopic = st.lessonTopic;
      if (st.lastSession !== undefined) S.ui.lastSession = st.lastSession;
      if (st.guidePage !== undefined) S.ui.guidePage = st.guidePage;
      if (S.ui.view === "practice") {
        S.ui.topic = st.topic || S.ui.topic;
        drillActive = !!st.drillActive;
        rebuildList(true);
      } else {
        drillActive = false;
      }
      save(); render(); window.scrollTo(0, 0);
      isRestoringHistory = false;
    });
    pushViewHistory(S.ui.view || "home", true);

    function goView(v, opts = {}) {
      const cur = S.ui.view;
      if (opts.tab) {
        navStack = [];
      } else if (opts.push && (cur !== v || (v === "topic" && (S.ui.lessonTopic !== opts.topic || S.ui.guidePage !== opts.guidePage)))) {
        navStack.push({ view: cur, lessonTopic: S.ui.lessonTopic, lastSession: S.ui.lastSession, guidePage: S.ui.guidePage, topic: S.ui.topic, drillActive });
      }
      if (opts.topic !== undefined && v === "topic") S.ui.lessonTopic = opts.topic;
      if (opts.session !== undefined) S.ui.lastSession = opts.session;
      if (opts.guidePage !== undefined) S.ui.guidePage = opts.guidePage;
      else if (v === "topic" && opts.session !== undefined) S.ui.guidePage = null;
      S.ui.view = v;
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
        if (prev.lessonTopic !== undefined) S.ui.lessonTopic = prev.lessonTopic;
        if (prev.lastSession !== undefined) S.ui.lastSession = prev.lastSession;
        if (prev.guidePage !== undefined) S.ui.guidePage = prev.guidePage;
        if (prev.view === "practice") {
          S.ui.topic = prev.topic || S.ui.topic;
          drillActive = !!prev.drillActive;
          rebuildList(true);
        } else {
          drillActive = false;
        }
        save(); render(); window.scrollTo(0, 0);
        return;
      }
      if (S.ui.view === "topic") { goView("topics", { tab: true }); return; }
      if (S.ui.view === "home") { location.href = "../index.html"; return; }
      goView("home", { tab: true });
    }

    function courseProgress(sid) {
      if (!S.course) S.course = {};
      if (!S.course[sid]) S.course[sid] = { step: 0, done: false, best: 0 };
      return S.course[sid];
    }
    function findSession(sid) {
      if (!COURSE || !Array.isArray(COURSE.sessions)) return null;
      return COURSE.sessions.find(s => s.id === Number(sid)) || null;
    }
    function sessionSteps(s) {
      return (s.steps || []).concat([{ kind: "done" }]);
    }
    function sessionQIds(s) {
      return (s.steps || []).filter(st => st.kind === "quiz" && BY_ID[st.qid]).map(st => st.qid);
    }

    function openTopicPractice(t, mode = "mcq") {
      if (cfg.flashcards) S.ui.mode = mode;
      S.ui.topic = t; S.ui.status = "all"; if (cfg.levels) S.ui.level = "all";
      drillActive = false; drawerOpen = false; idx = 0; peeking = false; flipped = false;
      rebuildList(false);
      goView("practice", { push: true });
    }

    function renderHome() {
      const tot = QS.length;
      let ok = 0, no = 0;
      QS.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (a === q.answer && !S.guesses[q.id]) ok++; else no++; } });
      const done = ok + no;
      const acc = done ? Math.round((ok / done) * 100) : null;
      const wrongCount = QS.filter(isWrong).length;
      const savedCount = QS.filter(q => !!S.bookmarks[q.id]).length;
      const dueCount = cfg.flashcards ? QS.filter(isDue).length : 0;
      const pct = tot ? Math.round((done / tot) * 100) : 0;
      const lastT = !COURSE && S.ui.lessonTopic && ORDERED_TOPICS.includes(S.ui.lessonTopic) ? S.ui.lessonTopic : null;
      const lastLabel = lastT ? ((LESSONS[lastT] && LESSONS[lastT].title) || lastT) : null;
      const lastS = COURSE && S.ui.lastSession ? findSession(S.ui.lastSession) : null;
      const lastSP = lastS ? courseProgress(lastS.id) : null;
      const resumeS = lastS && lastSP && !lastSP.done && lastSP.step > 0;
      const days = S.days || {};
      const td = today();
      let stDays = 0;
      if (days[td] || days[td - 1]) {
        let cur = days[td] ? td : td - 1;
        while (days[cur]) { stDays++; cur--; }
      }
      const rhythm = stDays
        ? (days[td]
            ? `${stDays === 1 ? "Good to see you today" : `Day ${stDays} in a row`}${ok ? ` · ${ok} right` : ""}`
            : `${stDays}-day streak waiting for you${ok ? ` · ${ok} right` : ""}`)
        : (ok ? `${ok} right so far` : "");
      const subText = lastS
        ? `Session ${lastS.id}: ${esc(lastS.title)}${done ? ` · ${done} of ${tot} done` : ""}`
        : `${lastLabel ? `Last topic: ${esc(lastLabel)} · ` : ""}${done ? `${done} of ${tot} attempted${acc !== null ? ` · ${acc}% accuracy` : ""}` : `${tot} questions across ${COURSE ? COURSE.sessions.length + " sessions" : ORDERED_TOPICS.length + " topics"}.`}`;
      const btnText = resumeS ? "Continue" : COURSE ? "Open sessions" : lastT ? "Open topic" : done ? "Continue" : "Open topics";
      document.getElementById("homeView").innerHTML = `
        <div class="wt-hero">
          <p class="eyebrow">Welcome back</p>
          <h1>${esc(cfg.title)}</h1>
          ${rhythm ? `<p class="small" style="margin:-8px 0 16px; font-size:13px; color:var(--muted);">${esc(rhythm)}</p>` : ""}
        </div>
        <div class="wt-card">
          <h2>${resumeS || done || lastT ? "Where you left off" : "Start exploring"}</h2>
          <p class="wt-sub">${subText}</p>
          <span class="wt-bar"><i style="width:${pct}%"></i></span>
          <div class="wt-row">
            <button class="btn btn-primary" id="hmGoPractice">${btnText}</button>
            ${cfg.flashcards ? `<button class="btn" id="hmGoCards">Flashcards</button>` : ""}
          </div>
        </div>
        ${COURSE && !Object.keys(S.course || {}).length && COURSE.intro && COURSE.intro[0] ? `<div class="wt-card"><h2>New here?</h2><p class="wt-sub">Two minutes on how these sessions work.</p><button class="btn" id="hmStartHere">Start here</button></div>` : ""}
        <div class="wt-card">
          <h2>${wrongCount ? `${wrongCount} to review` : "Review &amp; practice"}</h2>
          <p class="wt-sub">${cfg.flashcards ? `${dueCount} flashcards due · ` : ""}${savedCount} saved · ${Math.max(0, tot - done)} unseen</p>
          <button class="btn" id="hmGoReview">Go to review</button>
        </div>`;
      document.getElementById("hmGoPractice").onclick = () => {
        if (resumeS) goView("topic", { push: true, session: lastS.id, guidePage: null });
        else if (COURSE) goView("topics", { tab: true });
        else if (lastT) goView("topic", { push: true, topic: lastT });
        else if (done) { if (cfg.flashcards) S.ui.mode = "mcq"; drillActive = false; goView("practice", { push: true }); }
        else goView("topics", { tab: true });
      };
      const hsh = document.getElementById("hmStartHere");
      if (hsh) hsh.onclick = () => goView("topic", { push: true, guidePage: COURSE.intro[0].id });
      const hc = document.getElementById("hmGoCards");
      if (hc) hc.onclick = () => { S.ui.mode = "cards"; S.ui.topic = "ALL"; S.ui.status = "all"; flipped = false; drillActive = false; rebuildList(false); goView("practice", { push: true }); };
      document.getElementById("hmGoReview").onclick = () => goView("review", { tab: true });
    }

    function renderReview() {
      const missed = QS.filter(isWrong);
      const due = cfg.flashcards ? QS.filter(isDue) : [];
      const saved = QS.filter(q => !!S.bookmarks[q.id]);
      const topics = ORDERED_TOPICS;
      const preview = missed.slice(0, 8);
      const snippet = q => {
        const plain = String(q.prompt || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        return plain.length > 82 ? plain.slice(0, 82) + "…" : plain;
      };
      document.getElementById("reviewView").innerHTML = `
        <div class="book-intro">
          <h1>Review</h1>
          <p>Mixed drills, missed items, and saved questions across every chapter.</p>
        </div>
        ${cfg.flashcards ? `<div class="wt-card">
          <h2>${due.length} due today</h2>
          <p class="wt-sub">Missed cards return the same day. Known ones return after 1, 3, 7, 16, and 35 days.</p>
          <button class="btn btn-primary" id="rvDue" ${due.length ? "" : "disabled"}>Review due cards</button>
        </div>` : ""}
        <div class="wt-card">
          <h2>Quick practice</h2>
          <div style="display:flex; flex-direction:column; gap:10px; margin:10px 0 14px;">
            <select id="rvTopic" class="select" aria-label="Topic">
              <option value="ALL">All topics (${QS.length})</option>
              ${topics.map(t => `<option value="${esc(t)}">${esc(t)} (${QS.filter(q => q.topic === t).length})</option>`).join("")}
            </select>
            <select id="rvStatus" class="select" aria-label="Filter">
              <option value="all">All questions</option>
              <option value="unseen">Unseen only (${QS.filter(q => S.answers[q.id] === undefined).length})</option>
              <option value="wrong">Missed only (${missed.length})</option>
              <option value="saved">Saved only (${saved.length})</option>
              ${cfg.flashcards ? `<option value="due">Due cards (${due.length})</option>` : ""}
            </select>
            ${cfg.flashcards ? `<select id="rvMode" class="select" aria-label="Format">
              <option value="mcq">Multiple-choice quiz</option>
              <option value="cards">Flashcards</option>
            </select>` : ""}
          </div>
          <div class="wt-row">
            <button class="btn btn-primary" id="rvStart">Start</button>
            <label class="chk" style="margin-left:auto;"><input type="checkbox" id="rvShuf" ${S.ui.shufQ ? "checked" : ""} /> Shuffle</label>
          </div>
        </div>
        <div class="wt-card">
          <h2>Missed questions${missed.length ? ` (${missed.length})` : ""}</h2>
          ${missed.length ? `
            <div style="margin:6px 0 14px;">
              ${preview.map(q => `<div class="guide-item"><div class="guide-def"><strong>${esc(q.topic)}</strong> · ${esc(snippet(q))}</div></div>`).join("")}
              ${missed.length > preview.length ? `<p class="wt-sub" style="margin:8px 0 0;">and ${missed.length - preview.length} more</p>` : ""}
            </div>
            <button class="btn btn-danger" id="rvRetry">Retry missed</button>`
            : `<p class="wt-sub" style="margin:0;">Nothing missed yet.</p>`}
        </div>`;
      const rd = document.getElementById("rvDue");
      if (rd) rd.onclick = () => {
        S.ui.mode = "cards"; S.ui.topic = "ALL"; S.ui.status = "due"; if (cfg.levels) S.ui.level = "all";
        drillActive = false; drawerOpen = false; idx = 0; flipped = false; rebuildList(false);
        goView("practice", { push: true });
      };
      document.getElementById("rvStart").onclick = () => {
        S.ui.topic = document.getElementById("rvTopic").value;
        S.ui.status = document.getElementById("rvStatus").value;
        if (cfg.levels) S.ui.level = "all";
        if (cfg.flashcards) S.ui.mode = document.getElementById("rvMode").value;
        S.ui.shufQ = document.getElementById("rvShuf").checked;
        if (S.ui.shufQ) shufIds = shuffle(QS.map(q => q.id));
        drillActive = false; drawerOpen = false; idx = 0; peeking = false; flipped = false;
        rebuildList(false);
        if (!ids.length) { toast("No questions match that filter"); return; }
        goView("practice", { push: true });
      };
      const rr = document.getElementById("rvRetry");
      if (rr) rr.onclick = () => { navStack.push({ view: "review" }); S.ui.view = "practice"; startWrongDrill(); };
    }

    function renderTopics() {
      if (COURSE && Array.isArray(COURSE.chapters)) {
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
          const open = last ? (last >= from && last <= to) : ci === 0;
          const cards = inside.map(s => {
            const p = courseProgress(s.id);
            const allSteps = sessionSteps(s);
            const pct = p.step ? Math.round((p.step / Math.max(1, allSteps.length - 1)) * 100) : (p.done ? 100 : 0);
            const status = p.step ? `In progress, step ${p.step + 1}` : p.done ? `Completed, best ${p.best}%` : "Not started";
            const qcnt = sessionQIds(s).length;
            return `<div class="wt-card">
              <p class="eyebrow">Session ${s.id} · ${status}</p>
              <h2>${esc(s.title)}</h2>
              <p class="wt-sub" style="margin-bottom:10px;">${esc(s.summary || "")}${qcnt ? ` · ${qcnt} questions` : ""}</p>
              <span class="wt-bar" style="margin:6px 0 14px;"><i style="width:${pct}%"></i></span>
              <div class="wt-row">
                <button class="btn btn-primary btn-sm" data-sopen="${s.id}">${p.step ? "Continue" : p.done ? "Study again" : "Start"}</button>
                ${p.step ? `<button class="btn btn-sm" data-sreset="${s.id}">Start over</button>` : ""}
              </div>
            </div>`;
          }).join("");
          return `<details class="wt-chapter" ${open ? "open" : ""}>
            <summary><span class="eyebrow">Chapter ${ci + 1}</span><h2>${esc(title)}</h2></summary>
            ${cards}
          </details>`;
        }).join("");
        document.getElementById("topicsView").innerHTML = `
          <div class="book-intro">
            <h1>Sessions</h1>
            <p>${COURSE.chapters.length} chapters · ${COURSE.sessions.length} short sessions · read a card, answer a quick check, keep going.</p>
          </div>${introHtml}${chHtml}`;
        document.querySelectorAll("[data-gpage]").forEach(b => b.onclick = () => {
          goView("topic", { push: true, guidePage: b.dataset.gpage });
        });
        document.querySelectorAll("[data-sopen]").forEach(b => b.onclick = () => {
          goView("topic", { push: true, session: Number(b.dataset.sopen), guidePage: null });
        });
        document.querySelectorAll("[data-sreset]").forEach(b => b.onclick = () => {
          const p = courseProgress(Number(b.dataset.sreset));
          p.step = 0; save(); renderTopics();
        });
        return;
      }
      const rows = topicSummary();
      document.getElementById("topicsView").innerHTML = `
        <div class="book-intro">
          <h1>Topics</h1>
          <p>Read the note, then practise right underneath — ${rows.length} topics, ${QS.length} questions.</p>
        </div>` + rows.map(r => {
        const l = LESSONS[r.t];
        return `
        <div class="wt-card">
          <p class="eyebrow">${r.d} of ${r.tot} done${r.acc !== null ? ` · ${r.acc}%` : ""}${r.read ? `<span class="topic-read">Read</span>` : ""}</p>
          <h2>${esc(r.label)}</h2>
          ${l && l.summary ? `<p class="wt-sub" style="margin-bottom:10px;">${esc(l.summary)}</p>` : ""}
          <span class="wt-bar"><i style="width:${r.tot ? Math.round((r.d / r.tot) * 100) : 0}%"></i></span>
          <div class="wt-row">
            <button class="btn btn-primary btn-sm" data-tread="${esc(r.t)}">${r.read || r.d ? "Open" : "Start"}</button>
            <button class="btn btn-sm" data-topen="${esc(r.t)}">Practise</button>
            ${r.w ? `<button class="btn btn-danger btn-sm" data-tretry="${esc(r.t)}">Retry ${r.w}</button>` : ""}
          </div>
        </div>`;
      }).join("");
      document.querySelectorAll("[data-tread]").forEach(b => b.onclick = () => {
        goView("topic", { push: true, topic: b.dataset.tread });
      });
      document.querySelectorAll("[data-topen]").forEach(b => b.onclick = () => {
        openTopicPractice(b.dataset.topen, "mcq");
      });
      document.querySelectorAll("[data-tretry]").forEach(b => b.onclick = () => {
        navStack.push({ view: "topics" });
        S.ui.view = "practice"; startWrongDrill(b.dataset.tretry);
      });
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
          ${(pg.sections || []).map(([h, t]) => `<div class="guide-item"><div class="guide-term">${esc(h)}</div><div class="guide-def">${esc(t)}</div></div>`).join("")}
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
          ${(step.text || []).map(line => `<p class="lesson-lead">${esc(line)}</p>`).join("")}
          ${step.tip ? `<div class="lesson-tip">${esc(step.tip)}</div>` : ""}
        </div>`;
      } else if (step.kind === "cards") {
        body = `<div class="wt-card">
          ${step.heading ? `<h2>${esc(step.heading)}</h2>` : ""}
          ${(step.items || []).map(it => {
            const nk = "card:" + it.term;
            const hasNote = !!S.notes[nk];
            const openN = noteOpen === nk || hasNote;
            return `<div class="guide-item">
              <div class="guide-term-row">
                <div class="guide-term">${esc(it.term)}</div>
                ${cfg.speak ? `<button type="button" class="guide-say" data-say="${esc(it.term)}" aria-label="Hear ${esc(it.term)}">${ICON.sound}</button>` : ""}
              </div>
              <div class="guide-def">${esc(it.def)}</div>
              ${it.ex ? `<div class="guide-ex">${esc(it.ex)}</div>` : ""}
              <div class="note-wrap" style="margin-top:6px;">
                <button type="button" class="note-toggle" data-cnote="${esc(nk)}">${hasNote ? "Your note" : "+ Add note / own sentence"}</button>
                ${openN ? `<textarea class="note-area" data-carea="${esc(nk)}" style="min-height:60px;" placeholder="Write a quick note or sentence…">${esc(S.notes[nk] || "")}</textarea>` : ""}
              </div>
            </div>`;
          }).join("")}
          ${step.tip ? `<div class="lesson-tip">${esc(step.tip)}</div>` : ""}
        </div>`;
      } else if (step.kind === "quiz") {
        const q = BY_ID[step.qid];
        if (!q) { body = `<div class="wt-card"><p class="wt-sub">Question unavailable.</p></div>`; }
        else {
          isQuiz = true;
          const chosen = S.answers[q.id];
          const done = chosen !== undefined;
          const tries = sessionWrongTries[q.id] || [];
          const activeWrong = sessionPeek[q.id];
          const order = optOrder(q);
          const optsHtml = order.map((oi, dp) => {
            const isC = oi === q.answer;
            const isPeekW = activeWrong === oi;
            const isSavedW = done && activeWrong === undefined && chosen === oi && !isC;
            const triedWrong = tries.includes(oi);
            let cls = "opt-btn";
            if (isPeekW || isSavedW) cls += " wrong";
            else if (done && activeWrong === undefined && isC) cls += " correct";
            else if (triedWrong) cls += " wrong";
            const mark = (isPeekW || isSavedW) ? "Try again" : (done && activeWrong === undefined && isC) ? "Correct" : (triedWrong ? "Try again" : "");
            return `<div class="opt-row"><button type="button" class="${cls}" data-sq="${q.id}" data-oi="${oi}">
              <span class="opt-key">${"ABCD"[dp]}</span><span class="opt-txt">${esc(q.options[oi])}</span>
              ${mark ? `<span class="opt-mark">${mark}</span>` : ""}
            </button></div>`;
          }).join("");
          const showingWrong = activeWrong !== undefined || (!done && tries.length > 0);
          const expHtml = showingWrong
            ? `<div class="explain no" style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                <span class="exp-head no" style="margin:0;">Not this one. Try again.</span>
                <button type="button" class="btn btn-sm" id="sqReveal">Show answer</button>
              </div>`
            : done ? `<div class="explain ${chosen === q.answer ? "ok" : "no"}">
                <div class="exp-head ${chosen === q.answer ? "ok" : "no"}">${chosen === q.answer ? "Yes." : `Answer: ${"ABCD"[order.indexOf(q.answer)]}`}</div>
                <div class="exp-body">${esc(q.explanation)}</div>
                ${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}
              </div>` : "";
          body = `<div class="wt-card">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <p class="eyebrow" style="margin:0;">${esc(step.label || "Quick check")}</p>
              <button type="button" class="btn btn-sm btn-quiet" id="sqSave" style="${S.bookmarks[q.id] ? "color:var(--warn);" : ""}">${S.bookmarks[q.id] ? "Saved" : "Save"}</button>
            </div>
            <div class="q-prompt" style="margin-top:8px;">${q.prompt}</div>
            <div class="options">${optsHtml}</div>
            ${expHtml}
            <div class="note-wrap">
              <button type="button" class="note-toggle" id="sqNoteBtn">${S.notes[q.id] ? "Your note" : "+ Add note"}</button>
              ${(noteOpen === q.id || S.notes[q.id]) ? `<textarea id="sqNoteArea" class="note-area" style="min-height:60px;" placeholder="Write a note…">${esc(S.notes[q.id] || "")}</textarea>` : ""}
            </div>
          </div>`;
        }
      } else {
        const qids = sessionQIds(s);
        const right = qids.filter(id => S.answers[id] === BY_ID[id].answer).length;
        const missed = qids.filter(id => S.answers[id] !== undefined && S.answers[id] !== BY_ID[id].answer);
        const scorePct = qids.length ? Math.round((right / qids.length) * 100) : 100;
        p.done = true;
        p.best = Math.max(p.best || 0, scorePct);
        p.step = 0;
        save();
        const sIdx = COURSE.sessions.findIndex(x => x.id === s.id);
        const nextS = sIdx >= 0 && sIdx < COURSE.sessions.length - 1 ? COURSE.sessions[sIdx + 1] : null;
        document.getElementById("topicView").innerHTML = `
          <div class="wt-card">
            <p class="eyebrow">Session ${s.id}</p>
            <h1 style="font-family:var(--serif); font-size:calc(30px * var(--scale)); margin:6px 0 10px;">Done.</h1>
            <p class="lesson-lead">${qids.length ? `${right} of ${qids.length} right (${scorePct}%).${missed.length ? ` ${missed.length} worth another look.` : " Every single one right."}` : "All cards covered."}</p>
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
      document.getElementById("ssPrev").onclick = () => { if (p.step > 0) { p.step--; save(); renderTopicLesson(); window.scrollTo(0, 0); } };
      document.getElementById("ssNext").onclick = () => { if (p.step < all.length - 1) { p.step++; save(); renderTopicLesson(); window.scrollTo(0, 0); } };
      document.querySelectorAll("[data-sq]").forEach(b => b.onclick = () => {
        const qid = Number(b.dataset.sq), oi = Number(b.dataset.oi);
        const q = BY_ID[qid];
        if (!q) return;
        if (oi !== q.answer) {
          sessionPeek[qid] = oi;
          if (!sessionWrongTries[qid]) sessionWrongTries[qid] = [];
          if (!sessionWrongTries[qid].includes(oi)) {
            sessionWrongTries[qid].push(oi);
            if (S.answers[qid] === undefined) {
              const h = S.history[qid] || { attempts: 0, right: 0, wrong: 0, everWrong: false, fixed: false, totalTime: 0, lastTime: null };
              h.attempts++; h.wrong++; h.everWrong = true; h.fixed = false;
              S.history[qid] = h;
              if (!S.days) S.days = {};
              S.days[today()] = 1;
              S.streak.current = 0;
              save();
            }
          }
          renderTopicLesson();
          return;
        }
        delete sessionPeek[qid];
        delete sessionWrongTries[qid];
        if (S.answers[qid] !== q.answer) {
          delete S.answers[qid];
          delete S.guesses[qid];
          pick(qid, oi);
        } else {
          renderTopicLesson();
        }
      });
      const sqRev = document.getElementById("sqReveal");
      if (sqRev && isQuiz) sqRev.onclick = () => {
        const q = BY_ID[step.qid];
        const lastWrong = sessionPeek[q.id] !== undefined ? sessionPeek[q.id] : (sessionWrongTries[q.id] || []).slice(-1)[0];
        delete sessionPeek[q.id];
        delete sessionWrongTries[q.id];
        if (S.answers[q.id] === undefined) pick(q.id, lastWrong !== undefined ? lastWrong : (q.answer === 0 ? 1 : 0));
        else renderTopicLesson();
      };
      const sqSav = document.getElementById("sqSave");
      if (sqSav && isQuiz) sqSav.onclick = () => {
        if (S.bookmarks[step.qid]) { delete S.bookmarks[step.qid]; toast("Removed"); }
        else { S.bookmarks[step.qid] = true; toast("Saved"); }
        save(); renderTopicLesson();
      };
      const sqnb = document.getElementById("sqNoteBtn");
      if (sqnb && isQuiz) sqnb.onclick = () => {
        noteOpen = noteOpen === step.qid ? null : step.qid;
        renderTopicLesson();
        if (noteOpen === step.qid) document.getElementById("sqNoteArea")?.focus();
      };
      const sqna = document.getElementById("sqNoteArea");
      if (sqna && isQuiz) sqna.oninput = () => {
        if (sqna.value.trim()) S.notes[step.qid] = sqna.value; else delete S.notes[step.qid];
        save();
      };
      document.querySelectorAll("[data-say]").forEach(b => b.onclick = () => speakText(b.dataset.say));
      document.querySelectorAll("[data-cnote]").forEach(b => b.onclick = () => {
        const k = b.dataset.cnote;
        noteOpen = noteOpen === k ? null : k;
        renderTopicLesson();
        if (noteOpen === k) {
          const el = [...document.querySelectorAll("[data-carea]")].find(x => x.dataset.carea === k);
          if (el) el.focus();
        }
      });
      document.querySelectorAll("[data-carea]").forEach(ta => ta.oninput = () => {
        const k = ta.dataset.carea;
        if (ta.value.trim()) S.notes[k] = ta.value; else delete S.notes[k];
        save();
      });
    }

    function renderTopicLesson() {
      if (COURSE && Array.isArray(COURSE.sessions)) { renderSessionStep(); return; }
      goView("topics", { tab: true });
    }

    function renderProgress() {
      const pMode = COURSE ? (S.ui.progTab === "topic" ? "topic" : "session") : "topic";
      const tRows = topicSummary().sort((a, b) => (a.acc ?? 999) - (b.acc ?? 999) || b.w - a.w);
      const sRows = COURSE ? COURSE.sessions.map(s => {
        const qids = sessionQIds(s);
        const right = qids.filter(id => S.answers[id] === BY_ID[id].answer && !S.guesses[id]).length;
        const doneN = qids.filter(id => S.answers[id] !== undefined).length;
        return { id: s.id, title: s.title, tot: qids.length, d: doneN, acc: doneN ? Math.round((right / doneN) * 100) : null };
      }) : [];
      let ok = 0, no = 0;
      QS.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (a === q.answer && !S.guesses[q.id]) ok++; else no++; } });
      const done = ok + no;
      const backupStr = JSON.stringify({ app: cfg.key, state: S });
      const listHtml = pMode === "session"
        ? sRows.map(r => `
            <div style="margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; font-size:0.86rem; gap:8px;">
                <span>Session ${r.id}: ${esc(r.title)}</span>
                <span style="color:var(--muted); font-variant-numeric:tabular-nums;">${r.d}/${r.tot}${r.acc !== null ? ` · ${r.acc}%` : ""}</span>
              </div>
              <span class="wt-bar" style="margin:5px 0 0;"><i style="width:${r.tot ? Math.round((r.d / r.tot) * 100) : 0}%"></i></span>
            </div>`).join("")
        : tRows.map(r => `
            <div style="margin-bottom:12px;">
              <div style="display:flex; justify-content:space-between; font-size:0.86rem; gap:8px;">
                <span>${esc(r.t)}</span>
                <span style="color:var(--muted); font-variant-numeric:tabular-nums;">${r.d}/${r.tot}${r.acc !== null ? ` · ${r.acc}%` : ""}</span>
              </div>
              <span class="wt-bar" style="margin:5px 0 0;"><i style="width:${r.tot ? Math.round((r.d / r.tot) * 100) : 0}%"></i></span>
            </div>`).join("");
      document.getElementById("progressView").innerHTML = `
        <div class="book-intro">
          <h1>Progress</h1>
          <p>${done} of ${QS.length} attempted · ${done ? Math.round((ok / done) * 100) : 0}% accuracy · Best streak ${S.streak.best || 0}</p>
        </div>
        <div class="wt-card">
          ${COURSE ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
            <span class="wt-sub" style="margin:0;">${pMode === "session" ? `${sRows.length} sessions` : `${tRows.length} topics`}</span>
            <div class="seg scale-seg">
              <button type="button" data-pm="session" class="${pMode === "session" ? "active" : ""}">By session</button>
              <button type="button" data-pm="topic" class="${pMode === "topic" ? "active" : ""}">By topic</button>
            </div>
          </div>` : ""}
          ${listHtml}
        </div>
        <div class="wt-card">
          <h2>Display</h2>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <span class="wt-sub" style="margin:0;">Reading text size (synced across sections)</span>
            <div class="seg scale-seg">
              <button type="button" data-sc="sm">S</button>
              <button type="button" data-sc="md">M</button>
              <button type="button" data-sc="lg">L</button>
            </div>
          </div>
        </div>
        <div class="wt-card">
          <h2>Backup</h2>
          <p class="wt-sub">Progress stays in this browser. Copy to move it, download a file, or paste an older backup to restore.</p>
          <textarea id="pgBkText" class="note-area bk-area" style="min-height:92px; margin-bottom:12px;">${esc(backupStr)}</textarea>
          <div class="wt-row" style="margin-bottom:14px;">
            <button class="btn btn-primary" id="pgCopy">Copy</button>
            <button class="btn" id="pgPaste">Restore</button>
            <button class="btn" id="pgExp">Download</button>
            <button class="btn" id="pgImp">Import file</button>
            <input type="file" id="pgFile" accept=".json" style="display:none;" />
          </div>
          <div style="border-top:1px solid var(--line); padding-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm" id="pgClrT">Reset current topic</button>
            <button class="btn btn-sm btn-danger" id="pgWipe">Erase all data</button>
          </div>
        </div>`;
      document.querySelectorAll("#progressView [data-pm]").forEach(b => {
        b.onclick = () => { S.ui.progTab = b.dataset.pm; save(); renderProgress(); };
      });
      document.querySelectorAll("#progressView [data-sc]").forEach(b => {
        b.classList.toggle("active", b.dataset.sc === getScale());
        b.onclick = () => setScale(b.dataset.sc);
      });
      document.getElementById("pgCopy").onclick = () => {
        const ta = document.getElementById("pgBkText"); ta.select();
        if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => toast("Copied"), () => toast("Select & copy manually"));
        else { document.execCommand("copy"); toast("Copied"); }
      };
      document.getElementById("pgPaste").onclick = () => {
        try { applyBackupText(document.getElementById("pgBkText").value); }
        catch (err) { toast("Invalid backup text"); }
      };
      document.getElementById("pgExp").onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: cfg.key, state: S }, null, 2)], { type: "application/json" }));
        a.download = `${cfg.key}.backup.json`; a.click(); URL.revokeObjectURL(a.href); toast("Downloaded");
      };
      document.getElementById("pgImp").onclick = () => document.getElementById("pgFile").click();
      document.getElementById("pgFile").onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => { try { applyBackupText(r.result); } catch (err) { toast("Invalid file"); } };
        r.readAsText(f); e.target.value = "";
      };
      document.getElementById("pgClrT").onclick = () => {
        confirmBox("Reset topic?", "Clears visible answers in the current topic so you can reattempt them.", "Reset", () => {
          QS.forEach(q => { if (S.ui.topic === "ALL" || q.topic === S.ui.topic) { delete S.answers[q.id]; delete S.guesses[q.id]; } });
          save(true); rebuildList(false); render();
        }, true);
      };
      document.getElementById("pgWipe").onclick = () => {
        confirmBox("Erase all data?", `Deletes all saved progress in ${cfg.title}.`, "Erase", () => {
          S = defaultState(); drillActive = false; optCache = {}; elim = {}; idx = 0; qSec = 0;
          save(true); rebuildList(false); render();
        }, true);
      };
    }

    function updateTimer() {
      const el = document.getElementById("uTimer");
      document.getElementById("tQ").classList.toggle("active", S.ui.timer === "per_q");
      document.getElementById("tTot").classList.toggle("active", S.ui.timer === "session");
      document.getElementById("tOff").classList.toggle("active", S.ui.timer === "off");
      el.className = "timer-chip";
      if (S.ui.timer === "off") { el.style.display = "none"; return; }
      el.style.display = "inline-block";
      if (S.ui.timer === "per_q") {
        const q = curQ(), done = q && S.answers[q.id] !== undefined;
        const sec = done && S.history[q.id]?.lastTime != null ? S.history[q.id].lastTime : qSec;
        el.textContent = paused ? `Paused` : fmt(sec);
        if (done) el.classList.add("muted");
        else if (sec > 75) el.classList.add("danger");
        else if (sec > 45) el.classList.add("warn");
      } else {
        el.textContent = paused ? `Paused` : fmt(S.sessionSeconds);
      }
    }

    function render() {
      if (S.ui.view === "study") S.ui.view = "topics";
      const validViews = ["home", "topics", "topic", "review", "practice", "progress"];
      const view = validViews.includes(S.ui.view) ? S.ui.view : "home";
      S.ui.view = view;
      document.getElementById("homeView").style.display = view === "home" ? "block" : "none";
      document.getElementById("topicsView").style.display = view === "topics" ? "block" : "none";
      document.getElementById("topicView").style.display = view === "topic" ? "block" : "none";
      document.getElementById("reviewView").style.display = view === "review" ? "block" : "none";
      document.getElementById("progressView").style.display = view === "progress" ? "block" : "none";
      document.getElementById("practiceView").style.display = view === "practice" ? "block" : "none";
      const activeTab = view === "topic" ? "topics" : view === "practice" ? "review" : view;
      document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === activeTab));
      const backBtn = document.getElementById("btnBack");
      const crumbNav = document.getElementById("crumbNav");
      const isRootView = view === "home" && !navStack.length;
      if (crumbNav) crumbNav.style.display = isRootView ? "inline-flex" : "none";
      if (backBtn) { backBtn.style.display = isRootView ? "none" : "inline-grid"; backBtn.setAttribute("aria-label", "Back"); }
      if (view === "home") { renderHome(); return; }
      if (view === "topics") { renderTopics(); return; }
      if (view === "topic") { renderTopicLesson(); return; }
      if (view === "review") { renderReview(); return; }
      if (view === "progress") { renderProgress(); return; }

      // Stats & Drawer
      const pool = drillActive ? drillIds.map(id => BY_ID[id]).filter(Boolean)
        : lvPool().filter(q => S.ui.topic === "ALL" || q.topic === S.ui.topic);
      let ok = 0, no = 0, g = 0;
      pool.forEach(q => { const a = S.answers[q.id]; if (a !== undefined) { if (a === q.answer) { ok++; if (S.guesses[q.id]) g++; } else no++; } });
      const done = ok + no;
      document.getElementById("dsScore").textContent = (ok - no * 0.25).toFixed(2);
      document.getElementById("dsOk").textContent = ok;
      document.getElementById("dsNo").textContent = g ? `${no}+${g}?` : no;
      document.getElementById("dsAcc").textContent = done ? `${Math.round((ok / done) * 100)}%` : "—";
      document.getElementById("dsAtt").textContent = `${done}/${pool.length}`;
      const tot = ids.length || 1;
      const pOk = ids.filter(id => S.answers[id] === BY_ID[id].answer && !S.guesses[id]).length;
      const pNo = ids.filter(id => S.answers[id] !== undefined && (S.answers[id] !== BY_ID[id].answer || S.guesses[id])).length;
      document.getElementById("bOk").style.width = `${(pOk / tot) * 100}%`;
      document.getElementById("bNo").style.width = `${(pNo / tot) * 100}%`;

      // Topic dropdown
      const lvp = lvPool(), topics = [...new Set(lvp.map(q => q.topic))];
      if (S.ui.topic !== "ALL" && !topics.includes(S.ui.topic)) S.ui.topic = "ALL";
      const sel = document.getElementById("topicSel");
      sel.innerHTML = `<option value="ALL">All (${lvp.filter(q => S.answers[q.id] !== undefined).length}/${lvp.length})</option>` +
        topics.map(t => {
          const qs = lvp.filter(q => q.topic === t);
          return `<option value="${esc(t)}">${esc(t)} (${qs.filter(q => S.answers[q.id] !== undefined).length}/${qs.length})</option>`;
        }).join("");
      sel.value = S.ui.topic;

      const tp = lvp.filter(q => S.ui.topic === "ALL" || q.topic === S.ui.topic);
      document.getElementById("nAll").textContent = tp.length;
      document.getElementById("nUnseen").textContent = tp.filter(q => S.answers[q.id] === undefined).length;
      document.getElementById("nWrong").textContent = tp.filter(isWrong).length;
      document.getElementById("nSaved").textContent = tp.filter(q => !!S.bookmarks[q.id]).length;
      if (cfg.flashcards) {
        document.getElementById("nDue").textContent = tp.filter(isDue).length;
        document.getElementById("mMcq").classList.toggle("active", S.ui.mode !== "cards");
        document.getElementById("mCards").classList.toggle("active", S.ui.mode === "cards");
      }
      document.querySelectorAll("[data-st]").forEach(b => b.classList.toggle("active", !drillActive && S.ui.status === b.dataset.st));
      document.querySelectorAll("[data-lv]").forEach(b => b.classList.toggle("active", S.ui.level === b.dataset.lv));
      document.getElementById("btnShufOpt").classList.toggle("active", !!S.ui.shufOpt);
      document.getElementById("btnShufQ").classList.toggle("active", !!S.ui.shufQ);
      document.getElementById("drawer").classList.toggle("open", drawerOpen);
      document.getElementById("btnFilters").classList.toggle("active", drawerOpen);

      const gw = QS.filter(isWrong).length;
      const rwBtn = document.getElementById("btnRetryWrongDrawer");
      rwBtn.textContent = gw ? `Retry wrong (${gw})` : "Retry wrong";
      rwBtn.disabled = !gw;

      // Retry banner
      const bn = document.getElementById("banner");
      if (drillActive) {
        const fx = drillIds.filter(id => S.answers[id] === BY_ID[id].answer && !S.guesses[id]).length;
        const ag = drillIds.filter(id => S.answers[id] !== undefined && S.answers[id] !== BY_ID[id].answer).length;
        bn.className = "banner show";
        document.getElementById("bannerTxt").textContent = `Retry drill · ${fx} fixed · ${ag} missed again`;
        document.getElementById("bannerAct").innerHTML = `${ag ? `<button class="btn btn-sm" id="bRem">Retry ${ag}</button>` : ""}<button class="btn btn-sm btn-quiet" id="bEx">Exit</button>`;
        const br = document.getElementById("bRem");
        if (br) br.onclick = () => {
          const rem = drillIds.filter(id => S.answers[id] !== undefined && S.answers[id] !== BY_ID[id].answer);
          rem.forEach(id => { delete S.answers[id]; delete S.guesses[id]; delete optCache[id]; delete elim[id]; });
          drillIds = rem; idx = 0; qSec = 0; lastQId = null; save(true); rebuildList(false); render();
        };
        document.getElementById("bEx").onclick = () => { drillActive = false; drillIds = []; idx = 0; rebuildList(false); render(); };
      } else { bn.className = "banner"; }

      // Question card
      const q = curQ();
      const body = document.getElementById("qBody"), tags = document.getElementById("qTags"), nav = document.getElementById("qNav");
      if (!q) {
        document.getElementById("uPos").textContent = "0 / 0";
        document.getElementById("uTopic").textContent = "";
        tags.innerHTML = "";
        document.getElementById("btnSaveQ").style.display = "none";
        document.getElementById("btnRuleQ").style.display = "none";
        body.innerHTML = `<div class="empty"><h3>No questions</h3><p>Try resetting filters.</p><button class="btn" id="bRst">Show all</button></div>`;
        document.getElementById("bRst").onclick = () => { qStr = ""; document.getElementById("searchEl").value = ""; S.ui.status = "all"; S.ui.topic = "ALL"; if (cfg.levels) S.ui.level = "all"; drillActive = false; save(); rebuildList(false); render(); };
        nav.style.display = "none";
        document.getElementById("finishCard")?.classList.remove("show");
        updateTimer(); return;
      }

      if (q.id !== lastQId) { lastQId = q.id; qSec = 0; flipped = false; }
      nav.style.display = "";
      document.getElementById("uPos").textContent = `${idx + 1} / ${ids.length}`;
      document.getElementById("uTopic").textContent = `· ${q.topic}`;
      document.getElementById("btnSaveQ").style.display = "inline-flex";
      document.getElementById("btnRuleQ").style.display = RULES.length ? "inline-flex" : "none";

      const chosen = S.answers[q.id], h = S.history[q.id];
      const metaParts = [];
      if (q.subtag) metaParts.push(`<span>${esc(q.subtag)}</span>`);
      if (h && h.attempts > 0 && chosen === undefined) metaParts.push(`<span class="${h.everWrong ? "miss" : ""}">Attempt ${h.attempts + 1}</span>`);
      if (S.guesses[q.id]) metaParts.push(`<span class="src">Guess</span>`);
      tags.innerHTML = metaParts.join('<span class="sep">·</span>');
      const sq = document.getElementById("btnSaveQ");
      sq.textContent = S.bookmarks[q.id] ? "Saved" : "Save";
      sq.style.color = S.bookmarks[q.id] ? "var(--warn)" : "";

      if (cfg.flashcards && S.ui.mode === "cards") {
        const cs = cardStat(q.id);
        const st = cs.seen ? (isDue(q) ? "Due" : `In ${Math.max(1, cs.due - today())}d`) : "New";
        body.innerHTML = `
          <div class="flashcard" id="fc">
            <div class="fc-kicker">${esc(q.topic)} · ${st}</div>
            <div class="fc-front">${q.prompt}</div>
            ${flipped ? `<div class="fc-back"><div class="fc-ans">${esc(q.options[q.answer])}</div><div class="exp-body">${esc(q.explanation)}</div>${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}</div>`
              : `<div style="font-size:0.82rem; color:var(--muted);">Tap to reveal</div>`}
          </div>
          ${flipped ? `<div class="fc-actions"><button class="btn btn-danger" id="fcNo">Again today</button><button class="btn btn-ok" id="fcYes">Got it</button></div>` : ""}
          <div class="note-wrap"><button class="note-toggle" id="bNote">${S.notes[q.id] ? "Note" : "+ Add note"}</button>${(noteOpen === q.id || S.notes[q.id]) ? `<textarea id="nArea" class="note-area" placeholder="Write a note…">${esc(S.notes[q.id] || "")}</textarea>` : ""}</div>`;
        document.getElementById("fc").onclick = () => { flipped = !flipped; render(); };
        const rate = ok => {
          const c = cardStat(q.id), early = c.seen && c.due > today();
          c.seen++;
          if (!ok) { c.miss++; c.box = 1; c.due = today(); }
          else if (!early) { c.box = Math.min(5, c.box + 1); c.due = today() + GAPS[c.box]; }
          S.cards[q.id] = c; save();
          toast(ok ? `Next in ${GAPS[c.box]}d` : "Added to today");
          if (idx < ids.length - 1) { idx++; flipped = false; }
          render();
        };
        const fn = document.getElementById("fcNo"), fy = document.getElementById("fcYes");
        if (fn) fn.onclick = () => rate(false);
        if (fy) fy.onclick = () => rate(true);
      } else {
        const order = optOrder(q), letters = ["A", "B", "C", "D"], rev = chosen !== undefined || peeking, el = elim[q.id] || {};
        const opts = order.map((oi, dp) => {
          let cls = "opt-btn", mk = "";
          if (rev) {
            if (oi === q.answer) { cls += " correct"; mk = `<span class="opt-mark">Correct</span>`; }
            else if (oi === chosen) { cls += " wrong"; mk = `<span class="opt-mark">Yours</span>`; }
          } else if (el[oi]) cls += " elim";
          return `<div class="opt-row">
            <button class="${cls}" ${chosen !== undefined ? "disabled" : ""} data-opt="${oi}"><span class="opt-key">${letters[dp]}</span><span class="opt-txt">${esc(q.options[oi])}</span>${mk}</button>
            ${chosen === undefined ? `<button class="strike ${el[oi] ? "active" : ""}" data-el="${oi}" aria-label="Cross out">×</button>` : ""}
          </div>`;
        }).join("");

        let exp = "";
        if (rev) {
          const ok = chosen === q.answer, isP = chosen === undefined && peeking;
          const cl = letters[order.indexOf(q.answer)];
          const tm = !isP && h?.lastTime != null ? ` · ${h.lastTime}s` : "";
          exp = `<div class="explain ${isP ? "" : ok ? "ok" : "no"}">
            <div class="exp-head ${isP ? "" : ok ? "ok" : "no"}">${isP ? `Answer: ${cl}` : ok ? `Correct${tm}` : `Incorrect · Answer: ${cl}`}</div>
            <div class="exp-body">${esc(q.explanation)}</div>
            ${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}
            <div class="exp-foot">
              ${chosen !== undefined ? `<button class="btn btn-sm" id="bRetry1">Reattempt</button>` : `<button class="btn btn-sm" id="bUnpeek">Hide</button>`}
              ${chosen !== undefined && ok ? `<span class="conf"><button class="btn btn-sm ${!S.guesses[q.id] ? "btn-ok" : "btn-quiet"}" id="bSure">Sure</button><button class="btn btn-sm ${S.guesses[q.id] ? "btn-warn" : "btn-quiet"}" id="bGuess">Guess</button></span>` : ""}
            </div></div>`;
        } else {
          exp = `<div style="margin-top:10px; text-align:right;"><button class="btn btn-sm btn-quiet" id="bPeek">Peek answer</button></div>`;
        }

        body.innerHTML = `<div class="q-prompt">${q.prompt}</div><div class="options">${opts}</div>${exp}
          <div class="note-wrap"><button class="note-toggle" id="bNote">${S.notes[q.id] ? "Note" : "+ Add note"}</button>${(noteOpen === q.id || S.notes[q.id]) ? `<textarea id="nArea" class="note-area" placeholder="Write a note…">${esc(S.notes[q.id] || "")}</textarea>` : ""}</div>`;

        body.querySelectorAll("[data-opt]").forEach(b => {
          b.onclick = () => pick(q.id, Number(b.dataset.opt));
          b.oncontextmenu = e => { if (chosen !== undefined) return; e.preventDefault(); toggleElim(q.id, Number(b.dataset.opt)); };
        });
        body.querySelectorAll("[data-el]").forEach(b => b.onclick = () => toggleElim(q.id, Number(b.dataset.el)));
        const r1 = document.getElementById("bRetry1"); if (r1) r1.onclick = clearOne;
        const bp = document.getElementById("bPeek"); if (bp) bp.onclick = () => { peeking = true; render(); };
        const up = document.getElementById("bUnpeek"); if (up) up.onclick = () => { peeking = false; render(); };
        const bs = document.getElementById("bSure"); if (bs) bs.onclick = () => { delete S.guesses[q.id]; save(); render(); };
        const bg = document.getElementById("bGuess"); if (bg) bg.onclick = () => { S.guesses[q.id] = true; save(); render(); toast("Moved to Wrong for review"); };
      }

      const bnBtn = document.getElementById("bNote");
      if (bnBtn) bnBtn.onclick = () => { noteOpen = noteOpen === q.id ? null : q.id; render(); const ta = document.getElementById("nArea"); if (ta && noteOpen === q.id) ta.focus(); };
      const na = document.getElementById("nArea");
      if (na) na.oninput = () => { if (na.value.trim()) S.notes[q.id] = na.value; else delete S.notes[q.id]; save(); };

      const mk = document.getElementById("btnMark");
      mk.classList.toggle("active", !!S.bookmarks[q.id]);
      mk.textContent = S.bookmarks[q.id] ? "Marked · Next" : "Mark for Review & Next";
      document.getElementById("btnClear").disabled = chosen === undefined;
      document.getElementById("btnPrev").disabled = idx === 0;
      document.getElementById("btnNext").disabled = idx === ids.length - 1;
      renderFinishCard(q, chosen);
      updateTimer();
    }

    function renderFinishCard(q, chosen) {
      const fc = document.getElementById("finishCard");
      if (!fc) return;
      const isLast = ids.length > 0 && idx === ids.length - 1;
      const isFocused = drillActive || S.ui.topic !== "ALL";
      const show = isLast && isFocused && chosen !== undefined;
      fc.classList.toggle("show", show);
      if (!show) { fc.innerHTML = ""; return; }
      const setQs = ids.map(id => BY_ID[id]).filter(Boolean);
      const right = setQs.filter(x => S.answers[x.id] === x.answer && !S.guesses[x.id]).length;
      const wrong = setQs.filter(isWrong).length;
      const curT = S.ui.topic !== "ALL" ? S.ui.topic : null;
      const ti = curT ? ORDERED_TOPICS.indexOf(curT) : -1;
      const nextT = (ti >= 0 && ti < ORDERED_TOPICS.length - 1) ? ORDERED_TOPICS[ti + 1] : null;
      const labelOf = k => (LESSONS[k] && LESSONS[k].title) || k;
      const line = wrong
        ? `${right} of ${setQs.length} right — ${wrong} worth another look.`
        : `Nice work — ${right} of ${setQs.length} right.`;
      fc.innerHTML = `
        <h3>${drillActive ? "Review complete" : esc(labelOf(curT || "Done"))}</h3>
        <p>${line}</p>
        <div class="wt-row">
          ${wrong ? `<button class="btn btn-danger btn-sm" id="fcRetry">Retry ${wrong}</button>` : ""}
          <button class="btn btn-sm" id="fcTopics">Back to topics</button>
          ${nextT ? `<button class="btn btn-primary btn-sm" id="fcNext">Next: ${esc(labelOf(nextT))} →</button>` : ""}
        </div>`;
      const fr = document.getElementById("fcRetry");
      if (fr) fr.onclick = () => startWrongDrill(curT);
      document.getElementById("fcTopics").onclick = () => goView("topics", { tab: true });
      const fn = document.getElementById("fcNext");
      if (fn) fn.onclick = () => goView("topic", { push: true, topic: nextT });
    }

    function toggleElim(qid, oi) {
      if (!elim[qid]) elim[qid] = {};
      if (elim[qid][oi]) delete elim[qid][oi]; else elim[qid][oi] = true;
      render();
    }
    function pick(qid, oi) {
      if (S.answers[qid] !== undefined) return;
      const q = BY_ID[qid], ok = oi === q.answer;
      const spent = S.ui.timer === "per_q" ? Math.max(1, qSec) : null;
      S.answers[qid] = oi; S.ui.lastQId = qid; delete S.guesses[qid]; peeking = false;
      const p = S.history[qid] || { attempts: 0, right: 0, wrong: 0, everWrong: false, fixed: false, totalTime: 0, lastTime: null };
      p.attempts++;
      if (ok) { p.right++; if (p.everWrong) p.fixed = true; S.streak.current++; if (S.streak.current > S.streak.best) S.streak.best = S.streak.current; }
      else { p.wrong++; p.everWrong = true; p.fixed = false; S.streak.current = 0; }
      if (spent !== null) { p.lastTime = spent; p.totalTime = (p.totalTime || 0) + spent; }
      S.history[qid] = p;
      if (!S.days) S.days = {};
      S.days[today()] = 1;
      if (cfg.flashcards) {
        const c = cardStat(qid), early = c.seen && c.due > today();
        c.seen++;
        if (!ok) { c.miss++; c.box = 1; c.due = today(); }
        else if (!early) { c.box = Math.min(5, c.box + 1); c.due = today() + GAPS[c.box]; }
        S.cards[qid] = c;
      }
      save(); render();
    }
    function clearOne() {
      const q = curQ(); if (!q || S.answers[q.id] === undefined) return;
      delete S.answers[q.id]; delete S.guesses[q.id]; delete optCache[q.id]; delete elim[q.id];
      peeking = false; qSec = 0; lastQId = q.id; save(); render(); toast("Cleared");
    }
    function startWrongDrill(topic = null) {
      const pool = QS.filter(q => (!topic || q.topic === topic) && isWrong(q));
      if (!pool.length) return toast("Nothing to retry");
      pool.forEach(q => { delete S.answers[q.id]; delete S.guesses[q.id]; delete optCache[q.id]; delete elim[q.id]; });
      drillIds = pool.map(q => q.id); drillActive = true; idx = 0; peeking = false; qSec = 0; lastQId = null; drawerOpen = false;
      save(true); rebuildList(false); render();
    }
    function renderPalette() {
      const grid = document.getElementById("palGrid"), out = [];
      ids.forEach((id, i) => {
        const q = BY_ID[id], a = S.answers[id];
        if (palTab === "unseen" && a !== undefined) return;
        if (palTab === "wrong" && !isWrong(q)) return;
        if (palTab === "saved" && !S.bookmarks[id]) return;
        let cls = "pal-btn";
        if (i === idx) cls += " current";
        if (a !== undefined) cls += (a === q.answer && !S.guesses[id]) ? " ok" : " no";
        if (S.bookmarks[id] || S.guesses[id]) cls += " saved";
        out.push(`<button class="${cls}" data-j="${i}">${i + 1}</button>`);
      });
      grid.innerHTML = out.length ? out.join("") : `<div style="grid-column:1/-1; text-align:center; padding:18px; color:var(--muted); font-size:0.82rem;">None</div>`;
      grid.querySelectorAll("[data-j]").forEach(b => b.onclick = () => {
        idx = Number(b.dataset.j); peeking = false; document.getElementById("palSheet").classList.remove("open"); save(); render();
      });
      const act = grid.querySelector(".pal-btn.current"); if (act) act.scrollIntoView({ block: "nearest" });
    }

    function openRuleForCurrent() {
      const q = curQ();
      const map = cfg.ruleMap || {};
      const secs = q && map[q.topic] ? map[q.topic] : null;
      const list = secs ? RULES.filter(r => secs.includes(r.id)) : RULES;
      document.getElementById("ruleTitle").textContent = q && secs ? q.topic : "Rules";
      document.getElementById("ruleBody").innerHTML = list.map(r => `<details class="chapter" open><summary>${esc(r.title)}</summary><div class="chapter-body">${r.html}</div></details>`).join("");
      document.getElementById("ruleModal").classList.add("open");
    }

    // Events
    document.getElementById("btnTheme").onclick = toggleTheme;
    applyScale(getScale());
    document.querySelectorAll("[data-sc]").forEach(b => b.onclick = () => setScale(b.dataset.sc));
    document.getElementById("btnBack").onclick = goBack;
    document.getElementById("brandHome").onclick = e => { e.preventDefault(); goView("home", { tab: true }); };
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
      if (b.dataset.tab === "practice") { drillActive = false; rebuildList(true); }
      goView(b.dataset.tab, { tab: true });
    });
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
    if (cfg.flashcards) {
      document.getElementById("mMcq").onclick = () => { S.ui.mode = "mcq"; save(); render(); };
      document.getElementById("mCards").onclick = () => { S.ui.mode = "cards"; flipped = false; save(); render(); };
    }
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
      if (idx < ids.length - 1) { idx++; peeking = false; flipped = false; }
      render();
    };
    document.getElementById("btnClear").onclick = clearOne;
    document.getElementById("btnPrev").onclick = () => { if (idx > 0) { idx--; peeking = false; flipped = false; save(); render(); } };
    document.getElementById("btnNext").onclick = () => { if (idx < ids.length - 1) { idx++; peeking = false; flipped = false; save(); render(); } };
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

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { document.querySelectorAll(".modal-bg.open, .sheet-backdrop.open").forEach(m => m.classList.remove("open")); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (["input", "textarea", "select"].includes((e.target.tagName || "").toLowerCase())) return;
      if (document.querySelector(".modal-bg.open, .sheet-backdrop.open")) return;
      if (S.ui.view === "topic" && COURSE) {
        if (e.key === "ArrowLeft") { const p = document.getElementById("ssPrev"); if (p && !p.disabled) { e.preventDefault(); p.click(); } return; }
        if (e.key === "ArrowRight" || (e.key === "Enter" && !["button", "a"].includes((e.target.tagName || "").toLowerCase()))) { const n = document.getElementById("ssNext") || document.getElementById("sdNext") || document.getElementById("gpNext") || document.getElementById("gpStart"); if (n) { e.preventDefault(); n.click(); } return; }
        const l2 = e.key.toLowerCase();
        if (l2 === "s") { const rv = document.getElementById("sqReveal"); if (rv) { e.preventDefault(); rv.click(); } return; }
        let idxOpt = -1;
        if ("1234".includes(e.key)) idxOpt = Number(e.key) - 1;
        else if ("abcd".includes(l2)) idxOpt = "abcd".indexOf(l2);
        if (idxOpt >= 0) {
          const btns = document.querySelectorAll("[data-sq]");
          if (btns[idxOpt]) { e.preventDefault(); btns[idxOpt].click(); }
        }
        return;
      }
      if (S.ui.view !== "practice") return;
      const q = curQ();
      if (e.key === "ArrowLeft") { e.preventDefault(); document.getElementById("btnPrev").click(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("btnNext").click(); return; }
      const l = e.key.toLowerCase();
      if (l === "p") { paused = !paused; updateTimer(); return; }
      if (l === "f") { document.getElementById("btnSaveQ").click(); return; }
      if (l === "r") { clearOne(); return; }
      if (l === "g") { openRuleForCurrent(); return; }
      if (l === "s") { const bp = document.getElementById("bPeek") || document.getElementById("bUnpeek"); if (bp) { e.preventDefault(); bp.click(); } return; }
      if (e.key === " " && q) {
        if (cfg.flashcards && S.ui.mode === "cards") { e.preventDefault(); flipped = !flipped; render(); return; }
        if (S.answers[q.id] !== undefined) { e.preventDefault(); document.getElementById("btnNext").click(); return; }
      }
      if (!q || (cfg.flashcards && S.ui.mode === "cards")) return;
      let dp = -1;
      if ("1234".includes(e.key)) dp = Number(e.key) - 1;
      else if ("abcd".includes(l)) dp = "abcd".indexOf(l);
      if (dp >= 0) pick(q.id, optOrder(q)[dp]);
    });

    setInterval(() => {
      if (document.hidden || paused || S.ui.view !== "practice" || document.querySelector(".modal-bg.open")) return;
      const q = curQ(); if (!q || S.ui.timer === "off") return;
      if (S.ui.timer === "per_q") { if (S.answers[q.id] === undefined) { qSec++; updateTimer(); } }
      else { S.sessionSeconds++; updateTimer(); }
    }, 1000);
    window.addEventListener("storage", e => {
      if (e.key === THEME_KEY || e.key === LEGACY_THEME_KEY) applyTheme(getTheme());
      else if (e.key === SCALE_KEY) applyScale(getScale());
    });
    window.addEventListener("beforeunload", () => save(true));

    if (S.ui.shufQ) shufIds = shuffle(QS.map(q => q.id));
    rebuildList(false);
    if (S.ui.lastQId !== null) { const p = ids.indexOf(S.ui.lastQId); if (p >= 0) idx = p; }
    render();
  };
})();
