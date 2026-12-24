/* English — Calm Shared Engine (Practice, Flashcards, TCS iON Mocks, Auto-save) */
(function () {
  const GAPS = [0, 1, 3, 7, 16, 35];
  const THEME_KEY = "english_theme";

  const ICON_SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';

  const TOPIC_RULE_MAP = {
    "Pair Nouns & Verbs": [1],
    "Pronoun Case (Who/Whom)": [2],
    "Parts of Speech & -ly Traps": [3],
    "Word-Spacing Traps": [4],
    "Direct & Indirect Speech": [5],
    "Active & Passive Voice": [5, 28],
    "Figures of Speech & Sound": [6],
    "Para-Jumbles (S1-PQRS-S2)": [7],
    "Conditionals": [8, 24],
    "Tenses & Sequence": [9],
    "Articles & Few/Little": [10],
    "Phrasal Verbs": [11],
    "Prepositions & Conjunctions": [11, 22],
    "Modifiers & Parallelism": [12],
    "Question Tags & Inversion": [13, 27],
    "Idioms by Theme": [14, 15, 16, 17, 18, 19],
    "SNAP Idioms & Vocabulary": [14, 15, 16, 17, 18, 19],
    "Confusable Word Pairs": [20],
    "Foreign Phrases": [21],
    "Agreement & Sentence Errors": [22, 25, 28],
    "Analogies, Spelling & Word Origins": [23],
    "Comparatives & Superlatives": [24],
    "Modals & Mixed Conditionals": [24, 28],
    "Gerund vs Infinitive": [24],
    "Synonyms & Antonyms": [23],
    "One-Word Substitution": [21, 26],
    "Odd-One-Out & Sentence Completion": [26],
    "Reading & Para-Summary": [26],
    "Hardly, Scarcely & Inversion": [27],
    "Argument Vocabulary": [29]
  };

  function todayDay() {
    const d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  }
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function isPyq(q) { return !!(q.source && /SNAP\s*(202\d|Mock)|Official SNAP/i.test(q.source)); }

  function toast(msg) {
    let w = document.getElementById("toastWrap");
    if (!w) { w = document.createElement("div"); w.id = "toastWrap"; w.className = "toast-wrap"; document.body.appendChild(w); }
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.25s"; setTimeout(() => el.remove(), 260); }, 1900);
  }

  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch (e) { return "light"; }
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const b = document.getElementById("btnTheme");
    if (b) { b.innerHTML = t === "dark" ? ICON_SUN : ICON_MOON; b.setAttribute("aria-label", t === "dark" ? "Light mode" : "Dark mode"); }
  }
  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  }

  function navHtml(active) {
    const items = [
      ["index.html", "Overview", "home"],
      ["grammar.html", "Grammar", "grammar"],
      ["idioms.html", "Idioms", "idioms"],
      ["reading.html", "Reading", "reading"],
      ["mock.html", "Mock", "mock"]
    ];
    return `<nav class="top-nav">${items.map(([href, label, id]) => `<a href="${href}" class="${active === id ? "active" : ""}">${label}</a>`).join("")}</nav>`;
  }

  // Locate word-trainer cleanly whether it sits at ../word-trainer/ now or ./word-trainer/ later
  function detectWordTrainer(onFound) {
    const candidates = ["word-trainer", "../word-trainer"];
    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) return onFound(null);
      const base = candidates[idx++];
      const s = document.createElement("script");
      s.src = `${base}/data/sessions.js`;
      s.onload = () => onFound(base);
      s.onerror = tryNext;
      document.body.appendChild(s);
    }
    tryNext();
  }

  function defaultState() {
    return {
      answers: {}, history: {}, bookmarks: {}, guesses: {}, notes: {}, cards: {},
      streak: { current: 0, best: 0 }, sessionSeconds: 0,
      ui: { level: "all", topic: "ALL", status: "all", timerMode: "per_q", shuffleOpts: false, shuffleQs: false, sidebarHidden: false, studyMode: "mcq", lastQId: null }
    };
  }

  // Migrate SNAP_VARC_Combined_v6.html JSON backup cleanly across all subjects
  window.importV6Backup = function (rawText) {
    const parsed = JSON.parse(rawText);
    const src = parsed.state || parsed;
    if (!src || typeof src.practiceAnswers !== "object") throw new Error("Not a v6 backup file.");
    const buckets = [
      { key: "varc_hub_idioms", list: window.VARC_IDIOMS || [] },
      { key: "varc_hub_grammar", list: window.VARC_GRAMMAR || [] },
      { key: "varc_hub_reading", list: window.VARC_READING || [] }
    ];
    let moved = 0;
    buckets.forEach(b => {
      if (!b.list.length) return;
      const valid = new Set(b.list.map(q => String(q.id)));
      let st = defaultState();
      try { const r = localStorage.getItem(b.key); if (r) st = { ...defaultState(), ...JSON.parse(r) }; } catch (e) {}
      Object.entries(src.practiceAnswers || {}).forEach(([id, a]) => { if (valid.has(String(id))) { st.answers[id] = a; moved++; } });
      Object.entries(src.history || {}).forEach(([id, h]) => { if (valid.has(String(id))) st.history[id] = h; });
      Object.entries(src.bookmarks || {}).forEach(([id, v]) => { if (valid.has(String(id))) st.bookmarks[id] = v; });
      Object.entries(src.notes || {}).forEach(([id, v]) => { if (valid.has(String(id))) st.notes[id] = v; });
      localStorage.setItem(b.key, JSON.stringify(st));
    });
    if (Array.isArray(src.examHistory) && src.examHistory.length) {
      let ex = { examHistory: [] };
      try { const r = localStorage.getItem("varc_hub_exam"); if (r) ex = JSON.parse(r); } catch (e) {}
      const seen = new Set((ex.examHistory || []).map(e => `${e.date}|${e.scopeLabel}|${e.score}`));
      src.examHistory.forEach(e => { const k = `${e.date}|${e.scopeLabel}|${e.score}`; if (!seen.has(k)) { ex.examHistory.push(e); seen.add(k); } });
      localStorage.setItem("varc_hub_exam", JSON.stringify(ex));
    }
    return moved;
  };

  function ensureModals() {
    if (document.getElementById("rulesModal")) return;
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal-backdrop" id="rulesModal"><div class="modal">
        <div class="modal-head"><h2>Notes &amp; Rules</h2><button class="btn btn-sm btn-quiet" data-close="rulesModal">Close</button></div>
        <div style="padding:10px 22px; border-bottom:1px solid var(--line); display:flex; gap:8px; align-items:center;">
          <input id="ruleSearch" class="search-clean" style="width:260px;" placeholder="Search rules…" />
          <button class="btn btn-sm btn-quiet" id="btnAllRules" style="display:none;">Show all</button>
          <span id="ruleCount" style="margin-left:auto; font-size:0.78rem; color:var(--muted);"></span>
        </div>
        <div class="modal-body" id="rulesBody"></div>
      </div></div>
      <div class="modal-backdrop" id="progressModal"><div class="modal">
        <div class="modal-head"><h2>Progress</h2><button class="btn btn-sm btn-quiet" data-close="progressModal">Close</button></div>
        <div class="modal-body" id="progressBody"></div>
      </div></div>
      <div class="modal-backdrop" id="backupModal"><div class="modal narrow">
        <div class="modal-head"><h2>Data</h2><button class="btn btn-sm btn-quiet" data-close="backupModal">Close</button></div>
        <div class="modal-body" id="backupBody"></div>
      </div></div>
      <div class="modal-backdrop" id="confirmModal"><div class="modal narrow">
        <div class="modal-head"><h2 id="confirmTitle">Confirm</h2><button class="btn btn-sm btn-quiet" data-close="confirmModal">Close</button></div>
        <div class="modal-body">
          <p id="confirmMsg" style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:18px;"></p>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button class="btn" data-close="confirmModal">Cancel</button>
            <button class="btn btn-primary" id="confirmOk">Confirm</button>
          </div>
        </div>
      </div></div>
      <div class="modal-backdrop" id="keysModal"><div class="modal narrow">
        <div class="modal-head"><h2>Shortcuts</h2><button class="btn btn-sm btn-quiet" data-close="keysModal">Close</button></div>
        <div class="modal-body"><div class="sc-grid">
          <div class="sc-item"><span>Choose</span><span><kbd>1–4</kbd> / <kbd>A–D</kbd></span></div>
          <div class="sc-item"><span>Navigate</span><span><kbd>←</kbd> <kbd>→</kbd></span></div>
          <div class="sc-item"><span>Next / Flip</span><kbd>Space</kbd></div>
          <div class="sc-item"><span>Save</span><kbd>F</kbd></div>
          <div class="sc-item"><span>Reattempt</span><kbd>R</kbd></div>
          <div class="sc-item"><span>Pause timer</span><kbd>P</kbd></div>
          <div class="sc-item"><span>Rule note</span><kbd>G</kbd></div>
          <div class="sc-item"><span>Close</span><kbd>Esc</kbd></div>
        </div></div>
      </div></div>
      <div class="modal-backdrop" id="reportModal"><div class="modal">
        <div class="modal-head"><h2 id="reportTitle">Results</h2><button class="btn btn-sm btn-quiet" data-close="reportModal">Close</button></div>
        <div class="modal-body" id="reportBody"></div>
      </div></div>
      <div class="toast-wrap" id="toastWrap"></div>
    `);
    document.querySelectorAll(".modal-backdrop").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.classList.remove("open"); }));
    document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.remove("open")));
  }

  function confirmBox(title, msg, okText, onOk, danger) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMsg").textContent = msg;
    const btn = document.getElementById("confirmOk");
    btn.textContent = okText;
    btn.className = danger ? "btn btn-danger" : "btn btn-primary";
    btn.onclick = () => { document.getElementById("confirmModal").classList.remove("open"); onOk(); };
    document.getElementById("confirmModal").classList.add("open");
  }

  function openRules(subject, secs) {
    const rules = window.VARC_RULES || [];
    const body = document.getElementById("rulesBody");
    const sEl = document.getElementById("ruleSearch");
    sEl.value = "";
    const render = (list, hl) => {
      body.innerHTML = list.length
        ? list.map(r => `<div class="rule-block ${hl && hl.has(r.id) ? "hl" : ""}"><h3>${esc(r.title)}</h3>${r.html}</div>`).join("")
        : `<p style="color:var(--muted); font-size:0.88rem;">No matching rules.</p>`;
      document.getElementById("ruleCount").textContent = `${list.length}`;
    };
    if (secs && secs.length) {
      const hl = new Set(secs);
      render(rules.filter(r => hl.has(r.id)), hl);
      document.getElementById("btnAllRules").style.display = "inline-flex";
    } else if (subject && subject !== "all") {
      render(rules.filter(r => r.subject === subject), null);
      document.getElementById("btnAllRules").style.display = "inline-flex";
    } else {
      render(rules, null);
      document.getElementById("btnAllRules").style.display = "none";
    }
    sEl.oninput = () => {
      const t = sEl.value.trim().toLowerCase();
      render(rules.filter(r => !t || (r.title + " " + r.html).toLowerCase().includes(t)), null);
      document.getElementById("btnAllRules").style.display = t ? "inline-flex" : "none";
    };
    document.getElementById("btnAllRules").onclick = () => openRules("all", null);
    document.getElementById("rulesModal").classList.add("open");
    body.scrollTop = 0;
  }

  // ===== SUBJECT PRACTICE ENGINE =====
  window.initSubject = function (cfg) {
    applyTheme(getTheme());
    ensureModals();

    const QS = cfg.questions || [];
    const BY_ID = Object.create(null);
    QS.forEach(q => { BY_ID[q.id] = q; });

    let state = defaultState();
    let storageOk = true;
    try {
      const raw = localStorage.getItem(cfg.storageKey);
      if (raw) {
        const p = JSON.parse(raw);
        const d = defaultState();
        state = { ...d, ...p, streak: { ...d.streak, ...(p.streak || {}) }, ui: { ...d.ui, ...(p.ui || {}) } };
      }
    } catch (e) { storageOk = false; }

    let saveT = null;
    const save = (now = false) => {
      if (!storageOk) return;
      const go = () => { try { localStorage.setItem(cfg.storageKey, JSON.stringify(state)); } catch (e) { storageOk = false; } };
      if (saveT) clearTimeout(saveT);
      if (now) go(); else saveT = setTimeout(go, 100);
    };

    let qStr = "", ids = [], idx = 0, drillActive = false, drillIds = [], peeking = false, flipped = false;
    let noteOpen = null, palTab = "all", shufIds = [], optCache = {}, elim = {}, paused = false, qSec = 0, lastQId = null;

    const levelSeg = cfg.levels
      ? `<div class="seg" id="levelSeg">${cfg.levels.map(l => `<button data-lv="${l.id}">${esc(l.label)}</button>`).join("")}</div>`
      : "";
    const cardSeg = cfg.flashcards
      ? `<div class="seg"><button id="modeMcq">Quiz</button><button id="modeCards">Cards</button></div>`
      : "";

    document.getElementById("app").innerHTML = `
      <header><div class="header-inner">
        <div class="brand-row">
          <a class="brand" href="index.html">English</a>
          ${navHtml(cfg.navId)}
        </div>
        <div class="header-actions">
          ${cardSeg}
          <button class="btn btn-sm btn-quiet" id="btnRules">Rules</button>
          <button class="btn btn-sm btn-quiet" id="btnProg">Progress</button>
          <button class="btn btn-sm btn-quiet" id="btnData">Data</button>
          <button class="btn btn-icon btn-quiet" id="btnTheme"></button>
        </div>
      </div></header>

      <main class="container">
        <div class="stats-line">
          <div class="stats-metrics">
            <span class="metric">Score<strong id="stScore">0.00</strong></span>
            <span class="metric ok">Correct<strong id="stOk">0</strong></span>
            <span class="metric no">Wrong<strong id="stNo">0</strong></span>
            <span class="metric">Accuracy<strong id="stAcc">—</strong></span>
            <span class="metric">Attempted<strong id="stAtt">0 / ${QS.length}</strong></span>
          </div>
          <div class="timer-inline">
            <div class="seg">
              <button id="tmQ" title="Per-question timer">Q</button>
              <button id="tmTot" title="Session time">Total</button>
              <button id="tmOff" title="Hide timer">Off</button>
            </div>
            <span class="timer-digits" id="stTimer">00:00</span>
            <button class="btn btn-sm btn-quiet" id="btnPause" style="padding:2px 6px;">Pause</button>
          </div>
        </div>

        <div class="filter-bar">
          ${levelSeg}
          <select id="topicSel" class="select-clean" aria-label="Topic"></select>
          <div class="filter-pills">
            <button class="pill" data-st="all">All<span class="pill-n" id="nAll"></span></button>
            <button class="pill" data-st="unseen">Unseen<span class="pill-n" id="nUnseen"></span></button>
            ${cfg.flashcards ? `<button class="pill" data-st="due">Due<span class="pill-n" id="nDue"></span></button>` : ""}
            <button class="pill" data-st="wrong">Wrong<span class="pill-n" id="nWrong"></span></button>
            <button class="pill" data-st="saved">Saved<span class="pill-n" id="nSaved"></span></button>
            <button class="pill" data-st="pyq">PYQ<span class="pill-n" id="nPyq"></span></button>
          </div>
          <input id="searchEl" class="search-clean" placeholder="Search…" />
          <div class="filter-end">
            <button class="toggle-link" id="btnShufOpt">Shuffle options</button>
            <button class="toggle-link" id="btnShufQ">Shuffle Qs</button>
            <button class="toggle-link" id="btnPalTog">Palette</button>
          </div>
        </div>

        <div class="banner" id="banner"><span id="bannerTxt"></span><div id="bannerAct" style="display:flex; gap:6px;"></div></div>

        <div class="workspace" id="ws">
          <section class="q-card">
            <div class="q-meta">
              <div class="q-meta-left" id="qMetaLeft"></div>
              <div class="q-meta-right">
                <span id="qPos"></span>
                <button class="btn btn-sm btn-quiet" id="btnSaveQ">Save</button>
                <button class="btn btn-sm btn-quiet" id="btnRuleQ">Rule</button>
              </div>
            </div>
            <div id="qBody"></div>
            <div class="q-nav" id="qNav">
              <div class="nav-group">
                <button class="btn btn-mark" id="btnMark">Mark for Review &amp; Next</button>
                <button class="btn" id="btnClear">Clear Response</button>
                <button class="btn btn-sm btn-quiet" id="btnPeek">Peek</button>
              </div>
              <div class="nav-group">
                <button class="btn" id="btnPrev">Previous</button>
                <button class="btn btn-primary" id="btnNext">Save &amp; Next</button>
              </div>
            </div>
          </section>

          <aside class="sidebar">
            <div class="sb-head">Palette <span id="palCnt"></span></div>
            <div class="prog-track"><div class="prog-ok" id="pOk"></div><div class="prog-no" id="pNo"></div></div>
            <div class="prog-meta"><span id="pLeft"></span><span id="pAvg"></span></div>
            <div class="pal-tabs">
              <button class="pal-tab active" data-pt="all">All</button>
              <button class="pal-tab" data-pt="unseen">New</button>
              <button class="pal-tab" data-pt="wrong">Wrong</button>
              <button class="pal-tab" data-pt="saved">Saved</button>
            </div>
            <div class="pal-scroll"><div class="pal-grid" id="palGrid"></div></div>
            <div class="jump-row">
              <input id="jumpEl" type="number" min="1" class="jump-input" placeholder="Go to #" />
              <button class="btn btn-sm" id="btnGo">Go</button>
              <button class="btn btn-sm btn-quiet" id="btnNextNew" style="margin-left:auto;">Next new</button>
            </div>
            <div class="sb-actions" id="sbAct"></div>
            <div class="legend">
              <span class="leg"><i class="dot" style="background:var(--ok);"></i>Correct</span>
              <span class="leg"><i class="dot" style="background:var(--no);"></i>Wrong</span>
              <span class="leg"><i class="dot" style="background:var(--warn); border-radius:50%;"></i>Saved</span>
              <button class="btn btn-sm btn-quiet" id="btnKeys" style="margin-left:auto; padding:0 4px; font-size:0.7rem;">Keys</button>
            </div>
          </aside>
        </div>
      </main>
    `;

    applyTheme(getTheme());
    const cardStat = id => state.cards[id] || { box: 0, due: 0, seen: 0, miss: 0 };
    const isDue = q => { const c = cardStat(q.id); return c.seen > 0 && c.due <= todayDay(); };
    const isWrong = q => { const a = state.answers[q.id]; return a !== undefined && (a !== q.answer || !!state.guesses[q.id]); };
    const levelPool = () => (!cfg.levels || state.ui.level === "all") ? QS : QS.filter(q => q.level === state.ui.level);
    const curQ = () => ids.length ? BY_ID[ids[idx]] : null;
    const optOrder = q => {
      if (!state.ui.shuffleOpts) return [0, 1, 2, 3];
      if (!optCache[q.id]) optCache[q.id] = shuffle([0, 1, 2, 3]);
      return optCache[q.id];
    };

    function rebuildList(keep = true) {
      const prev = ids[idx];
      if (drillActive) {
        ids = drillIds.filter(id => !!BY_ID[id]);
      } else {
        const pool = levelPool();
        const t = qStr.trim().toLowerCase();
        ids = pool.filter(q => {
          if (state.ui.topic !== "ALL" && q.topic !== state.ui.topic) return false;
          const a = state.answers[q.id];
          if (state.ui.status === "unseen" && a !== undefined) return false;
          if (state.ui.status === "due" && !isDue(q)) return false;
          if (state.ui.status === "wrong" && !isWrong(q)) return false;
          if (state.ui.status === "saved" && !state.bookmarks[q.id]) return false;
          if (state.ui.status === "pyq" && !isPyq(q)) return false;
          if (t && !`${q.topic} ${q.subtag || ""} ${q.source || ""} ${q.prompt} ${q.options.join(" ")}`.toLowerCase().includes(t)) return false;
          return true;
        }).map(q => q.id);
        if (state.ui.shuffleQs) {
          const s = new Set(ids), head = shufIds.filter(id => s.has(id)), hs = new Set(head);
          ids = head.concat(ids.filter(id => !hs.has(id)));
        }
      }
      if (keep && prev !== undefined) { const p = ids.indexOf(prev); if (p >= 0) idx = p; }
      if (idx >= ids.length) idx = Math.max(0, ids.length - 1);
    }

    function updateTimer() {
      const el = document.getElementById("stTimer");
      const pb = document.getElementById("btnPause");
      document.getElementById("tmQ").classList.toggle("active", state.ui.timerMode === "per_q");
      document.getElementById("tmTot").classList.toggle("active", state.ui.timerMode === "session");
      document.getElementById("tmOff").classList.toggle("active", state.ui.timerMode === "off");
      el.className = "timer-digits";
      if (state.ui.timerMode === "off") { el.textContent = "—"; el.classList.add("muted"); pb.style.display = "none"; return; }
      pb.style.display = "inline-flex";
      pb.textContent = paused ? "Resume" : "Pause";
      if (state.ui.timerMode === "per_q") {
        const q = curQ(), done = q && state.answers[q.id] !== undefined;
        const sec = done && state.history[q.id]?.lastTime != null ? state.history[q.id].lastTime : qSec;
        el.textContent = fmtTime(sec);
        if (done) el.classList.add("muted");
        else if (sec > 75) el.classList.add("danger");
        else if (sec > 45) el.classList.add("warn");
      } else {
        el.textContent = fmtTime(state.sessionSeconds);
      }
    }

    function renderTopics() {
      const sel = document.getElementById("topicSel");
      const pool = levelPool();
      const topics = [...new Set(pool.map(q => q.topic))];
      if (state.ui.topic !== "ALL" && !topics.includes(state.ui.topic)) state.ui.topic = "ALL";
      const allDone = pool.filter(q => state.answers[q.id] !== undefined).length;
      sel.innerHTML = `<option value="ALL">All topics (${allDone}/${pool.length})</option>` + topics.map(t => {
        const qs = pool.filter(q => q.topic === t);
        const d = qs.filter(q => state.answers[q.id] !== undefined).length;
        return `<option value="${esc(t)}">${esc(t)} (${d}/${qs.length})</option>`;
      }).join("");
      sel.value = state.ui.topic;
    }

    function renderStats() {
      const pool = drillActive ? drillIds.map(id => BY_ID[id]).filter(Boolean)
        : levelPool().filter(q => state.ui.topic === "ALL" || q.topic === state.ui.topic);
      let ok = 0, no = 0, g = 0;
      pool.forEach(q => {
        const a = state.answers[q.id];
        if (a !== undefined) { if (a === q.answer) { ok++; if (state.guesses[q.id]) g++; } else no++; }
      });
      const done = ok + no;
      document.getElementById("stScore").textContent = (ok - no * 0.25).toFixed(2);
      document.getElementById("stOk").textContent = ok;
      document.getElementById("stNo").textContent = g ? `${no} (+${g}?)` : no;
      document.getElementById("stAcc").textContent = done ? `${Math.round((ok / done) * 100)}%` : "—";
      document.getElementById("stAtt").textContent = `${done} / ${pool.length}`;

      const tp = levelPool().filter(q => state.ui.topic === "ALL" || q.topic === state.ui.topic);
      document.getElementById("nAll").textContent = ` ${tp.length}`;
      document.getElementById("nUnseen").textContent = ` ${tp.filter(q => state.answers[q.id] === undefined).length}`;
      document.getElementById("nWrong").textContent = ` ${tp.filter(isWrong).length}`;
      document.getElementById("nSaved").textContent = ` ${tp.filter(q => !!state.bookmarks[q.id]).length}`;
      document.getElementById("nPyq").textContent = ` ${tp.filter(isPyq).length}`;
      if (cfg.flashcards) {
        document.getElementById("nDue").textContent = ` ${tp.filter(isDue).length}`;
        document.getElementById("modeMcq").classList.toggle("active", state.ui.studyMode !== "cards");
        document.getElementById("modeCards").classList.toggle("active", state.ui.studyMode === "cards");
      }
      document.querySelectorAll(".pill[data-st]").forEach(b => b.classList.toggle("active", !drillActive && state.ui.status === b.dataset.st));
      document.querySelectorAll("[data-lv]").forEach(b => b.classList.toggle("active", state.ui.level === b.dataset.lv));
      document.getElementById("btnShufOpt").classList.toggle("active", !!state.ui.shuffleOpts);
      document.getElementById("btnShufQ").classList.toggle("active", !!state.ui.shuffleQs);
      document.getElementById("ws").classList.toggle("no-sidebar", !!state.ui.sidebarHidden);
      document.getElementById("btnPalTog").classList.toggle("active", !state.ui.sidebarHidden);
      updateTimer();
    }

    function renderBanner() {
      const b = document.getElementById("banner");
      if (!drillActive) { b.className = "banner"; return; }
      const fixed = drillIds.filter(id => state.answers[id] === BY_ID[id].answer && !state.guesses[id]).length;
      const again = drillIds.filter(id => state.answers[id] !== undefined && state.answers[id] !== BY_ID[id].answer).length;
      b.className = "banner show";
      document.getElementById("bannerTxt").textContent = `Retry drill — ${drillIds.length} questions reset to blank · ${fixed} fixed · ${again} missed again`;
      document.getElementById("bannerAct").innerHTML = `${again ? `<button class="btn btn-sm" id="bRetryRem">Retry ${again}</button>` : ""}<button class="btn btn-sm btn-quiet" id="bExit">Exit</button>`;
      const rr = document.getElementById("bRetryRem");
      if (rr) rr.onclick = () => {
        const rem = drillIds.filter(id => state.answers[id] !== undefined && state.answers[id] !== BY_ID[id].answer);
        rem.forEach(id => { delete state.answers[id]; delete state.guesses[id]; delete optCache[id]; delete elim[id]; });
        drillIds = rem; idx = 0; qSec = 0; lastQId = null; save(true); rebuildList(false); render();
      };
      document.getElementById("bExit").onclick = exitDrill;
    }

    function renderQ() {
      const body = document.getElementById("qBody"), ml = document.getElementById("qMetaLeft"), nav = document.getElementById("qNav");
      const q = curQ();
      if (!q) {
        ml.innerHTML = ""; document.getElementById("qPos").textContent = "0 / 0";
        document.getElementById("btnSaveQ").style.display = "none";
        document.getElementById("btnRuleQ").style.display = "none";
        body.innerHTML = `<div class="empty"><h3>Nothing here</h3><p>No questions match this filter.</p><button class="btn" id="bResetF">Reset filters</button></div>`;
        document.getElementById("bResetF").onclick = () => { qStr = ""; document.getElementById("searchEl").value = ""; state.ui.status = "all"; state.ui.topic = "ALL"; if (cfg.levels) state.ui.level = "all"; drillActive = false; save(); rebuildList(false); render(); };
        nav.style.display = "none"; return;
      }
      if (q.id !== lastQId) { lastQId = q.id; qSec = 0; flipped = false; }
      nav.style.display = "flex";
      document.getElementById("btnSaveQ").style.display = "inline-flex";
      document.getElementById("btnRuleQ").style.display = "inline-flex";

      const chosen = state.answers[q.id], h = state.history[q.id];
      const parts = [`<span class="q-topic">${esc(q.topic)}</span>`];
      if (q.subtag) parts.push(`<span class="q-sep">·</span><span>${esc(q.subtag)}</span>`);
      if (q.source) parts.push(`<span class="q-sep">·</span><span class="q-tag warn">${esc(q.source)}</span>`);
      if (h && h.attempts > 0 && chosen === undefined) parts.push(`<span class="q-sep">·</span><span class="q-tag ${h.everWrong ? "no" : ""}">Attempt ${h.attempts + 1}${h.wrong ? ` (missed ${h.wrong}×)` : ""}</span>`);
      if (state.guesses[q.id]) parts.push(`<span class="q-sep">·</span><span class="q-tag warn">Guess</span>`);
      ml.innerHTML = parts.join("");
      document.getElementById("qPos").textContent = `${idx + 1} / ${ids.length}`;
      const sb = document.getElementById("btnSaveQ");
      sb.textContent = state.bookmarks[q.id] ? "Saved" : "Save";
      sb.style.color = state.bookmarks[q.id] ? "var(--warn)" : "";

      if (cfg.flashcards && state.ui.studyMode === "cards") {
        const cs = cardStat(q.id);
        const status = cs.seen ? (isDue(q) ? "Due today" : `Next review in ${Math.max(1, cs.due - todayDay())}d`) : "New";
        body.innerHTML = `
          <div class="flashcard" id="fc">
            <div class="fc-kicker">${esc(q.topic)} · ${status}</div>
            <div class="fc-front">${q.prompt}</div>
            ${flipped ? `<div class="fc-back"><div class="fc-ans">${esc(q.options[q.answer])}</div><div class="exp-body">${esc(q.explanation)}</div>${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}</div>`
              : `<div style="font-size:0.82rem; color:var(--muted);">Click or press Space to reveal</div>`}
          </div>
          ${flipped ? `<div class="fc-btns"><button class="btn btn-danger" id="fcMiss">Review again today</button><button class="btn btn-ok" id="fcOk">Got it</button></div>` : ""}
          <div class="note-row"><button class="note-btn" id="bNote">${state.notes[q.id] ? "Note (saved)" : "+ Add note"}</button>${(noteOpen === q.id || state.notes[q.id]) ? `<textarea id="noteEl" class="note-area" placeholder="Write a note…">${esc(state.notes[q.id] || "")}</textarea>` : ""}</div>`;
        document.getElementById("fc").onclick = () => { flipped = !flipped; renderQ(); };
        const gradeCard = ok => {
          const c = cardStat(q.id), early = c.seen && c.due > todayDay();
          c.seen++;
          if (!ok) { c.miss++; c.box = 1; c.due = todayDay(); }
          else if (!early) { c.box = Math.min(5, c.box + 1); c.due = todayDay() + GAPS[c.box]; }
          state.cards[q.id] = c; save();
          toast(ok ? `Next review in ${GAPS[c.box]} day${GAPS[c.box] === 1 ? "" : "s"}` : "Added to today's review");
          if (idx < ids.length - 1) { idx++; flipped = false; }
          render();
        };
        const m = document.getElementById("fcMiss"), o = document.getElementById("fcOk");
        if (m) m.onclick = () => gradeCard(false);
        if (o) o.onclick = () => gradeCard(true);
      } else {
        const order = optOrder(q), letters = ["A", "B", "C", "D"], rev = chosen !== undefined || peeking, el = elim[q.id] || {};
        const opts = order.map((oi, dp) => {
          let cls = "opt-btn", st = "";
          if (rev) {
            if (oi === q.answer) { cls += " correct"; st = `<span class="opt-status">Correct</span>`; }
            else if (oi === chosen) { cls += " wrong"; st = `<span class="opt-status">Selected</span>`; }
          } else if (el[oi]) cls += " eliminated";
          return `<div class="opt-row">
            <button class="${cls}" ${chosen !== undefined ? "disabled" : ""} data-opt="${oi}"><span class="opt-letter">${letters[dp]}</span><span class="opt-text">${esc(q.options[oi])}</span>${st}</button>
            ${chosen === undefined ? `<button class="strike-btn ${el[oi] ? "active" : ""}" data-el="${oi}" title="Cross out">×</button>` : ""}
          </div>`;
        }).join("");

        let exp = "";
        if (rev) {
          const ok = chosen === q.answer, isPeek = chosen === undefined && peeking;
          const cl = letters[order.indexOf(q.answer)];
          const tStr = !isPeek && h?.lastTime != null ? ` · ${h.lastTime}s` : "";
          const head = isPeek ? `Answer: ${cl}` : ok ? `Correct (+1)${tStr}` : `Incorrect (−0.25) · Answer: ${cl}`;
          exp = `<div class="explanation ${isPeek ? "" : ok ? "ok" : "no"}">
            <div class="exp-title ${isPeek ? "" : ok ? "ok" : "no"}">${head}</div>
            <div class="exp-body">${esc(q.explanation)}</div>
            ${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}
            <div class="exp-foot">
              ${chosen !== undefined ? `<button class="btn btn-sm" id="bRetryOne">Reattempt</button>` : `<button class="btn btn-sm" id="bHidePeek">Hide</button>`}
              <button class="btn btn-sm btn-quiet" id="bRuleExp">See rule</button>
              ${chosen !== undefined && ok ? `<span class="conf-wrap"><button class="btn btn-sm ${!state.guesses[q.id] ? "btn-ok" : "btn-quiet"}" id="bSure">Sure</button><button class="btn btn-sm ${state.guesses[q.id] ? "btn-warn" : "btn-quiet"}" id="bGuess">Guess</button></span>` : ""}
            </div></div>`;
        }

        body.innerHTML = `<div class="q-prompt">${q.prompt}</div><div class="options">${opts}</div>${exp}
          <div class="note-row"><button class="note-btn" id="bNote">${state.notes[q.id] ? "Note (saved)" : "+ Add note"}</button>${(noteOpen === q.id || state.notes[q.id]) ? `<textarea id="noteEl" class="note-area" placeholder="Write a note…">${esc(state.notes[q.id] || "")}</textarea>` : ""}</div>`;

        body.querySelectorAll("[data-opt]").forEach(b => {
          b.onclick = () => answer(q.id, Number(b.dataset.opt));
          b.oncontextmenu = e => { if (chosen !== undefined) return; e.preventDefault(); toggleElim(q.id, Number(b.dataset.opt)); };
        });
        body.querySelectorAll("[data-el]").forEach(b => b.onclick = () => toggleElim(q.id, Number(b.dataset.el)));
        const r1 = document.getElementById("bRetryOne"); if (r1) r1.onclick = clearOne;
        const hp = document.getElementById("bHidePeek"); if (hp) hp.onclick = () => { peeking = false; renderQ(); };
        const re = document.getElementById("bRuleExp"); if (re) re.onclick = () => openRules(cfg.subjectKey, TOPIC_RULE_MAP[q.topic]);
        const bs = document.getElementById("bSure"); if (bs) bs.onclick = () => { delete state.guesses[q.id]; save(); render(); };
        const bg = document.getElementById("bGuess"); if (bg) bg.onclick = () => { state.guesses[q.id] = true; save(); render(); toast("Added to Wrong for review"); };
      }

      const bn = document.getElementById("bNote");
      if (bn) bn.onclick = () => { noteOpen = noteOpen === q.id ? null : q.id; renderQ(); const ta = document.getElementById("noteEl"); if (ta && noteOpen === q.id) ta.focus(); };
      const ne = document.getElementById("noteEl");
      if (ne) ne.oninput = () => { if (ne.value.trim()) state.notes[q.id] = ne.value; else delete state.notes[q.id]; save(); };

      const mk = document.getElementById("btnMark");
      mk.classList.toggle("active", !!state.bookmarks[q.id]);
      mk.textContent = state.bookmarks[q.id] ? "Marked · Next" : "Mark for Review & Next";
      document.getElementById("btnClear").disabled = chosen === undefined;
      document.getElementById("btnPeek").style.display = (state.ui.studyMode !== "cards" && chosen === undefined && !peeking) ? "inline-flex" : "none";
      document.getElementById("btnPrev").disabled = idx === 0;
      document.getElementById("btnNext").disabled = idx === ids.length - 1;
    }

    function toggleElim(qid, oi) {
      if (!elim[qid]) elim[qid] = {};
      if (elim[qid][oi]) delete elim[qid][oi]; else elim[qid][oi] = true;
      renderQ();
    }

    function answer(qid, oi) {
      if (state.answers[qid] !== undefined) return;
      const q = BY_ID[qid]; if (!q) return;
      const ok = oi === q.answer;
      const spent = state.ui.timerMode === "per_q" ? Math.max(1, qSec) : null;
      state.answers[qid] = oi; state.ui.lastQId = qid; delete state.guesses[qid]; peeking = false;
      const p = state.history[qid] || { attempts: 0, right: 0, wrong: 0, everWrong: false, fixed: false, totalTime: 0, lastTime: null };
      p.attempts++;
      if (ok) { p.right++; if (p.everWrong) p.fixed = true; state.streak.current++; if (state.streak.current > state.streak.best) state.streak.best = state.streak.current; }
      else { p.wrong++; p.everWrong = true; p.fixed = false; state.streak.current = 0; }
      if (spent !== null) { p.lastTime = spent; p.totalTime = (p.totalTime || 0) + spent; }
      state.history[qid] = p;
      if (cfg.flashcards) {
        const c = cardStat(qid), early = c.seen && c.due > todayDay();
        c.seen++;
        if (!ok) { c.miss++; c.box = 1; c.due = todayDay(); }
        else if (!early) { c.box = Math.min(5, c.box + 1); c.due = todayDay() + GAPS[c.box]; }
        state.cards[qid] = c;
      }
      save(); render();
    }

    function clearOne() {
      const q = curQ(); if (!q || state.answers[q.id] === undefined) return;
      delete state.answers[q.id]; delete state.guesses[q.id]; delete optCache[q.id]; delete elim[q.id];
      peeking = false; qSec = 0; lastQId = q.id; save(); render(); toast("Cleared for reattempt");
    }

    function startWrongDrill(topic = null) {
      const pool = QS.filter(q => (!topic || q.topic === topic) && isWrong(q));
      if (!pool.length) return toast("Nothing to retry");
      pool.forEach(q => { delete state.answers[q.id]; delete state.guesses[q.id]; delete optCache[q.id]; delete elim[q.id]; });
      drillIds = pool.map(q => q.id); drillActive = true; idx = 0; peeking = false; qSec = 0; lastQId = null; palTab = "all";
      save(true); rebuildList(false); render();
    }
    function exitDrill() { drillActive = false; drillIds = []; idx = 0; peeking = false; rebuildList(false); render(); }

    function renderPalette() {
      document.getElementById("palCnt").textContent = `${ids.length}`;
      let ok = 0, no = 0, ts = 0, tc = 0;
      ids.forEach(id => {
        const a = state.answers[id];
        if (a !== undefined) { if (a === BY_ID[id].answer && !state.guesses[id]) ok++; else no++; }
        const h = state.history[id]; if (h && h.lastTime != null) { ts += h.lastTime; tc++; }
      });
      const tot = ids.length || 1;
      document.getElementById("pOk").style.width = `${(ok / tot) * 100}%`;
      document.getElementById("pNo").style.width = `${(no / tot) * 100}%`;
      document.getElementById("pLeft").textContent = `${ok + no} / ${ids.length}`;
      document.getElementById("pAvg").textContent = tc ? `Avg ${Math.round(ts / tc)}s` : "";

      const grid = document.getElementById("palGrid"), out = [];
      ids.forEach((id, i) => {
        const q = BY_ID[id], a = state.answers[id];
        if (palTab === "unseen" && a !== undefined) return;
        if (palTab === "wrong" && !isWrong(q)) return;
        if (palTab === "saved" && !state.bookmarks[id]) return;
        let cls = "pal-btn";
        if (i === idx) cls += " current";
        if (a !== undefined) cls += (a === q.answer && !state.guesses[id]) ? " ok" : " no";
        if (state.bookmarks[id] || state.guesses[id]) cls += " saved";
        out.push(`<button class="${cls}" data-j="${i}">${i + 1}</button>`);
      });
      grid.innerHTML = out.length ? out.join("") : `<div style="grid-column:1/-1; text-align:center; padding:12px; font-size:0.76rem; color:var(--muted);">None</div>`;
      grid.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { idx = Number(b.dataset.j); peeking = false; save(); render(); });
      const act = grid.querySelector(".pal-btn.current"); if (act) act.scrollIntoView({ block: "nearest" });

      const gw = QS.filter(isWrong).length;
      const sa = document.getElementById("sbAct");
      sa.innerHTML = (!drillActive && gw > 0) ? `<button class="btn btn-sm btn-danger" id="bRetryAll" style="width:100%;">Retry wrong (${gw})</button>`
        : drillActive ? `<button class="btn btn-sm" id="bExitSb" style="width:100%;">Exit retry drill</button>` : "";
      const ra = document.getElementById("bRetryAll"); if (ra) ra.onclick = () => startWrongDrill();
      const es = document.getElementById("bExitSb"); if (es) es.onclick = exitDrill;
    }

    function render() { renderTopics(); renderStats(); renderBanner(); renderQ(); renderPalette(); }

    function openProgress() {
      const topics = [...new Set(QS.map(q => q.topic))];
      const rows = topics.map(t => {
        const qs = QS.filter(q => q.topic === t);
        let c = 0, w = 0;
        qs.forEach(q => { const a = state.answers[q.id]; if (a !== undefined) { if (a === q.answer && !state.guesses[q.id]) c++; else w++; } });
        const d = c + w;
        return { t, tot: qs.length, c, w, d, acc: d ? Math.round((c / d) * 100) : null };
      }).sort((a, b) => (a.acc ?? 999) - (b.acc ?? 999) || b.w - a.w);
      const body = document.getElementById("progressBody");
      body.innerHTML = `<div style="font-size:0.8rem; color:var(--muted); margin-bottom:10px;">Best streak: ${state.streak.best}</div>` + rows.map(r => `
        <div class="m-row">
          <div><div style="font-weight:600;">${esc(r.t)}</div><div style="font-size:0.75rem; color:var(--muted);">${r.d}/${r.tot} attempted · ${r.c} correct · ${r.w} wrong</div></div>
          <div class="m-bar-wrap"><div class="m-bar"><div style="width:${(r.c / r.tot) * 100}%; background:var(--ok);"></div><div style="width:${(r.w / r.tot) * 100}%; background:var(--no);"></div></div><span style="min-width:34px; text-align:right; font-size:0.78rem;">${r.acc === null ? "—" : r.acc + "%"}</span></div>
          <button class="btn btn-sm" data-dr="${esc(r.t)}">Open</button>
          ${r.w ? `<button class="btn btn-sm btn-danger" data-rt="${esc(r.t)}">Retry</button>` : `<span></span>`}
        </div>`).join("");
      body.querySelectorAll("[data-dr]").forEach(b => b.onclick = () => { document.getElementById("progressModal").classList.remove("open"); state.ui.topic = b.dataset.dr; state.ui.status = "all"; if (cfg.levels) state.ui.level = "all"; drillActive = false; idx = 0; save(); rebuildList(false); render(); });
      body.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { document.getElementById("progressModal").classList.remove("open"); startWrongDrill(b.dataset.rt); });
      document.getElementById("progressModal").classList.add("open");
    }

    function openData() {
      const b = document.getElementById("backupBody");
      b.innerHTML = `
        <p style="font-size:0.86rem; color:var(--ink-secondary); margin-bottom:14px;">Progress saves automatically in this browser. You can reattempt any question or topic as many times as you like.</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:18px;">
          <button class="btn btn-primary" id="bExp">Download backup</button>
          <button class="btn" id="bImp">Restore / Import v6</button>
          <input type="file" id="fImp" accept=".json" style="display:none;" />
        </div>
        <div style="border-top:1px solid var(--line); padding-top:14px; display:flex; flex-direction:column; gap:8px;">
          <button class="btn" id="bClrT">Reset current topic (keep history)</button>
          <button class="btn" id="bClrW">Retry all wrong fresh</button>
          <button class="btn btn-danger" id="bWipe">Erase all saved data</button>
        </div>`;
      document.getElementById("bExp").onclick = () => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: cfg.storageKey, state }, null, 2)], { type: "application/json" }));
        a.download = `${cfg.storageKey}_${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(a.href); toast("Backup saved");
      };
      document.getElementById("bImp").onclick = () => document.getElementById("fImp").click();
      document.getElementById("fImp").onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const p = JSON.parse(r.result);
            if (p.app === "SNAP_VARC_v6" || (p.state && p.state.practiceAnswers)) {
              const cnt = window.importV6Backup(r.result);
              const raw = localStorage.getItem(cfg.storageKey); if (raw) state = { ...defaultState(), ...JSON.parse(raw) };
              toast(`Imported ${cnt} answer(s)`);
            } else { state = { ...defaultState(), ...(p.state || p) }; save(true); toast("Backup restored"); }
            document.getElementById("backupModal").classList.remove("open"); rebuildList(false); render();
          } catch (err) { toast("Invalid file"); }
        };
        r.readAsText(f);
      };
      document.getElementById("bClrT").onclick = () => {
        document.getElementById("backupModal").classList.remove("open");
        confirmBox("Reset topic?", "Clears visible answers in the current topic so you can reattempt them. History and notes stay.", "Reset", () => {
          QS.forEach(q => { if (state.ui.topic === "ALL" || q.topic === state.ui.topic) { delete state.answers[q.id]; delete state.guesses[q.id]; } });
          save(true); rebuildList(false); render();
        }, true);
      };
      document.getElementById("bClrW").onclick = () => { document.getElementById("backupModal").classList.remove("open"); startWrongDrill(); };
      document.getElementById("bWipe").onclick = () => {
        document.getElementById("backupModal").classList.remove("open");
        confirmBox("Erase all data?", `Removes all saved progress in ${cfg.title}.`, "Erase", () => {
          state = defaultState(); drillActive = false; optCache = {}; elim = {}; idx = 0; qSec = 0; save(true); rebuildList(false); render();
        }, true);
      };
      document.getElementById("backupModal").classList.add("open");
    }

    // Bindings
    document.getElementById("btnTheme").onclick = toggleTheme;
    document.getElementById("btnRules").onclick = () => openRules(cfg.subjectKey, null);
    document.getElementById("btnProg").onclick = openProgress;
    document.getElementById("btnData").onclick = openData;
    document.getElementById("btnKeys").onclick = () => document.getElementById("keysModal").classList.add("open");
    document.getElementById("btnRuleQ").onclick = () => { const q = curQ(); openRules(cfg.subjectKey, q ? TOPIC_RULE_MAP[q.topic] : null); };
    document.getElementById("btnSaveQ").onclick = () => {
      const q = curQ(); if (!q) return;
      if (state.bookmarks[q.id]) { delete state.bookmarks[q.id]; toast("Removed"); }
      else { state.bookmarks[q.id] = true; toast("Saved"); }
      save(); render();
    };
    document.getElementById("topicSel").onchange = e => { state.ui.topic = e.target.value; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); };
    document.querySelectorAll(".pill[data-st]").forEach(b => b.onclick = () => { state.ui.status = b.dataset.st; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); });
    document.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { state.ui.level = b.dataset.lv; state.ui.topic = "ALL"; drillActive = false; idx = 0; peeking = false; save(); rebuildList(false); render(); });
    document.getElementById("searchEl").oninput = e => { qStr = e.target.value; idx = 0; rebuildList(false); render(); };
    document.getElementById("btnShufOpt").onclick = () => { state.ui.shuffleOpts = !state.ui.shuffleOpts; optCache = {}; save(); render(); };
    document.getElementById("btnShufQ").onclick = () => { state.ui.shuffleQs = !state.ui.shuffleQs; if (state.ui.shuffleQs) shufIds = shuffle(QS.map(q => q.id)); idx = 0; save(); rebuildList(false); render(); };
    document.getElementById("btnPalTog").onclick = () => { state.ui.sidebarHidden = !state.ui.sidebarHidden; save(); renderStats(); };
    document.getElementById("tmQ").onclick = () => { state.ui.timerMode = "per_q"; paused = false; save(); updateTimer(); };
    document.getElementById("tmTot").onclick = () => { state.ui.timerMode = "session"; paused = false; save(); updateTimer(); };
    document.getElementById("tmOff").onclick = () => { state.ui.timerMode = "off"; save(); updateTimer(); };
    document.getElementById("btnPause").onclick = () => { paused = !paused; updateTimer(); };
    if (cfg.flashcards) {
      document.getElementById("modeMcq").onclick = () => { state.ui.studyMode = "mcq"; save(); render(); };
      document.getElementById("modeCards").onclick = () => { state.ui.studyMode = "cards"; flipped = false; save(); render(); };
    }
    document.getElementById("btnMark").onclick = () => {
      const q = curQ(); if (!q) return;
      state.bookmarks[q.id] = true; save();
      if (idx < ids.length - 1) { idx++; peeking = false; flipped = false; }
      render();
    };
    document.getElementById("btnClear").onclick = clearOne;
    document.getElementById("btnPeek").onclick = () => { peeking = !peeking; renderQ(); };
    document.getElementById("btnPrev").onclick = () => { if (idx > 0) { idx--; peeking = false; flipped = false; save(); render(); } };
    document.getElementById("btnNext").onclick = () => { if (idx < ids.length - 1) { idx++; peeking = false; flipped = false; save(); render(); } };
    document.getElementById("btnNextNew").onclick = () => {
      for (let off = 1; off <= ids.length; off++) {
        const i = (idx + off) % ids.length;
        if (state.answers[ids[i]] === undefined) { idx = i; peeking = false; save(); render(); return; }
      }
      toast("All answered");
    };
    document.getElementById("btnGo").onclick = () => {
      const n = parseInt(document.getElementById("jumpEl").value, 10);
      if (!n || n < 1 || n > ids.length) return toast(`1–${ids.length}`);
      document.getElementById("jumpEl").value = ""; idx = n - 1; peeking = false; save(); render();
    };
    document.getElementById("jumpEl").onkeydown = e => { if (e.key === "Enter") document.getElementById("btnGo").click(); };
    document.querySelectorAll(".pal-tab").forEach(b => b.onclick = () => {
      palTab = b.dataset.pt; document.querySelectorAll(".pal-tab").forEach(x => x.classList.toggle("active", x === b)); renderPalette();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open")); return; }
      if (["input", "textarea", "select"].includes((e.target.tagName || "").toLowerCase())) return;
      if (document.querySelector(".modal-backdrop.open")) return;
      const q = curQ();
      if (e.key === "ArrowLeft") { e.preventDefault(); document.getElementById("btnPrev").click(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); document.getElementById("btnNext").click(); return; }
      const l = e.key.toLowerCase();
      if (l === "p") { paused = !paused; updateTimer(); return; }
      if (l === "g") { document.getElementById("btnRuleQ").click(); return; }
      if (l === "f") { document.getElementById("btnSaveQ").click(); return; }
      if (l === "r") { clearOne(); return; }
      if (e.key === " ") {
        if (cfg.flashcards && state.ui.studyMode === "cards") { e.preventDefault(); flipped = !flipped; renderQ(); return; }
        if (q && state.answers[q.id] !== undefined) { e.preventDefault(); document.getElementById("btnNext").click(); return; }
      }
      if (!q || (cfg.flashcards && state.ui.studyMode === "cards")) return;
      let dp = -1;
      if ("1234".includes(e.key)) dp = Number(e.key) - 1;
      else if ("abcd".includes(l)) dp = "abcd".indexOf(l);
      if (dp >= 0) answer(q.id, optOrder(q)[dp]);
    });

    setInterval(() => {
      if (document.hidden || paused || document.querySelector(".modal-backdrop.open")) return;
      const q = curQ(); if (!q || state.ui.timerMode === "off") return;
      if (state.ui.timerMode === "per_q") { if (state.answers[q.id] === undefined) { qSec++; updateTimer(); } }
      else { state.sessionSeconds++; updateTimer(); }
    }, 1000);
    window.addEventListener("beforeunload", () => save(true));

    if (state.ui.shuffleQs) shufIds = shuffle(QS.map(q => q.id));
    rebuildList(false);
    if (state.ui.lastQId !== null) { const p = ids.indexOf(state.ui.lastQId); if (p >= 0) idx = p; }
    render();
  };

  // ===== MOCK ENGINE (TCS iON, pulls from all 4 sources) =====
  window.initMock = function () {
    applyTheme(getTheme());
    ensureModals();

    const KEY = "varc_hub_exam";
    let store = { examHistory: [] };
    try { const r = localStorage.getItem(KEY); if (r) store = { examHistory: [], ...JSON.parse(r) }; } catch (e) {}
    const saveStore = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

    const loaded = {};
    window.addSession = (n, d) => { loaded[n] = d; };
    let wordQs = [];
    const pools = {
      grammar: window.VARC_GRAMMAR || [],
      idioms: window.VARC_IDIOMS || [],
      reading: window.VARC_READING || []
    };

    function buildWordQs() {
      const all = [];
      Object.entries(loaded).forEach(([n, s]) => (s.words || []).forEach(w => all.push({ ...w, session: n })));
      if (all.length < 4) return [];
      return all.map((w, i) => {
        const opts = shuffle([w, ...shuffle(all.filter(x => x.word !== w.word && x.meaning !== w.meaning)).slice(0, 3)]);
        return {
          id: 10000 + i, topic: `Words · S${w.session}`, source: "Word Trainer",
          prompt: `Choose the meaning of <strong>${esc(w.word)}</strong>:`,
          options: opts.map(o => o.meaning), answer: opts.findIndex(o => o.word === w.word),
          explanation: `${w.word}: ${w.meaning}. ${(w.example || "").replace(/\[|\]/g, "")}`,
          hook: w.roots?.length ? `Roots: ${w.roots.join(", ")}` : ""
        };
      });
    }

    let ses = null, paused = false, optCache = {}, elim = {}, palTab = "all";

    document.getElementById("app").innerHTML = `
      <header><div class="header-inner">
        <div class="brand-row"><a class="brand" href="index.html">English</a>${navHtml("mock")}</div>
        <div class="header-actions">
          <button class="btn btn-sm btn-quiet" id="btnHist">History (${store.examHistory.length})</button>
          <button class="btn btn-icon btn-quiet" id="btnTheme"></button>
        </div>
      </div></header>

      <main class="container">
        <section id="setupView" class="mock-setup">
          <h2>Mock Tests</h2>
          <div class="preset-list">
            <button class="preset-btn" data-p="snap15"><strong>SNAP</strong><span>15 questions · 11 min</span></button>
            <button class="preset-btn" data-p="bank30"><strong>Banking</strong><span>30 questions · 20 min</span></button>
            <button class="preset-btn" data-p="full40"><strong>Mixed</strong><span>40 questions · 30 min</span></button>
            <button class="preset-btn" data-p="words20"><strong>Words</strong><span id="wSub">Loading…</span></button>
          </div>
          <div class="field-label">Custom</div>
          <div class="checks-row">
            <label class="check-clean"><input type="checkbox" id="cG" checked /> Grammar (${pools.grammar.length})</label>
            <label class="check-clean"><input type="checkbox" id="cI" checked /> Idioms (${pools.idioms.length})</label>
            <label class="check-clean"><input type="checkbox" id="cR" checked /> Reading (${pools.reading.length})</label>
            <label class="check-clean"><input type="checkbox" id="cW" checked /> Words (<span id="wCnt">0</span>)</label>
          </div>
          <div class="setup-grid">
            <div><label class="field-label">Questions</label><select id="exN" class="field-select"><option value="15" selected>15</option><option value="25">25</option><option value="30">30</option><option value="40">40</option><option value="60">60</option></select></div>
            <div><label class="field-label">Time</label><select id="exT" class="field-select"><option value="45" selected>45s / question</option><option value="40">40s / question</option><option value="60">60s / question</option><option value="0">Untimed</option></select></div>
          </div>
          <label class="check-clean" style="margin-bottom:16px;"><input type="checkbox" id="exPyq" /> Official PYQs only</label>
          <button class="btn btn-primary" id="btnGoCustom">Start</button>
        </section>

        <div class="stats-line" id="exStats" style="display:none;">
          <div class="stats-metrics">
            <span class="metric">Score<strong id="eScore">—</strong></span>
            <span class="metric">Answered<strong id="eAns">0</strong></span>
            <span class="metric">Marked<strong id="eRev">0</strong></span>
            <span class="metric">Accuracy<strong id="eAcc">—</strong></span>
          </div>
          <div class="timer-inline">
            <span class="timer-digits" id="eTime">00:00</span>
            <button class="btn btn-sm btn-quiet" id="ePause" style="padding:2px 6px;">Pause</button>
          </div>
        </div>

        <div class="workspace" id="exWs" style="display:none;">
          <section class="q-card">
            <div class="q-meta"><div class="q-meta-left" id="eMeta"></div><span id="ePos"></span></div>
            <div id="eBody"></div>
            <div class="q-nav">
              <div class="nav-group">
                <button class="btn btn-mark" id="eMark">Mark for Review &amp; Next</button>
                <button class="btn" id="eClear">Clear Response</button>
              </div>
              <div class="nav-group">
                <button class="btn" id="ePrev">Previous</button>
                <button class="btn btn-primary" id="eNext">Save &amp; Next</button>
              </div>
            </div>
          </section>
          <aside class="sidebar">
            <div class="sb-head">Palette <span id="ePalCnt"></span></div>
            <div class="pal-tabs">
              <button class="pal-tab active" data-ep="all">All</button>
              <button class="pal-tab" data-ep="new">New</button>
              <button class="pal-tab" data-ep="ans">Done</button>
              <button class="pal-tab" data-ep="rev">Review</button>
            </div>
            <div class="pal-scroll"><div class="pal-grid" id="eGrid"></div></div>
            <div class="sb-actions">
              <button class="btn btn-primary" id="eSubmit" style="width:100%;">Submit</button>
              <button class="btn" id="eNew" style="display:none; width:100%;">New mock</button>
              <button class="btn btn-sm btn-quiet" id="eExit" style="width:100%;">Exit</button>
            </div>
          </aside>
        </div>
      </main>
    `;

    applyTheme(getTheme());
    detectWordTrainer(async base => {
      if (!base) { document.getElementById("wSub").textContent = "Unavailable"; document.getElementById("cW").checked = false; return; }
      const list = typeof SESSION_LIST !== "undefined" ? SESSION_LIST : [];
      for (const n of list) {
        await new Promise(done => {
          const s = document.createElement("script");
          s.src = `${base}/data/session-${String(n).padStart(2, "0")}.js`;
          s.onload = done; s.onerror = done; document.body.appendChild(s);
        });
      }
      wordQs = buildWordQs();
      document.getElementById("wCnt").textContent = wordQs.length;
      document.getElementById("wSub").textContent = `${wordQs.length} words · 15 min`;
    });

    function start(label, qs, dur) {
      if (!qs.length) return toast("No questions available");
      optCache = {}; elim = {}; paused = false; palTab = "all";
      ses = { label, qs, answers: {}, rev: {}, idx: 0, dur, rem: dur, elapsed: 0, done: false };
      render();
    }

    function submit() {
      if (!ses || ses.done) return;
      ses.done = true;
      let ok = 0, no = 0, sk = 0; const bk = {};
      ses.qs.forEach((q, i) => {
        if (!bk[q.topic]) bk[q.topic] = { t: 0, c: 0, w: 0 };
        bk[q.topic].t++;
        const a = ses.answers[i];
        if (a === undefined) sk++; else if (a === q.answer) { ok++; bk[q.topic].c++; } else { no++; bk[q.topic].w++; }
      });
      const score = Number((ok - no * 0.25).toFixed(2)), acc = (ok + no) ? Math.round((ok / (ok + no)) * 100) : 0;
      store.examHistory.unshift({ date: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }), scopeLabel: ses.label, total: ses.qs.length, correct: ok, wrong: no, unattempted: sk, score, accuracy: acc, elapsed: ses.elapsed });
      store.examHistory = store.examHistory.slice(0, 30); saveStore();
      document.getElementById("btnHist").textContent = `History (${store.examHistory.length})`;
      render();

      document.getElementById("reportTitle").textContent = `${ses.label} · ${score.toFixed(2)} / ${ses.qs.length}`;
      document.getElementById("reportBody").innerHTML = `
        <div class="stats-metrics" style="padding-bottom:14px; margin-bottom:12px; border-bottom:1px solid var(--line); font-size:0.86rem;">
          <span class="metric ok">Correct<strong>${ok}</strong></span>
          <span class="metric no">Wrong<strong>${no}</strong></span>
          <span class="metric">Skipped<strong>${sk}</strong></span>
          <span class="metric">Accuracy<strong>${acc}%</strong></span>
          <span class="metric">Time<strong>${fmtTime(ses.elapsed)}</strong></span>
        </div>
        ${Object.entries(bk).map(([t, s]) => `<div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--line); font-size:0.84rem;"><span>${esc(t)}</span><span style="color:var(--muted);">${s.c} / ${s.t}</span></div>`).join("")}
        <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
          <button class="btn" id="rNew">New mock</button>
          <button class="btn btn-primary" data-close="reportModal">Review answers</button>
        </div>`;
      document.getElementById("rNew").onclick = () => { document.getElementById("reportModal").classList.remove("open"); ses = null; render(); };
      document.getElementById("reportModal").classList.add("open");
    }

    function updTime() {
      if (!ses) return;
      const el = document.getElementById("eTime"); el.className = "timer-digits";
      document.getElementById("ePause").textContent = paused ? "Resume" : "Pause";
      document.getElementById("ePause").style.display = ses.done ? "none" : "inline-flex";
      const s = ses.done ? ses.elapsed : (ses.dur ? ses.rem : ses.elapsed);
      el.textContent = fmtTime(s);
      if (!ses.done && ses.dur) { if (s <= 60) el.classList.add("danger"); else if (s <= 180) el.classList.add("warn"); }
    }

    function render() {
      document.getElementById("setupView").style.display = ses ? "none" : "block";
      document.getElementById("exStats").style.display = ses ? "flex" : "none";
      document.getElementById("exWs").style.display = ses ? "grid" : "none";
      if (!ses) return;

      const q = ses.qs[ses.idx], ch = ses.answers[ses.idx];
      document.getElementById("eAns").textContent = `${Object.keys(ses.answers).length} / ${ses.qs.length}`;
      document.getElementById("eRev").textContent = Object.keys(ses.rev).length;
      if (ses.done) {
        let c = 0, w = 0; ses.qs.forEach((it, i) => { const a = ses.answers[i]; if (a !== undefined) { if (a === it.answer) c++; else w++; } });
        document.getElementById("eScore").textContent = (c - w * 0.25).toFixed(2);
        document.getElementById("eAcc").textContent = (c + w) ? `${Math.round((c / (c + w)) * 100)}%` : "—";
      } else { document.getElementById("eScore").textContent = "—"; document.getElementById("eAcc").textContent = "—"; }

      document.getElementById("eMeta").innerHTML = `<span class="q-topic">${esc(q.topic)}</span>${q.source ? `<span class="q-sep">·</span><span class="q-tag warn">${esc(q.source)}</span>` : ""}`;
      document.getElementById("ePos").textContent = `${ses.idx + 1} / ${ses.qs.length}`;
      if (!optCache[ses.idx]) optCache[ses.idx] = shuffle([0, 1, 2, 3]);
      const order = optCache[ses.idx], letters = ["A", "B", "C", "D"], el = elim[ses.idx] || {};

      document.getElementById("eBody").innerHTML = `
        <div class="q-prompt">${q.prompt}</div>
        <div class="options">${order.map((oi, dp) => {
          let cls = "opt-btn", st = "";
          if (ses.done) { if (oi === q.answer) { cls += " correct"; st = `<span class="opt-status">Correct</span>`; } else if (oi === ch) { cls += " wrong"; st = `<span class="opt-status">Selected</span>`; } }
          else if (oi === ch) cls += " selected";
          else if (el[oi]) cls += " eliminated";
          return `<div class="opt-row"><button class="${cls}" ${ses.done ? "disabled" : ""} data-eo="${oi}"><span class="opt-letter">${letters[dp]}</span><span class="opt-text">${esc(q.options[oi])}</span>${st}</button>
            ${!ses.done ? `<button class="strike-btn ${el[oi] ? "active" : ""}" data-ee="${oi}" title="Cross out">×</button>` : ""}</div>`;
        }).join("")}</div>
        ${ses.done ? `<div class="explanation ${ch === q.answer ? "ok" : "no"}"><div class="exp-title ${ch === q.answer ? "ok" : "no"}">${ch === undefined ? "Skipped" : ch === q.answer ? "Correct" : "Incorrect"} · Answer: ${letters[order.indexOf(q.answer)]}</div><div class="exp-body">${esc(q.explanation)}</div>${q.hook ? `<div class="exp-hook">${esc(q.hook)}</div>` : ""}</div>` : ""}`;

      document.querySelectorAll("[data-eo]").forEach(b => b.onclick = () => { if (!ses.done) { ses.answers[ses.idx] = Number(b.dataset.eo); render(); } });
      document.querySelectorAll("[data-ee]").forEach(b => b.onclick = () => { const oi = Number(b.dataset.ee); if (!elim[ses.idx]) elim[ses.idx] = {}; if (elim[ses.idx][oi]) delete elim[ses.idx][oi]; else elim[ses.idx][oi] = true; render(); });

      document.getElementById("eMark").style.display = ses.done ? "none" : "inline-flex";
      document.getElementById("eMark").classList.toggle("active", !!ses.rev[ses.idx]);
      document.getElementById("eClear").style.display = ses.done ? "none" : "inline-flex";
      document.getElementById("eClear").disabled = ch === undefined;
      document.getElementById("ePrev").disabled = ses.idx === 0;
      document.getElementById("eNext").textContent = ses.done ? "Next" : "Save & Next";
      document.getElementById("eNext").disabled = ses.done && ses.idx === ses.qs.length - 1;
      document.getElementById("eSubmit").style.display = ses.done ? "none" : "inline-flex";
      document.getElementById("eNew").style.display = ses.done ? "inline-flex" : "none";

      document.getElementById("ePalCnt").textContent = `${ses.qs.length}`;
      const out = [];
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
      document.getElementById("eGrid").innerHTML = out.length ? out.join("") : `<div style="grid-column:1/-1; text-align:center; padding:12px; font-size:0.75rem; color:var(--muted);">None</div>`;
      document.querySelectorAll("[data-ej]").forEach(b => b.onclick = () => { ses.idx = Number(b.dataset.ej); render(); });
      updTime();
    }

    setInterval(() => {
      if (!ses || ses.done || paused || document.hidden || document.querySelector(".modal-backdrop.open")) return;
      ses.elapsed++;
      if (ses.dur) { ses.rem = Math.max(0, ses.rem - 1); if (ses.rem === 0) { submit(); return; } }
      updTime();
    }, 1000);

    document.getElementById("btnTheme").onclick = toggleTheme;
    document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
      const k = b.dataset.p;
      if (k === "snap15") start("SNAP", shuffle([...shuffle(pools.grammar).slice(0, 6), ...shuffle(pools.idioms).slice(0, 4), ...shuffle(pools.reading).slice(0, 5)]), 660);
      if (k === "bank30") start("Banking", shuffle([...shuffle(pools.grammar).slice(0, 14), ...shuffle(pools.idioms).slice(0, 8), ...shuffle(pools.reading).slice(0, 8)]), 1200);
      if (k === "full40") start("Mixed", shuffle([...pools.grammar, ...pools.idioms, ...pools.reading, ...wordQs]).slice(0, 40), 1800);
      if (k === "words20") start("Words", shuffle(wordQs).slice(0, 20), 900);
    });
    document.getElementById("btnGoCustom").onclick = () => {
      let pool = [];
      if (document.getElementById("cG").checked) pool.push(...pools.grammar);
      if (document.getElementById("cI").checked) pool.push(...pools.idioms);
      if (document.getElementById("cR").checked) pool.push(...pools.reading);
      if (document.getElementById("cW").checked) pool.push(...wordQs);
      if (document.getElementById("exPyq").checked) pool = pool.filter(isPyq);
      const n = parseInt(document.getElementById("exN").value, 10), pace = parseInt(document.getElementById("exT").value, 10);
      const chosen = shuffle(pool).slice(0, n);
      start("Custom", chosen, pace * chosen.length);
    };
    document.getElementById("eMark").onclick = () => { ses.rev[ses.idx] = true; if (ses.idx < ses.qs.length - 1) ses.idx++; render(); };
    document.getElementById("eClear").onclick = () => { delete ses.answers[ses.idx]; render(); };
    document.getElementById("ePrev").onclick = () => { if (ses.idx > 0) { ses.idx--; render(); } };
    document.getElementById("eNext").onclick = () => { if (!ses.done) delete ses.rev[ses.idx]; if (ses.idx < ses.qs.length - 1) ses.idx++; else if (!ses.done) toast("Saved"); render(); };
    document.getElementById("ePause").onclick = () => { paused = !paused; updTime(); };
    document.getElementById("eSubmit").onclick = () => { const sk = ses.qs.length - Object.keys(ses.answers).length; confirmBox("Submit mock?", sk ? `${sk} unanswered. Submit now?` : "Submit and view results?", "Submit", submit); };
    document.getElementById("eNew").onclick = () => { ses = null; render(); };
    document.getElementById("eExit").onclick = () => { if (!ses.done) confirmBox("Exit mock?", "This attempt will not be saved.", "Exit", () => { ses = null; render(); }, true); else { ses = null; render(); } };
    document.querySelectorAll("[data-ep]").forEach(b => b.onclick = () => { palTab = b.dataset.ep; document.querySelectorAll("[data-ep]").forEach(x => x.classList.toggle("active", x === b)); render(); });
    document.getElementById("btnHist").onclick = () => {
      document.getElementById("reportTitle").textContent = "Past mocks";
      document.getElementById("reportBody").innerHTML = store.examHistory.length
        ? store.examHistory.map(e => `<div style="display:flex; justify-content:space-between; padding:9px 0; border-bottom:1px solid var(--line); font-size:0.86rem;"><span><strong>${esc(e.scopeLabel)}</strong> <span style="color:var(--muted); margin-left:6px;">${esc(e.date)}</span></span><span>${e.score.toFixed(2)}/${e.total} · ${e.accuracy}% · ${fmtTime(e.elapsed)}</span></div>`).join("")
        : `<p style="color:var(--muted); font-size:0.88rem;">No mocks yet.</p>`;
      document.getElementById("reportModal").classList.add("open");
    };
  };

  window.ENG = { getTheme, applyTheme, toggleTheme, todayDay, toast, detectWordTrainer, navHtml };
})();
