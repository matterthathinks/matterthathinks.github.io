/*
 * App core: saved progress, theme, screens (Home, Roots, Progress) and start-up.
 */

/* ===== Sessions ===== */
const SESSIONS = {};
function addSession(number, data) { SESSIONS[number] = data; }
const allWords = () => Object.entries(SESSIONS).flatMap(([n, s]) => s.words.map((w) => ({ ...w, session: +n })));
const findWord = (name) => allWords().find((w) => w.word === name);
const allRoots = () => Object.assign({}, ...Object.values(SESSIONS).map((s) => s.roots));

/* ===== Saved progress (stays in this browser) ===== */
const KEY = 'wordTrainer.v1';
const GAPS = [0, 1, 3, 7, 16, 35]; // days until a word comes back
let S = { p: {}, own: {}, days: {}, course: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
const stat = (w) => S.p[w.word] || { box: 0, due: 0, seen: 0, miss: 0 };
const dueWords = () => allWords().filter((w) => stat(w).seen && stat(w).due <= today());
const newWords = () => allWords().filter((w) => !stat(w).seen);
const weakWords = () => allWords().filter((w) => stat(w).miss && stat(w).box < 3);

function mark(word, right) {
  const p = stat(word);
  const early = p.seen && p.due > today();
  p.seen++;
  if (!right) { p.miss++; p.box = 1; p.due = today(); }
  else if (!early) { p.box = Math.min(5, p.box + 1); p.due = today() + GAPS[p.box]; }
  S.p[word.word] = p;
  S.days[today()] = 1;
  save();
}

/* ===== Helpers ===== */
const $ = (id) => document.getElementById(id);
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const shuffle = (list) => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const example = (w, blank) => esc(w.example).replace(/\[([^\]]*)\]/, (_, x) => (blank ? '_______' : `<b>${x}</b>`));
function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) {}
}

/* ===== Icons and theme ===== */
const svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>'),
  sound: svg('<path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6"/>'),
};
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('theme').innerHTML = theme === 'dark' ? ICON.sun : ICON.moon;
  $('theme').setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
function firstTheme() {
  try {
    const t = localStorage.getItem('english.theme') || localStorage.getItem('wordTrainer.theme');
    if (t === 'dark' || t === 'light') return t;
  } catch (e) {}
  return 'light';
}

/* ===== Screens ===== */
const TABS = { home: 'Home', sessions: 'Sessions', review: 'Review', roots: 'Roots', progress: 'Progress' };
const SCREENS = {
  home() {
    const last = SESSIONS[S.last] ? S.last : null;
    const state = last && S.course[last];
    const resume = state && !state.done;
    $('view').innerHTML = `
      <p class="eyebrow">Welcome back</p><h1>Build your words,<br>one root at a time.</h1>
      <div class="card">
        <h2>${resume ? 'Where you left off' : 'Your course'}</h2>
        <p class="small">${resume ? `Session ${last}: ${esc(SESSIONS[last].title)}` : 'Read, practise, then come back to review.'}</p>
        <a class="btn primary" href="#${resume ? 'session-' + last : 'sessions'}">${resume ? 'Continue' : 'Open sessions'}</a>
      </div>
      ${Object.keys(S.course).length ? '' : '<div class="card"><h2>New here?</h2><p class="small">Two minutes on how the course works.</p><a class="btn" href="#read-start">Start here</a></div>'}
      <div class="card">
        <h2>${dueWords().length} to review</h2>
        <p class="small">${newWords().length} words not tested yet.</p>
        <a class="btn" href="#review">Go to review</a>
      </div>`;
  },
  roots() {
    const words = allWords();
    $('view').innerHTML = '<h1>Roots</h1><p class="small">Learn one root and several words open up.</p>' +
      Object.entries(allRoots()).map(([root, [meaning, language]]) => `
        <div class="card"><p class="eyebrow">${esc(language)}</p><h2>${esc(root)}: ${esc(meaning)}</h2>
        <p>${words.filter((w) => w.roots.includes(root)).map((w) => esc(w.word)).join(', ')}</p></div>`).join('');
  },
  progress() {
    $('view').innerHTML = '<h1>Progress</h1><div class="card">' +
      Object.keys(SESSIONS).map((n) => {
        const words = SESSIONS[n].words;
        const known = words.filter((w) => stat(w).box >= 3).length;
        return `<p>Session ${n}: ${known} of ${words.length} mastered</p><span class="bar"><i style="width:${(known / words.length) * 100}%"></i></span>`;
      }).join('') + `<p class="small">Mastered means three correct answers on spaced days.</p></div>
      <div class="card"><h2>Backup</h2><p class="small">Progress lives in this browser. Copy to move it, download a file, or paste/import a Word Trainer or all-in-one English backup.</p>
      <textarea id="backup">${esc(JSON.stringify(S))}</textarea>
      <div class="row"><button class="primary" data-act="copy">Copy</button><button data-act="restore">Restore</button><button data-act="download">Download</button><button data-act="import">Import file</button><input type="file" id="bkFile" accept=".json" style="display:none;"></div><p id="msg" class="small" role="status"></p></div>`;
  },
};

/* ===== Routing: the address (#home, #session-1) decides the screen ===== */
let moves = 0;
function show() {
  const name = location.hash.slice(1) || 'home';
  const session = name.match(/^session-(\d+)$/);
  if (session && SESSIONS[session[1]]) showSession(+session[1]);
  else if (name === 'review') showReview();
  else if (name.startsWith('read-')) showReading(name.slice(5));
  else (SCREENS[name] || SCREENS.home)();
  const tab = session || name.startsWith('read-') ? 'sessions' : SCREENS[name] || name === 'sessions' || name === 'review' ? name : 'home';
  $('tabs').innerHTML = Object.entries(TABS).map(([k, v]) => `<a href="#${k}" class="${k === tab ? 'on' : ''}">${v}</a>`).join('');
  $('back').style.visibility = 'visible';
  $('back').setAttribute('aria-label', name === 'home' ? 'Back to English' : 'Back');
  scrollTo(0, 0);
}
SCREENS.sessions = () => showSessionList();

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'back') {
    const name = location.hash.slice(1) || 'home';
    if (name === 'home') location.href = '../index.html';
    else if (moves > 0) history.back();
    else location.hash = 'home';
  }
  else if (b.id === 'theme') {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('english.theme', next);
      localStorage.setItem('wordTrainer.theme', next);
    } catch (err) {}
  }
  else if (d.say) speak(d.say);
  else if (d.act === 'copy') {
    $('backup').select();
    navigator.clipboard.writeText($('backup').value).then(() => { $('msg').textContent = 'Copied.'; }, () => { $('msg').textContent = 'Use your keyboard to copy.'; });
  } else if (d.act === 'restore') {
    try {
      const parsed = JSON.parse($('backup').value);
      const old = parsed && parsed.app === 'english.all' && parsed.sites && parsed.sites['wordTrainer.v1']
        ? parsed.sites['wordTrainer.v1'] : parsed;
      if (!old || !old.p) throw new Error('not a backup');
      S = Object.assign({ p: {}, own: {}, days: {}, course: {} }, old); save(); show();
      $('msg').textContent = 'Restored.';
    } catch (err) { $('msg').textContent = 'That text is not a valid backup.'; }
  } else if (d.act === 'download') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    a.download = `wordTrainer-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    $('msg').textContent = 'Downloaded.';
  } else if (d.act === 'import') {
    const fi = $('bkFile');
    if (fi) {
      fi.onchange = (ev) => {
        const f = ev.target.files[0]; if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          try {
            const parsed = JSON.parse(rd.result);
            const old = parsed && parsed.app === 'english.all' && parsed.sites && parsed.sites['wordTrainer.v1']
              ? parsed.sites['wordTrainer.v1'] : parsed;
            if (!old || !old.p) throw new Error('not a backup');
            S = Object.assign({ p: {}, own: {}, days: {}, course: {} }, old); save(); show();
            $('msg').textContent = 'Restored from file.';
          } catch (err) { $('msg').textContent = 'That file is not a valid backup.'; }
        };
        rd.readAsText(f); ev.target.value = '';
      };
      fi.click();
    }
  }
  else if (!courseClick(d)) reviewClick(d);
});
document.addEventListener('input', (e) => {
  const word = e.target.dataset.own;
  if (word) { S.own[word] = e.target.value; save(); }
});

/* ===== Start-up: load each session file named in data/sessions.js ===== */
async function start() {
  setTheme(firstTheme());
  $('back').innerHTML = ICON.back;
  $('view').innerHTML = '<p class="small">Loading sessions…</p>';
  await Promise.all(SESSION_LIST.map((n) => new Promise((done) => {
    const script = document.createElement('script');
    script.src = `data/session-${String(n).padStart(2, '0')}.js`;
    script.onload = done;
    script.onerror = done; // a missing file is skipped
    document.body.appendChild(script);
  })));
  addEventListener('hashchange', () => { moves++; show(); });
  show();
}
