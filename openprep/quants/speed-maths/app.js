/* ===================== CONFIG ===================== */
const TABLES_MAX_N = 30;
const HARD_TABLES = new Set([13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29]);
const SQUARES_MEM_MAX = 50;
const SQUARES_REF_MAX = 100;
const CUBES_MAX = 20;
const FRACTIONS_MAX_X = 30;
const FRACTIONS_MAX_N = 5;
const FRACTIONS_HARD_LO = 11;
const FRACTIONS_HARD_HI = 29;
const TIME_STEPS = [12, 10, 8, 6, 4];
const STREAK_TO_STEP_DOWN = 5;
const STORAGE_KEY = 'numberLedgerState_v3';
const TABS = ['tables', 'squares', 'cubes', 'fractions', 'numbers', 'practice'];

/* ===================== STATE ===================== */
function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function yesterdayISO() {
  const d = new Date(Date.now() - 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  return {
    theme: 'dark',
    sound: false,
    dailyStreak: 0,
    lastPracticeDate: null,
    timeLimits: { tables: 12, squares: 12, cubes: 12, fractions: 10, powers: 12, sprint: 15, mixed: 12, weak: 12 },
    streaks:    { tables: 0,  squares: 0,  cubes: 0,  fractions: 0,  powers: 0,  sprint: 0,  mixed: 0,  weak: 0 },
    totals: {
      tables:    { seen: 0, correct: 0 },
      squares:   { seen: 0, correct: 0 },
      cubes:     { seen: 0, correct: 0 },
      fractions: { seen: 0, correct: 0 },
      powers:    { seen: 0, correct: 0 },
      sprint:    { seen: 0, correct: 0 },
      mixed:     { seen: 0, correct: 0 },
      weak:      { seen: 0, correct: 0 },
    },
    bestAvgMs: {}, // mode -> fastest round avg ms (>= 5 Qs, >= 70% acc)
    facts: { tables: {}, squares: {}, cubes: {}, fractions: {}, powers: {}, sprint: {} },
  };
}

function loadState() {
  const d = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return d;
    const p = JSON.parse(raw);
    return {
      theme: p.theme ?? d.theme,
      sound: !!p.sound,
      dailyStreak: p.dailyStreak || 0,
      lastPracticeDate: p.lastPracticeDate || null,
      timeLimits: Object.assign(d.timeLimits, p.timeLimits || {}),
      streaks: Object.assign(d.streaks, p.streaks || {}),
      totals: Object.assign(d.totals, p.totals || {}),
      bestAvgMs: p.bestAvgMs || {},
      facts: Object.assign(d.facts, p.facts || {}),
    };
  } catch (e) {
    return d;
  }
}
let state = loadState();
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

/* ===================== SOUND (WEB AUDIO, MUTED BY DEFAULT) ===================== */
let audioCtx = null;
function playTone(kind) {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (kind === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.3, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now); osc.stop(now + 0.15);
    } else if (kind === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now); osc.stop(now + 0.19);
    } else if (kind === 'done') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now); osc.stop(now + 0.38);
    }
  } catch (e) {}
}

/* ===================== THEME & SOUND TOGGLES ===================== */
function readSharedTheme() {
  try {
    const raw = localStorage.getItem('mtt-theme') || localStorage.getItem('mockTestThemeV1') || localStorage.getItem('quants.theme') || localStorage.getItem('english.theme');
    if (raw) {
      const clean = raw.replace(/"/g, '').trim();
      if (clean === 'dark' || clean === 'light') return clean;
    }
  } catch (e) {}
  return state.theme || 'light';
}
function applyTheme() {
  const mode = readSharedTheme();
  state.theme = mode;
  document.documentElement.setAttribute('data-theme', mode);
  document.querySelector('.theme-icon').textContent = mode === 'dark' ? '☀' : '☾';
}
function applySound() {
  const btn = document.getElementById('soundToggle');
  btn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
  btn.title = state.sound ? 'Sound on (click to mute)' : 'Sound off (click to enable)';
  btn.querySelector('.sound-icon').textContent = state.sound ? '🔊' : '🔇';
}
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  state.theme = next;
  saveState();
  try {
    ['mtt-theme', 'quants.theme', 'english.theme', 'reasoning.theme', 'gk.theme', 'wordTrainer.theme'].forEach(k => localStorage.setItem(k, next));
    localStorage.setItem('mockTestThemeV1', JSON.stringify(next));
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', next);
  document.querySelector('.theme-icon').textContent = next === 'dark' ? '☀' : '☾';
});
addEventListener('storage', (e) => {
  if (['mtt-theme', 'mockTestThemeV1', 'quants.theme', 'english.theme'].includes(e.key)) applyTheme();
});
document.getElementById('soundToggle').addEventListener('click', () => {
  state.sound = !state.sound;
  saveState();
  applySound();
  if (state.sound) playTone('correct');
});
applyTheme();
applySound();

/* ===================== HELPERS ===================== */
function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function pctOf(n, x) { return Math.round((n / x) * 10000) / 100; }
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function formatMs(ms) { return (ms / 1000).toFixed(1) + 's'; }

function masteryClass(category, key) {
  const rec = state.facts[category] && state.facts[category][key];
  if (!rec || !rec.seen) return '';
  if (rec.wrong >= 1) return 'm-weak';
  if (rec.slow) return 'm-mid';
  return 'm-strong';
}

/* ===================== MATH SHORTCUT GENERATORS ===================== */
function getTableSplit(n, m) {
  const prod = n * m;
  if (n === 1) return `identity → ${m}`;
  if (n === 10) return `append 0 → ${prod}`;
  if (n === 11 && m <= 9) return `repeat digit → ${prod}`;
  if (n === 19) return `20×${m} − ${m} = ${20 * m} − ${m}`;
  if (n === 29) return `30×${m} − ${m} = ${30 * m} − ${m}`;
  if (n === 9) return `10×${m} − ${m} = ${10 * m} − ${m}`;
  if (n === 25) return `(${m} × 100) ÷ 4`;
  if (n === 15) return `10×${m} + half = ${10 * m} + ${5 * m}`;
  if (n === 23) return `25×${m} − 2×${m} = ${25 * m} − ${2 * m}`;
  if (n === 18) return `20×${m} − 2×${m} = ${20 * m} − ${2 * m}`;
  if (n === 28) return `30×${m} − 2×${m} = ${30 * m} − ${2 * m}`;
  if (n === 12 || n === 13 || n === 14 || n === 16 || n === 17) {
    const u = n - 10;
    return `10×${m} + ${u}×${m} = ${10 * m} + ${u * m}`;
  }
  if (n >= 21 && n <= 27) {
    const u = n - 20;
    return `20×${m} + ${u}×${m} = ${20 * m} + ${u * m}`;
  }
  return `${Math.floor(n / 10) * 10}×${m} + ${n % 10}×${m}`;
}

function getTableMeta(n) {
  if (n === 19) return 'Anchor 20n − n';
  if (n === 29) return 'Anchor 30n − n';
  if (n === 23) return 'Anchor 25n − 2n';
  if (n === 25) return 'Quarter of 100n';
  if (n === 15) return '10n + half';
  if (n === 13 || n === 17) return `Split 10 + ${n - 10}`;
  if (HARD_TABLES.has(n)) return 'High-priority drill';
  if (n <= 10) return 'Foundation table';
  return 'Core multiple';
}

function getSquareShortTag(n) {
  if (n === 25) return 'mirror hub';
  if (n === 32) return '2¹⁰';
  if (n === 33) return 'rev 99²';
  if (n === 36) return '6⁴';
  if (n === 38) return 'triple 4';
  if (n === 50) return '50-base';
  if (n % 10 === 5 && n > 5) return `${Math.floor(n / 10)}×${Math.floor(n / 10) + 1}|25`;
  if (n >= 41 && n <= 49) return `50−${50 - n}`;
  if (n > 25 && n <= 40) return `${25 - (n - 25)}²+${100 * (n - 25)}`;
  if (n >= 21 && n <= 24) return `twin ${50 - n}²`;
  return '';
}

function getSquareDerivation(n) {
  const sq = n * n;
  if (n === 25) return `Center anchor for the mirror rule: (25+d)² and (25−d)² always share the same last two digits and differ by 100d.`;
  if (n === 32) return `Binary landmark 2¹⁰ = 1024 · Also mirror of 18²: 324 + 700 = 1024.`;
  if (n === 33) return `Exact reverse of 99² (9801) · Also mirror of 17²: 289 + 800 = 1089.`;
  if (n === 36) return `6⁴ = 1296 · Also mirror of 14²: 196 + 1100 = 1296.`;
  if (n === 38) return `Triple-4 landmark · Mirror of 12²: 144 + 1300 = 1444.`;
  if (n === 50) return `50-base center: 50² = 2500.`;
  if (n % 10 === 5) {
    const a = Math.floor(n / 10);
    return `Ends in 5: ${a} × ${a + 1} = ${a * (a + 1)}, append 25 → ${sq}.`;
  }
  if (n >= 41 && n <= 49) {
    const d = 50 - n;
    return `50-base countdown (d=${d}): (25−${d}) | ${d}² → ${25 - d} | ${String(d * d).padStart(2, '0')} = ${sq}.`;
  }
  if (n > 25 && n <= 40) {
    const d = n - 25;
    const m = 25 - d;
    return `Mirror around 25 (d=${d}): ${m}² + ${100 * d} = ${m * m} + ${100 * d} = ${sq}.`;
  }
  if (n >= 51 && n <= 75) {
    const d = n - 50;
    const carry = Math.floor((d * d) / 100);
    const tail = String((d * d) % 100).padStart(2, '0');
    const left = 25 + d;
    return carry
      ? `50-base (d=${d}): (${left}) | ${d * d} → carry +${carry} → ${left + carry} | ${tail} = ${sq}.`
      : `50-base (d=${d}): (25+${d}) | ${d}² → ${left} | ${tail} = ${sq}.`;
  }
  if (n >= 76 && n <= 100) {
    const d = 100 - n;
    const carry = Math.floor((d * d) / 100);
    const tail = String((d * d) % 100).padStart(2, '0');
    const left = n - d;
    return carry
      ? `100-base (d=${d}): (${n}−${d}) | ${d * d} → carry +${carry} → ${left + carry} | ${tail} = ${sq}.`
      : `100-base (d=${d}): (${n}−${d}) | ${d}² → ${left} | ${tail} = ${sq}.`;
  }
  if (n >= 20 && n <= 24) {
    const d = 25 - n;
    const twin = 25 + d;
    return `Core square ${sq} · Mirror twin is ${twin}² = ${twin * twin} (+${100 * d}, same last two digits).`;
  }
  return `Core anchor: ${n} × ${n} = ${sq}${n <= 10 ? ` (step from ${n - 1}²: ${(n - 1) * (n - 1)} + ${2 * n - 1})` : ''}.`;
}

function getCubeDerivation(n) {
  const cb = n * n * n;
  const hooks = {
    11: 'Palindrome row of Pascal’s triangle: 1-3-3-1 → 1331.',
    12: '12² = 144, × 12 → 1440 + 288 = 1728 (gross × 12).',
    13: 'Binomial: 1000 + 900 + 270 + 27 = 2197.',
    14: 'Ends in 4 (stays 4): 196 × 14 = 2744.',
    15: '225 × 15 = 2250 + 1125 = 3375 (.375 = 3/8!).',
    16: 'Power of 2: 2¹² = 4096 (also 64²!).',
    17: 'Hook: 7² = 49 followed by 13 → 4913 (ends in 3 → root 7).',
    18: 'Digit sum equals base: 5 + 8 + 3 + 2 = 18.',
    19: '20³ = 8000; step down 3×400 − 3×20 + 1 = 1141 → 6859.',
    20: '2³ = 8, append three zeros → 8000.',
  };
  if (hooks[n]) return hooks[n];
  const u = n % 10;
  const cu = cb % 10;
  const pairNote = u === cu ? `Last digit ${u} stays ${cu}.` : `Last-digit swap pair: ${u} ↔ ${cu}.`;
  return `${n}² × ${n} = ${n * n} × ${n} = ${cb}. ${pairNote}`;
}

/* ===================== TABS, INDICATOR, HASH & BOTTOM NAV ===================== */
let activeTab = 'tables';
const tabBtns = [...document.querySelectorAll('.tab-btn')];
const bnavBtns = [...document.querySelectorAll('.bnav-btn')];
const tabIndicator = document.getElementById('tabIndicator');

function positionTabIndicator() {
  const activeBtn = document.querySelector('.tab-btn.is-active');
  if (!activeBtn || activeBtn.offsetParent === null) return;
  tabIndicator.style.width = activeBtn.offsetWidth + 'px';
  tabIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function switchTab(tab, updateHash = true) {
  if (!TABS.includes(tab)) tab = 'tables';
  activeTab = tab;
  tabBtns.forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  bnavBtns.forEach(b => b.classList.toggle('is-active', b.dataset.tab === tab));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('is-active', p.id === tab));
  if (tab !== 'practice') endLiveQuiz(false);
  if (updateHash && location.hash !== '#' + tab) {
    history.pushState(null, '', '#' + tab);
  }
  positionTabIndicator();
  if (tab === 'tables') refreshTablesMasteryUI();
  if (tab === 'practice') renderPracticeSetup();
  if (tab === 'squares') renderSquaresGroups();
  if (tab === 'cubes') renderCubesGroups();
  if (tab === 'fractions') renderFractions();
}

tabBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
bnavBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
window.addEventListener('resize', positionTabIndicator);
window.addEventListener('hashchange', () => {
  const h = location.hash.replace('#', '');
  if (TABS.includes(h)) switchTab(h, false);
});

/* ===================== TABLES STATE & LOGIC ===================== */
let tableView = 'cards';     // 'cards' | 'focus' | 'grid'
let tableMaxM = 10;          // 10 | 12 | 20
let tableFilter = 'all';     // 'all' | 'hard' | 'weak'
let tableSearchQuery = '';
let focusTableN = 17;
let focusHideAnswers = false;
let collapsedTables = new Set(); // tracks collapsed cards
let activeMatrixCell = null;

function tableHasWeakFact(n) {
  for (let m = 2; m <= 20; m++) {
    const rec = state.facts.tables[`${n}x${m}`];
    if (rec && rec.wrong >= 1) return true;
  }
  return false;
}
function tableWeakCount() {
  let c = 0;
  for (let n = 1; n <= TABLES_MAX_N; n++) if (tableHasWeakFact(n)) c++;
  return c;
}
function tableMasteryStats(n) {
  let seen = 0, weak = 0, strong = 0;
  for (let m = 2; m <= tableMaxM; m++) {
    const rec = state.facts.tables[`${n}x${m}`];
    if (!rec || !rec.seen) continue;
    seen++;
    if (rec.wrong >= 1) weak++;
    else if (!rec.slow) strong++;
  }
  return { seen, weak, strong };
}

function parseTableSearch(raw) {
  const q = raw.trim().toLowerCase().replace(/×/g, 'x').replace(/\*/g, 'x').replace(/\s+/g, '');
  if (!q) return { type: 'none' };
  const pairMatch = q.match(/^(\d+)x(\d+)$/);
  if (pairMatch) {
    const a = parseInt(pairMatch[1], 10);
    const b = parseInt(pairMatch[2], 10);
    if (a > 0 && b > 0) return { type: 'pair', a, b, prod: a * b };
  }
  if (/^\d+$/.test(q)) {
    const num = parseInt(q, 10);
    return { type: 'num', num };
  }
  return { type: 'none' };
}

function getFilteredTables() {
  const parsed = parseTableSearch(tableSearchQuery);
  const matchingTables = new Set();
  if (parsed.type === 'pair') {
    matchingTables.add(parsed.a);
    matchingTables.add(parsed.b);
  } else if (parsed.type === 'num') {
    if (parsed.num >= 1 && parsed.num <= TABLES_MAX_N) matchingTables.add(parsed.num);
    for (let a = 1; a <= TABLES_MAX_N; a++) {
      if (parsed.num % a === 0) {
        const b = parsed.num / a;
        if (b >= 1 && b <= tableMaxM) matchingTables.add(a);
      }
    }
  }
  const out = [];
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    if (tableFilter === 'hard' && !HARD_TABLES.has(n)) continue;
    if (tableFilter === 'weak' && !tableHasWeakFact(n)) continue;
    if (parsed.type !== 'none' && !matchingTables.has(n)) continue;
    out.push(n);
  }
  return out;
}

function renderSearchResult() {
  const box = document.getElementById('tableSearchResult');
  const parsed = parseTableSearch(tableSearchQuery);
  if (parsed.type === 'none') {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  if (parsed.type === 'pair') {
    const split = getTableSplit(parsed.a, parsed.b);
    box.innerHTML = `
      <div class="sr-head">${parsed.a} × ${parsed.b} = ${parsed.prod}</div>
      <div class="sr-split">Mental split: ${split}</div>
      <div class="sr-factors">
        <button class="sr-chip" data-focus-n="${Math.min(TABLES_MAX_N, parsed.a)}">Open ${parsed.a}× in Focus</button>
        <button class="sr-chip" data-drill-n="${Math.min(TABLES_MAX_N, parsed.a)}">Drill ${parsed.a}×</button>
      </div>
    `;
  } else {
    const num = parsed.num;
    const pairs = [];
    for (let a = 1; a <= TABLES_MAX_N; a++) {
      if (num % a === 0) {
        const b = num / a;
        if (b >= 1 && b <= 20) pairs.push({ a, b });
      }
    }
    const chips = [];
    if (num >= 1 && num <= TABLES_MAX_N) {
      chips.push(`<button class="sr-chip" data-focus-n="${num}">Jump to ${num}× table</button>`);
    }
    pairs.slice(0, 10).forEach(p => {
      chips.push(`<button class="sr-chip" data-focus-n="${p.a}">${p.a} × ${p.b}</button>`);
    });
    box.innerHTML = `
      <div class="sr-head">${num <= TABLES_MAX_N ? `Table ${num}× &amp; ` : ''}Factor pairs for ${num}</div>
      <div class="sr-split">${pairs.length ? `${pairs.length} match${pairs.length > 1 ? 'es' : ''} in 1–30 × 1–20` : 'No factor pair inside 1–30 × 1–20'}</div>
      <div class="sr-factors">${chips.join('')}</div>
    `;
  }
  box.querySelectorAll('[data-focus-n]').forEach(btn => {
    btn.addEventListener('click', () => {
      focusTableN = parseInt(btn.dataset.focusN, 10);
      setTableView('focus');
    });
  });
  box.querySelectorAll('[data-drill-n]').forEach(btn => {
    btn.addEventListener('click', () => launchSingleTableDrill(parseInt(btn.dataset.drillN, 10)));
  });
}

function buildCardHTML(n, parsed) {
  const isCollapsed = collapsedTables.has(n);
  const st = tableMasteryStats(n);
  const isDirectHit = parsed.type === 'pair' && parsed.a === n || (parsed.type === 'num' && parsed.num === n);
  let tagHtml = '';
  if (st.weak > 0) tagHtml = `<span class="t-card-tag is-weak">${st.weak} weak</span>`;
  else if (st.strong >= 5) tagHtml = `<span class="t-card-tag is-strong">solid</span>`;
  else if (HARD_TABLES.has(n)) tagHtml = `<span class="t-card-tag">hard</span>`;

  const twoCols = tableMaxM > 10;
  const splitPoint = Math.ceil(tableMaxM / 2);
  const renderCol = (lo, hi) => {
    let rows = '';
    for (let m = lo; m <= hi; m++) {
      const prod = n * m;
      const hit = (parsed.type === 'pair' && parsed.a === n && parsed.b === m) || (parsed.type === 'num' && prod === parsed.num);
      const mClass = masteryClass('tables', `${n}x${m}`);
      rows += `<div class="t-row ${hit ? 'is-hit' : ''} ${mClass}" data-n="${n}" data-m="${m}">
        <span class="op">${n} × ${m}</span>
        <span class="res">${prod}</span>
      </div>`;
    }
    return `<div class="t-col">${rows}</div>`;
  };

  return `
    <article class="t-card ${isCollapsed ? 'is-collapsed' : ''} ${isDirectHit ? 'is-hit' : ''}" id="tcard-${n}">
      <div class="t-card-head" data-toggle="${n}">
        <div class="t-card-left">
          <span class="t-card-n">${n}×</span>
          ${tagHtml}
        </div>
        <div class="t-card-btns">
          <button class="t-mini-act" data-focus="${n}" title="Open in Focus view">Focus</button>
          <button class="t-mini-act" data-drill="${n}" title="Drill ${n}× table">Drill</button>
        </div>
      </div>
      <div class="t-card-cols ${twoCols ? 'has-two' : ''}">
        ${twoCols ? renderCol(1, splitPoint) + renderCol(splitPoint + 1, tableMaxM) : renderCol(1, tableMaxM)}
      </div>
    </article>
  `;
}

function renderTablesCards() {
  const wrap = document.getElementById('tablesBandContainer');
  const parsed = parseTableSearch(tableSearchQuery);
  const filtered = getFilteredTables();

  if (!filtered.length) {
    wrap.innerHTML = `<div class="search-result">No tables match this filter right now. Try switching back to <strong>All</strong> or clearing search.</div>`;
    return;
  }

  const bands = [
    { label: '1–10 · Foundations', sub: 'Instant anchors', nums: filtered.filter(n => n <= 10) },
    { label: '11–20 · Core Teens', sub: 'Split 10 + unit (or 20 − 1 for 19)', nums: filtered.filter(n => n >= 11 && n <= 20) },
    { label: '21–30 · Upper Tier', sub: 'Split 20 + unit (or 25n−2n, 30n−n)', nums: filtered.filter(n => n >= 21) },
  ].filter(b => b.nums.length > 0);

  wrap.innerHTML = bands.map(b => `
    <div class="band">
      <h3 class="band-title">${b.label} <span class="band-sub">${b.sub}</span></h3>
      <div class="cards-grid ${tableMaxM > 10 ? 'is-wide' : ''}">
        ${b.nums.map(n => buildCardHTML(n, parsed)).join('')}
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('.t-card-head').forEach(head => {
    head.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const n = parseInt(head.dataset.toggle, 10);
      if (collapsedTables.has(n)) collapsedTables.delete(n);
      else collapsedTables.add(n);
      head.closest('.t-card').classList.toggle('is-collapsed');
    });
  });
  wrap.querySelectorAll('[data-focus]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      focusTableN = parseInt(btn.dataset.focus, 10);
      setTableView('focus');
    });
  });
  wrap.querySelectorAll('[data-drill]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      launchSingleTableDrill(parseInt(btn.dataset.drill, 10));
    });
  });
  wrap.querySelectorAll('.t-row').forEach(row => {
    row.addEventListener('click', () => {
      const existing = row.nextElementSibling;
      if (existing && existing.classList.contains('t-row-tip')) { existing.remove(); return; }
      const n = parseInt(row.dataset.n, 10);
      const m = parseInt(row.dataset.m, 10);
      const tip = document.createElement('div');
      tip.className = 't-row-tip';
      tip.textContent = getTableSplit(n, m);
      row.after(tip);
    });
  });
}

function renderTablesFocus() {
  document.getElementById('focusNumLabel').textContent = `${focusTableN}×`;
  document.getElementById('focusMetaLabel').textContent = `${getTableMeta(focusTableN)} · ×1 to ×${tableMaxM}`;
  document.getElementById('focusDrillBtn').textContent = `Drill ${focusTableN}× now`;
  const hideBtn = document.getElementById('focusToggleAnswers');
  hideBtn.setAttribute('aria-pressed', focusHideAnswers ? 'true' : 'false');
  hideBtn.innerHTML = focusHideAnswers ? 'Show answers <kbd>Space</kbd>' : 'Hide answers <kbd>Space</kbd>';

  const chips = document.getElementById('focusChips');
  chips.innerHTML = '';
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    const b = document.createElement('button');
    b.className = `chip ${n === focusTableN ? 'is-active' : ''} ${tableHasWeakFact(n) ? 'has-weak' : ''}`;
    b.textContent = n;
    b.addEventListener('click', () => { focusTableN = n; renderTablesFocus(); });
    chips.appendChild(b);
  }

  const ledger = document.getElementById('focusLedger');
  let html = '';
  for (let m = 1; m <= tableMaxM; m++) {
    const prod = focusTableN * m;
    html += `<div class="fl-row ${focusHideAnswers ? 'is-masked' : ''}" data-m="${m}">
      <span class="fl-eq">${focusTableN} × ${m} =</span>
      <span class="fl-ans">${prod}</span>
      <span class="fl-split">${getTableSplit(focusTableN, m)}</span>
    </div>`;
  }
  ledger.innerHTML = html;
  ledger.querySelectorAll('.fl-row').forEach(r => {
    r.addEventListener('click', () => {
      if (r.classList.contains('is-masked')) r.classList.remove('is-masked');
    });
  });
}

function renderTablesMatrix() {
  const table = document.getElementById('tablesMatrix');
  const parsed = parseTableSearch(tableSearchQuery);
  const rows = [];
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    if (tableFilter === 'hard' && !HARD_TABLES.has(n)) continue;
    if (tableFilter === 'weak' && !tableHasWeakFact(n)) continue;
    rows.push(n);
  }

  let head = '<thead><tr><th>×</th>';
  for (let m = 1; m <= tableMaxM; m++) head += `<th data-col="${m}">${m}</th>`;
  head += '</tr></thead>';

  let body = '<tbody>';
  for (const n of rows) {
    body += `<tr><th data-row="${n}">${n}</th>`;
    for (let m = 1; m <= tableMaxM; m++) {
      const prod = n * m;
      const mc = masteryClass('tables', `${n}x${m}`);
      const isHit = (parsed.type === 'pair' && parsed.a === n && parsed.b === m) || (parsed.type === 'num' && prod === parsed.num);
      body += `<td class="${mc} ${isHit ? 'is-search-hit' : ''}" data-r="${n}" data-c="${m}">${prod}</td>`;
    }
    body += '</tr>';
  }
  body += '</tbody>';
  table.innerHTML = head + body;

  const readout = document.getElementById('gridReadout');
  const highlight = (r, c) => {
    table.querySelectorAll('.is-cross, .is-active-cell').forEach(el => el.classList.remove('is-cross', 'is-active-cell'));
    const target = table.querySelector(`td[data-r="${r}"][data-c="${c}"]`);
    if (!target) return;
    target.classList.add('is-active-cell');
    table.querySelector(`thead th[data-col="${c}"]`)?.classList.add('is-cross');
    table.querySelector(`tbody th[data-row="${r}"]`)?.classList.add('is-cross');
    table.querySelectorAll(`td[data-r="${r}"], td[data-c="${c}"]`).forEach(el => { if (el !== target) el.classList.add('is-cross'); });
    const rec = state.facts.tables[`${r}x${c}`];
    const stat = rec && rec.seen ? ` · seen ${rec.seen}${rec.wrong >= 1 ? ' (needs work)' : ''}` : '';
    readout.innerHTML = `<span class="readout-eq">${r} × ${c} = ${r * c}</span><span class="readout-detail">Split: ${getTableSplit(r, c)}${stat}</span>`;
  };

  table.querySelectorAll('td').forEach(td => {
    td.addEventListener('mouseenter', () => highlight(parseInt(td.dataset.r, 10), parseInt(td.dataset.c, 10)));
    td.addEventListener('click', () => {
      const r = parseInt(td.dataset.r, 10), c = parseInt(td.dataset.c, 10);
      activeMatrixCell = { r, c };
      highlight(r, c);
    });
  });
  if (activeMatrixCell) highlight(activeMatrixCell.r, activeMatrixCell.c);
}

function setTableView(view) {
  tableView = view;
  document.querySelectorAll('#tableViewSwitch .seg-btn').forEach(b => b.classList.toggle('is-active', b.dataset.view === view));
  document.getElementById('tablesCardsView').hidden = view !== 'cards';
  document.getElementById('tablesFocusView').hidden = view !== 'focus';
  document.getElementById('tablesGridView').hidden = view !== 'grid';
  document.getElementById('cardsActions').hidden = view !== 'cards';
  renderActiveTablesView();
}

function renderActiveTablesView() {
  document.getElementById('weakTablesCount').textContent = tableWeakCount();
  renderSearchResult();
  if (tableView === 'cards') renderTablesCards();
  else if (tableView === 'focus') renderTablesFocus();
  else renderTablesMatrix();
}

function refreshTablesMasteryUI() {
  document.getElementById('weakTablesCount').textContent = tableWeakCount();
  renderActiveTablesView();
}

document.querySelectorAll('#tableViewSwitch .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => setTableView(btn.dataset.view));
});
document.querySelectorAll('#tableMaxMSwitch .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    tableMaxM = parseInt(btn.dataset.maxm, 10);
    document.querySelectorAll('#tableMaxMSwitch .seg-btn').forEach(b => b.classList.toggle('is-active', b === btn));
    renderActiveTablesView();
  });
});
document.querySelectorAll('#tableFilterPills .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    tableFilter = btn.dataset.filter;
    document.querySelectorAll('#tableFilterPills .pill').forEach(b => b.classList.toggle('is-active', b === btn));
    renderActiveTablesView();
  });
});

const tableSearchEl = document.getElementById('tableSearch');
const clearSearchBtn = document.getElementById('clearTableSearch');
tableSearchEl.addEventListener('input', () => {
  tableSearchQuery = tableSearchEl.value;
  clearSearchBtn.hidden = !tableSearchQuery;
  renderActiveTablesView();
});
clearSearchBtn.addEventListener('click', () => {
  tableSearchQuery = '';
  tableSearchEl.value = '';
  clearSearchBtn.hidden = true;
  renderActiveTablesView();
  tableSearchEl.focus();
});

document.getElementById('expandAllTables').addEventListener('click', () => {
  collapsedTables.clear();
  renderTablesCards();
});
document.getElementById('collapseAllTables').addEventListener('click', () => {
  for (let n = 1; n <= TABLES_MAX_N; n++) collapsedTables.add(n);
  renderTablesCards();
});

document.getElementById('focusPrev').addEventListener('click', () => {
  focusTableN = focusTableN <= 1 ? TABLES_MAX_N : focusTableN - 1;
  renderTablesFocus();
});
document.getElementById('focusNext').addEventListener('click', () => {
  focusTableN = focusTableN >= TABLES_MAX_N ? 1 : focusTableN + 1;
  renderTablesFocus();
});
document.getElementById('focusToggleAnswers').addEventListener('click', () => {
  focusHideAnswers = !focusHideAnswers;
  renderTablesFocus();
});
document.getElementById('focusDrillBtn').addEventListener('click', () => launchSingleTableDrill(focusTableN));

/* ===================== SQUARES ===================== */
let selectedSquareRange = '1-50';

function showSquareDetail(n) {
  const bar = document.getElementById('squareDetailBar');
  bar.hidden = false;
  bar.innerHTML = `<span><strong>${n}² = ${n * n}</strong> &nbsp;·&nbsp; √${n * n} = ${n}</span><span>${getSquareDerivation(n)}</span>`;
  document.querySelectorAll('#squaresGroups .ng-row').forEach(r => r.classList.toggle('is-selected', parseInt(r.dataset.n, 10) === n));
}

function renderSquaresGroups() {
  const wrap = document.getElementById('squaresGroups');
  const rowHTML = (n) => {
    const tag = getSquareShortTag(n);
    const mc = masteryClass('squares', `sq_${n}`);
    return `<div class="ng-row ${mc === 'm-weak' ? 'm-weak' : ''}" data-n="${n}">
      <span class="ng-n">${n}²</span>
      ${tag ? `<span class="ng-tag">${tag}</span>` : ''}
      <span class="ng-val">${n * n}</span>
    </div>`;
  };
  const colRange = (lo, hi) => {
    let s = '<div class="ng-col">';
    for (let n = lo; n <= hi; n++) s += rowHTML(n);
    return s + '</div>';
  };

  wrap.innerHTML = `
    <div class="num-group">
      <div class="num-group-head"><h3>1–25 · Core Anchors</h3><span>memorise cold</span></div>
      <div class="ng-cols has-two">${colRange(1, 13)}${colRange(14, 25)}</div>
    </div>
    <div class="num-group">
      <div class="num-group-head"><h3>26–40 · Mirror (+100d)</h3><span>twin below 25</span></div>
      <div class="ng-cols">${colRange(26, 40)}</div>
    </div>
    <div class="num-group">
      <div class="num-group-head"><h3>41–50 · Countdown</h3><span>16→24 | 81→01</span></div>
      <div class="ng-cols">${colRange(41, 50)}</div>
    </div>
  `;
  wrap.querySelectorAll('.ng-row').forEach(r => r.addEventListener('click', () => showSquareDetail(parseInt(r.dataset.n, 10))));

  // Big grid 51 -> 100
  const big = document.getElementById('bigSquaresGrid');
  let bigHtml = '';
  for (let n = SQUARES_MEM_MAX + 1; n <= SQUARES_REF_MAX; n++) {
    bigHtml += `<button class="cn-cell" data-n="${n}"><span>${n}²</span><strong>${n * n}</strong></button>`;
  }
  big.innerHTML = bigHtml;
  big.querySelectorAll('.cn-cell').forEach(c => {
    c.addEventListener('click', () => {
      showSquareDetail(parseInt(c.dataset.n, 10));
      document.getElementById('squareDetailBar').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}

document.getElementById('revealBig').addEventListener('click', (e) => {
  const wrap = document.getElementById('bigSquaresWrap');
  wrap.hidden = !wrap.hidden;
  e.target.textContent = wrap.hidden ? `Show computed values, ${SQUARES_MEM_MAX + 1} → ${SQUARES_REF_MAX}` : 'Hide computed values';
});
document.querySelectorAll('#squareRangePills .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedSquareRange = btn.dataset.sqrange;
    document.querySelectorAll('#squareRangePills .pill').forEach(b => b.classList.toggle('is-active', b === btn));
  });
});
document.getElementById('launchSquaresDrill').addEventListener('click', () => {
  practiceRange.squares = selectedSquareRange;
  practiceDirection = document.getElementById('squareReverseQuick').checked ? 'reverse' : 'both';
  currentMode = 'squares';
  syncPracticeSelectors();
  switchTab('practice');
  startSession('squares');
});

/* ===================== CUBES ===================== */
let selectedCubeRange = '1-20';

function showCubeDetail(n) {
  const bar = document.getElementById('cubeDetailBar');
  bar.hidden = false;
  bar.innerHTML = `<span><strong>${n}³ = ${n * n * n}</strong> &nbsp;·&nbsp; ∛${n * n * n} = ${n}</span><span>${getCubeDerivation(n)}</span>`;
  document.querySelectorAll('#cubesColumns .ng-row').forEach(r => r.classList.toggle('is-selected', parseInt(r.dataset.n, 10) === n));
}

function renderCubesGroups() {
  const wrap = document.getElementById('cubesColumns');
  const col = (lo, hi) => {
    let s = '<div class="ng-col">';
    for (let n = lo; n <= hi; n++) {
      const mc = masteryClass('cubes', `cb_${n}`);
      const endSwap = n % 10 === 2 || n % 10 === 8 ? '2↔8' : (n % 10 === 3 || n % 10 === 7 ? '3↔7' : '');
      s += `<div class="ng-row ${mc === 'm-weak' ? 'm-weak' : ''}" data-n="${n}">
        <span class="ng-n">${n}³</span>
        ${endSwap ? `<span class="ng-tag">${endSwap}</span>` : ''}
        <span class="ng-val">${n * n * n}</span>
      </div>`;
    }
    return s + '</div>';
  };
  wrap.innerHTML = `
    <div class="num-group">
      <div class="num-group-head"><h3>1–10 · Foundations</h3><span>unique last digits</span></div>
      <div class="ng-cols">${col(1, 10)}</div>
    </div>
    <div class="num-group">
      <div class="num-group-head"><h3>11–20 · Core Landmarks</h3><span>tap row for memory hook</span></div>
      <div class="ng-cols">${col(11, 20)}</div>
    </div>
  `;
  wrap.querySelectorAll('.ng-row').forEach(r => r.addEventListener('click', () => showCubeDetail(parseInt(r.dataset.n, 10))));
}

document.querySelectorAll('#cubeRangePills .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedCubeRange = btn.dataset.cbrange;
    document.querySelectorAll('#cubeRangePills .pill').forEach(b => b.classList.toggle('is-active', b === btn));
  });
});
document.getElementById('launchCubesDrill').addEventListener('click', () => {
  practiceRange.cubes = selectedCubeRange;
  practiceDirection = document.getElementById('cubeReverseQuick').checked ? 'reverse' : 'both';
  currentMode = 'cubes';
  syncPracticeSelectors();
  switchTab('practice');
  startSession('cubes');
});

/* ===================== FRACTIONS ===================== */
let selectedFractionRange = 'all';
let selectedFracCell = { n: 1, x: 7 };

function inspectFraction(n, x) {
  selectedFracCell = { n, x };
  const pct = pctOf(n, x);
  const g = gcd(n, x);
  const rn = n / g, rx = x / g;
  const revPct = pctOf(n, x + n);
  document.getElementById('fracExpTitle').textContent = `${n}/${x} = ${pct.toFixed(2)}%`;
  document.getElementById('fracExpSub').textContent = g > 1 ? `reduces to ${rn}/${rx}` : `decimal ${(n / x).toFixed(4)}`;
  document.getElementById('fracBarFill').style.width = `${Math.min(100, pct)}%`;
  document.getElementById('fracExpMeta').innerHTML = `
    <span>Unit base: <strong>1/${x} = ${pctOf(1, x).toFixed(2)}%</strong></span>
    <span>+${pct.toFixed(2)}% reverses with <strong>−${revPct.toFixed(2)}% (${n}/${x + n})</strong></span>
    <span>Complement: <strong>${x - n}/${x} = ${(100 - pct).toFixed(2)}%</strong></span>
  `;
  document.querySelectorAll('#fractionsTable td.frac-cell').forEach(td => {
    td.classList.toggle('is-selected', parseInt(td.dataset.n, 10) === n && parseInt(td.dataset.x, 10) === x);
  });
}

function renderFractions() {
  const t = document.getElementById('fractionsTable');
  let head = '<tr><th>n/x →</th>';
  for (let x = 2; x <= FRACTIONS_MAX_X; x++) head += `<th>${x}</th>`;
  head += '</tr>';

  let body = '';
  for (let n = 1; n <= FRACTIONS_MAX_N; n++) {
    body += `<tr><td>${n}/x</td>`;
    for (let x = 2; x <= FRACTIONS_MAX_X; x++) {
      if (n >= x) { body += '<td class="blank">—</td>'; continue; }
      const val = pctOf(n, x);
      const mc = masteryClass('fractions', `${n}/${x}`);
      const sel = selectedFracCell.n === n && selectedFracCell.x === x ? 'is-selected' : '';
      const barBg = `linear-gradient(90deg, color-mix(in srgb, var(--accent) 18%, transparent) ${Math.min(100, val)}%, transparent ${Math.min(100, val)}%)`;
      body += `<td class="frac-cell ${mc === 'm-weak' ? 'm-weak' : ''} ${sel}" data-n="${n}" data-x="${x}" style="background-image:${barBg};">${val.toFixed(2)}</td>`;
    }
    body += '</tr>';
  }
  t.innerHTML = head + body;
  t.querySelectorAll('td.frac-cell').forEach(td => {
    td.addEventListener('click', () => inspectFraction(parseInt(td.dataset.n, 10), parseInt(td.dataset.x, 10)));
  });
  inspectFraction(selectedFracCell.n, selectedFracCell.x);
}

document.querySelectorAll('#fractionRangePills .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedFractionRange = btn.dataset.frange;
    document.querySelectorAll('#fractionRangePills .pill').forEach(b => b.classList.toggle('is-active', b === btn));
  });
});
document.getElementById('launchFractionsDrill').addEventListener('click', () => {
  practiceRange.fractions = selectedFractionRange;
  practiceDirection = document.getElementById('fractionReverseQuick').checked ? 'reverse' : 'both';
  currentMode = 'fractions';
  syncPracticeSelectors();
  switchTab('practice');
  startSession('fractions');
});

/* ===================== PRACTICE CONFIG & FACT POOLS ===================== */
let currentMode = 'tables';
let roundLength = 10;          // 10 | 25 | 0 (endless)
let practiceDirection = 'both'; // 'both' | 'forward' | 'reverse'
let practiceRange = {
  tables: 'all',               // 'all' | 'hard' | 'single'
  squares: '1-50',             // '1-50' | '1-25' | '26-50' | '51-100'
  cubes: '1-20',               // '1-20' | '1-10' | '11-20'
  fractions: 'all',            // 'all' | '11-29' | '2-15'
};
let singleTableTarget = 17;

function launchSingleTableDrill(n) {
  singleTableTarget = n;
  practiceRange.tables = 'single';
  currentMode = 'tables';
  syncPracticeSelectors();
  switchTab('practice');
  startSession('tables');
}

function factWeight(category, key, boost) {
  const rec = state.facts[category][key];
  let w = boost || 1;
  if (rec) w += rec.wrong * 3 + (rec.slow ? 1.5 : 0);
  return w;
}
function weightedPick(items) {
  const total = items.reduce((s, i) => s + i.weight, 0);
  let r = Math.random() * total;
  for (const it of items) { r -= it.weight; if (r <= 0) return it; }
  return items[items.length - 1];
}
function recordFactResult(category, key, correct, slow) {
  const bank = state.facts[category];
  if (!bank[key]) bank[key] = { wrong: 0, seen: 0, slow: false };
  bank[key].seen++;
  bank[key].slow = !!slow;
  if (!correct) bank[key].wrong++;
  else bank[key].wrong = Math.max(0, bank[key].wrong - 0.5);
}

function getWeakFacts(limit = 50) {
  const all = [];
  for (const cat of ['tables', 'squares', 'cubes', 'fractions']) {
    for (const [key, rec] of Object.entries(state.facts[cat] || {})) {
      if (rec && rec.wrong > 0) all.push({ category: cat, key, wrong: rec.wrong, seen: rec.seen });
    }
  }
  all.sort((a, b) => b.wrong - a.wrong);
  return all.slice(0, limit);
}

function formatWeakLabel(item) {
  if (item.category === 'tables') return item.key.replace('x', '×');
  if (item.category === 'squares') return `${item.key.slice(3)}²`;
  if (item.category === 'cubes') return `${item.key.slice(3)}³`;
  if (item.category === 'powers') return item.key.replace('pow_', '').replace('_', '^');
  if (item.category === 'sprint') return item.key.replace('sp_', '');
  return item.key;
}

function buildFactFromWeak(item) {
  if (item.category === 'tables') {
    const [n, m] = item.key.split('x').map(Number);
    return makeTableFact(n, m);
  }
  if (item.category === 'squares') {
    const n = parseInt(item.key.slice(3), 10);
    return makeSquareFact(n, practiceDirection === 'reverse' || (practiceDirection === 'both' && Math.random() < 0.45));
  }
  if (item.category === 'cubes') {
    const n = parseInt(item.key.slice(3), 10);
    return makeCubeFact(n, practiceDirection === 'reverse' || (practiceDirection === 'both' && Math.random() < 0.45));
  }
  if (item.category === 'powers') return pickPowersFact();
  if (item.category === 'sprint') return pickSprintFact();
  const [n, x] = item.key.split('/').map(Number);
  return makeFractionFact(n, x, practiceDirection === 'reverse' || (practiceDirection === 'both' && Math.random() < 0.35));
}

function pickThree(candidateSet, correct) {
  const pool = [...candidateSet].filter(v => v > 0 && Math.abs(v - correct) > 0.001);
  shuffle(pool);
  const out = [];
  for (const v of pool) {
    if (!out.some(o => Math.abs(o - v) < 0.001)) out.push(v);
    if (out.length === 3) break;
  }
  while (out.length < 3) {
    const jitter = Math.round((correct + (Math.floor(Math.random() * 20) - 10 || 1)) * 100) / 100;
    if (jitter > 0 && Math.abs(jitter - correct) > 0.001 && !out.some(o => Math.abs(o - jitter) < 0.001)) out.push(jitter);
  }
  return out;
}

function makeTableFact(n, m) {
  return {
    category: 'tables',
    inputType: 'number',
    subLabel: 'Multiplication',
    key: `${n}x${m}`,
    text: `${n} × ${m}`,
    equation: `${n} × ${m}`,
    answer: n * m,
    tip: getTableSplit(n, m),
  };
}

function makeSquareFact(n, isRoot) {
  const sq = n * n;
  if (isRoot) {
    return {
      category: 'squares',
      inputType: 'number',
      subLabel: 'Square Root',
      key: `sq_${n}`,
      text: `√${sq}`,
      equation: `√${sq}`,
      answer: n,
      tip: getSquareDerivation(n),
    };
  }
  return {
    category: 'squares',
    inputType: 'number',
    subLabel: 'Square',
    key: `sq_${n}`,
    text: `${n}²`,
    equation: `${n}²`,
    answer: sq,
    tip: getSquareDerivation(n),
  };
}

function makeCubeFact(n, isRoot) {
  const cb = n * n * n;
  if (isRoot) {
    const unit = cb % 10;
    return {
      category: 'cubes',
      inputType: 'number',
      subLabel: 'Cube Root',
      key: `cb_${n}`,
      text: `∛${cb}`,
      equation: `∛${cb}`,
      answer: n,
      tip: `Last digit ${unit} → ends in ${n % 10}; ${n}³ = ${cb}`,
    };
  }
  return {
    category: 'cubes',
    inputType: 'number',
    subLabel: 'Cube',
    key: `cb_${n}`,
    text: `${n}³`,
    equation: `${n}³`,
    answer: cb,
    tip: getCubeDerivation(n),
  };
}

function makeFractionFact(n, x, isReverse) {
  const correctPct = pctOf(n, x);
  if (isReverse) {
    const label = `${n}/${x}`;
    const pool = new Set();
    const candidates = [
      [n, x - 1], [n, x + 1], [n + 1, x], [Math.max(1, n - 1), x],
      [n, x + 2], [n + 1, x + 2], [Math.max(1, n - 1), Math.max(2, x - 1)],
    ];
    for (const [cn, cx] of candidates) {
      if (cn >= 1 && cx >= 2 && cn < cx && cx <= 35 && Math.abs(pctOf(cn, cx) - correctPct) > 0.05) {
        pool.add(`${cn}/${cx}`);
      }
    }
    const dist = shuffle([...pool]).slice(0, 3);
    while (dist.length < 3) {
      const rx = 2 + Math.floor(Math.random() * 28);
      const rn = 1 + Math.floor(Math.random() * Math.min(4, rx - 1));
      const str = `${rn}/${rx}`;
      if (str !== label && !dist.includes(str) && Math.abs(pctOf(rn, rx) - correctPct) > 0.05) dist.push(str);
    }
    return {
      category: 'fractions',
      inputType: 'mcq',
      mcqKind: 'text',
      subLabel: 'Percentage → Fraction',
      key: `${n}/${x}`,
      text: `${correctPct.toFixed(2)}%`,
      equation: `${correctPct.toFixed(2)}%`,
      answer: label,
      pctBar: correctPct,
      optionsList: dist,
      tip: `1/${x} = ${pctOf(1, x).toFixed(2)}%${n > 1 ? ` × ${n} = ${correctPct.toFixed(2)}%` : ''}`,
    };
  }
  return {
    category: 'fractions',
    inputType: 'mcq',
    mcqKind: 'pct',
    subLabel: 'Fraction → Percentage',
    key: `${n}/${x}`,
    text: `${n}/${x}`,
    equation: `${n}/${x}`,
    answer: correctPct,
    pctBar: correctPct,
    tip: `${n > 1 ? `1/${x} = ${pctOf(1, x).toFixed(2)}% × ${n} = ${correctPct.toFixed(2)}%` : `Reverses +${correctPct.toFixed(2)}% with −${pctOf(1, x + 1).toFixed(2)}% (1/${x + 1})`}`,
    distract: () => {
      const cand = new Set([
        pctOf(n, Math.max(2, x - 1)), pctOf(n, x + 1),
        pctOf(n + 1, x), Math.max(0.1, pctOf(Math.max(1, n - 1), x)),
        Math.round((correctPct + 1) * 100) / 100, Math.round((correctPct - 1) * 100) / 100,
        Math.round((correctPct * 2) * 100) / 100, Math.round((correctPct / 2) * 100) / 100,
      ]);
      return pickThree(cand, correctPct);
    },
  };
}

function pickTablesFact() {
  const items = [];
  const maxM = tableMaxM;
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    if (practiceRange.tables === 'hard' && !HARD_TABLES.has(n)) continue;
    if (practiceRange.tables === 'single' && n !== singleTableTarget) continue;
    const boost = HARD_TABLES.has(n) ? 3.5 : 1;
    for (let m = 2; m <= maxM; m++) {
      const key = `${n}x${m}`;
      items.push({ n, m, key, weight: factWeight('tables', key, boost) });
    }
  }
  const p = weightedPick(items);
  return makeTableFact(p.n, p.m);
}

function pickSquaresFact() {
  let lo = 2, hi = 50;
  if (practiceRange.squares === '1-25') { lo = 2; hi = 25; }
  else if (practiceRange.squares === '26-50') { lo = 26; hi = 50; }
  else if (practiceRange.squares === '51-100') { lo = 51; hi = 100; }
  const items = [];
  for (let n = lo; n <= hi; n++) {
    items.push({ n, weight: factWeight('squares', `sq_${n}`, n > 12 ? 1.5 : 1) });
  }
  const p = weightedPick(items);
  const isRoot = practiceDirection === 'reverse' ? true : (practiceDirection === 'forward' ? false : Math.random() < 0.45);
  return makeSquareFact(p.n, isRoot);
}

function pickCubesFact() {
  let lo = 2, hi = 20;
  if (practiceRange.cubes === '1-10') { lo = 2; hi = 10; }
  else if (practiceRange.cubes === '11-20') { lo = 11; hi = 20; }
  const items = [];
  for (let n = lo; n <= hi; n++) {
    items.push({ n, weight: factWeight('cubes', `cb_${n}`, n >= 11 ? 1.8 : 1) });
  }
  const p = weightedPick(items);
  const isRoot = practiceDirection === 'reverse' ? true : (practiceDirection === 'forward' ? false : Math.random() < 0.45);
  return makeCubeFact(p.n, isRoot);
}

function pickFractionFact() {
  let xLo = 2, xHi = FRACTIONS_MAX_X;
  if (practiceRange.fractions === '11-29') { xLo = 11; xHi = 29; }
  else if (practiceRange.fractions === '2-15') { xLo = 2; xHi = 15; }
  const items = [];
  for (let x = xLo; x <= xHi; x++) {
    const boost = (x >= FRACTIONS_HARD_LO && x <= FRACTIONS_HARD_HI) ? 3 : 1;
    const maxN = Math.min(FRACTIONS_MAX_N, x - 1);
    for (let n = 1; n <= maxN; n++) {
      const key = `${n}/${x}`;
      items.push({ n, x, weight: factWeight('fractions', key, boost) });
    }
  }
  const p = weightedPick(items);
  const isReverse = practiceDirection === 'reverse' ? true : (practiceDirection === 'forward' ? false : Math.random() < 0.35);
  return makeFractionFact(p.n, p.x, isReverse);
}

/* ===================== EXTRA MERGED SPEED-MATHS DATA & RENDERERS ===================== */
const SUP_DIGITS = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
const toSup = n => String(n).split('').map(c => SUP_DIGITS[c] || c).join('');

const TRIPLETS = [
  ['3, 4, 5', 'base'],
  ['5, 12, 13', 'base'],
  ['8, 15, 17', 'common'],
  ['7, 24, 25', 'common'],
  ['9, 40, 41', 'odd n²'],
  ['11, 60, 61', 'odd n²'],
  ['12, 35, 37', 'even'],
  ['20, 21, 29', 'CAT fav'],
];

const POWER_GROUPS = [
  { label: 'Powers of 2', base: 2, max: 12 },
  { label: 'Powers of 3', base: 3, max: 6 },
  { label: 'Powers of 5', base: 5, max: 5 },
  { label: 'Powers of 7', base: 7, max: 4 },
];

const CI_RATES = [5, 8, 10, 12, 15, 20, 25];

function isPrimeNum(n) {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

const PRIMES_200 = Array.from({ length: 199 }, (_, i) => i + 2).filter(isPrimeNum);
const PRIME_LANDMARKS = new Set([2, 19, 37, 53, 97, 101, 199]);

function renderTriplets() {
  const el = document.getElementById('tripletsGrid');
  if (!el) return;
  el.innerHTML = TRIPLETS.map(([t, note]) => `<div class="triplet-chip"><span>${t}</span><small>${note}</small></div>`).join('');
}

function renderPowersRef() {
  const el = document.getElementById('powersRefGrid');
  if (!el) return;
  el.innerHTML = POWER_GROUPS.map(g => {
    let rows = '';
    for (let e = 1; e <= g.max; e++) {
      rows += `<div class="sm-kv"><span>${g.base}${toSup(e)}</span><strong>${Math.pow(g.base, e).toLocaleString()}</strong></div>`;
    }
    return `<div class="sm-card"><h4>${g.label}</h4>${rows}</div>`;
  }).join('');
}

function renderCiRates() {
  const el = document.getElementById('ciRatesTable');
  if (!el) return;
  const eff = (r, yrs) => (((Math.pow(1 + r / 100, yrs) - 1) * 100).toFixed(2)).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1') + '%';
  el.innerHTML = `<thead><tr><th>Rate (p.a.)</th><th>2 Years</th><th>3 Years</th><th>4 Years</th></tr></thead><tbody>` +
    CI_RATES.map(r => `<tr><td class="num">${r}%</td><td class="num">${eff(r, 2)}</td><td class="num">${eff(r, 3)}</td><td class="num">${eff(r, 4)}</td></tr>`).join('') +
    `</tbody>`;
}

function renderPrimesGrid() {
  const el = document.getElementById('primesGrid');
  if (!el) return;
  el.innerHTML = PRIMES_200.map(p => `<div class="prime-chip ${PRIME_LANDMARKS.has(p) ? 'is-landmark' : ''}">${p}</div>`).join('');
}

function pickPowersFact() {
  const kind = Math.random();
  if (kind < 0.45) {
    const g = POWER_GROUPS[Math.floor(Math.random() * POWER_GROUPS.length)];
    const exp = 2 + Math.floor(Math.random() * (g.max - 1));
    const ans = Math.pow(g.base, exp);
    return {
      category: 'powers', inputType: 'number', subLabel: 'Power Value',
      key: `pow_${g.base}_${exp}`, text: `${g.base}${toSup(exp)}`, equation: `${g.base}${toSup(exp)}`,
      answer: ans, tip: `${g.base}${toSup(exp - 1)} × ${g.base} = ${ans}`,
    };
  }
  if (kind < 0.78) {
    const bases = [2, 3, 4, 7, 8, 9];
    const b = bases[Math.floor(Math.random() * bases.length)];
    const e = 13 + Math.floor(Math.random() * 87);
    const cycle = { 2: [2,4,8,6], 3: [3,9,7,1], 4: [4,6], 7: [7,9,3,1], 8: [8,4,2,6], 9: [9,1] }[b];
    const pos = (e - 1) % cycle.length;
    const ans = cycle[pos];
    return {
      category: 'powers', inputType: 'number', subLabel: 'Unit Digit (Cyclicity)',
      key: `ud_${b}_${e}`, text: `Unit digit of ${b}${toSup(e)}`, equation: `last(${b}${toSup(e)})`,
      answer: ans, tip: `Cycle of ${b} is [${cycle.join(', ')}] (len ${cycle.length}). ${e} mod ${cycle.length} → pos ${pos + 1} ⇒ ${ans}.`,
    };
  }
  const pool = [51, 57, 61, 67, 71, 87, 91, 97, 101, 111, 113, 119, 121, 127, 131, 133, 137, 143, 147, 149, 161, 167, 169, 173, 187, 191, 193, 199];
  const n = pool[Math.floor(Math.random() * pool.length)];
  const prime = isPrimeNum(n);
  let factorTip = `${n} has no prime factor ≤ ${Math.floor(Math.sqrt(n))}.`;
  if (!prime) {
    for (let f = 2; f * f <= n; f++) if (n % f === 0) { factorTip = `${n} = ${f} × ${n / f} (composite!).`; break; }
  }
  return {
    category: 'powers', inputType: 'mcq', mcqKind: 'text', subLabel: 'Prime Check',
    key: `pr_${n}`, text: `Is ${n} prime?`, equation: `prime(${n})`,
    answer: prime ? 'Prime' : 'Composite', optionsList: [prime ? 'Composite' : 'Prime'],
    tip: factorTip,
  };
}

function pickSprintFact() {
  const kind = Math.random();
  if (kind < 0.40) {
    const sets = [
      [12.5, 8, '1/8'], [25, 4, '1/4'], [37.5, 8, '3/8'], [62.5, 8, '5/8'],
      [87.5, 8, '7/8'], [16.67, 6, '1/6'], [33.33, 3, '1/3'], [66.67, 3, '2/3'],
      [20, 5, '1/5'], [15, 20, '3/20'], [11.11, 9, '1/9'], [9.09, 11, '1/11'],
    ];
    const [pct, den, frac] = sets[Math.floor(Math.random() * sets.length)];
    const mult = 3 + Math.floor(Math.random() * 14);
    const num = den * mult * (den <= 5 ? 10 : 1);
    const [fn] = frac.split('/').map(Number);
    const ans = Math.round((fn / den) * num);
    const label = `${pct}%`;
    return {
      category: 'sprint', inputType: 'number', subLabel: 'Mental Percentage',
      key: `pct_${pct}_${num}`, text: `${label} of ${num}`, equation: `${label} of ${num}`,
      answer: ans, tip: `${label} = ${frac}. ${num} ÷ ${den} = ${num / den}, × ${fn} = ${ans}.`,
    };
  }
  if (kind < 0.72) {
    const r = CI_RATES[Math.floor(Math.random() * CI_RATES.length)];
    const yrs = Math.random() < 0.65 ? 2 : 3;
    const ans = Math.round((Math.pow(1 + r / 100, yrs) - 1) * 10000) / 100;
    return {
      category: 'sprint', inputType: 'number', allowDecimal: true, subLabel: 'Effective CI Rate (%)',
      key: `ci_${r}_${yrs}`, text: `${yrs}-yr CI % at ${r}% p.a.`, equation: `${yrs}yr CI @ ${r}%`,
      answer: ans, tip: yrs === 2 ? `2r + r²/100 = ${2 * r} + ${(r * r) / 100} = ${ans}%` : `(1 + ${r / 100})³ − 1 = ${ans}%`,
    };
  }
  const a = 6 + Math.floor(Math.random() * 14);
  const b = 3 + Math.floor(Math.random() * 12);
  const c = 4 + Math.floor(Math.random() * 25);
  const add = Math.random() < 0.6;
  const ans = add ? a * b + c : a * b - c;
  if (ans < 0) return pickSprintFact();
  const expr = add ? `${a} × ${b} + ${c}` : `${a} × ${b} − ${c}`;
  return {
    category: 'sprint', inputType: 'number', subLabel: 'BODMAS Sprint',
    key: `bm_${a}_${b}_${c}`, text: expr, equation: expr,
    answer: ans, tip: `${a} × ${b} = ${a * b}, then ${add ? '+' : '−'} ${c} = ${ans}.`,
  };
}

function nextFact(mode) {
  if (mode === 'weak') {
    const weaks = getWeakFacts(40);
    if (weaks.length) {
      const pick = weaks[Math.floor(Math.random() * weaks.length)];
      return buildFactFromWeak(pick);
    }
    return pickTablesFact();
  }
  if (mode === 'tables') return pickTablesFact();
  if (mode === 'squares') return pickSquaresFact();
  if (mode === 'cubes') return pickCubesFact();
  if (mode === 'fractions') return pickFractionFact();
  if (mode === 'powers') return pickPowersFact();
  if (mode === 'sprint') return pickSprintFact();
  const r = Math.random();
  if (r < 0.24) return pickTablesFact();
  if (r < 0.44) return pickSquaresFact();
  if (r < 0.60) return pickCubesFact();
  if (r < 0.74) return pickFractionFact();
  if (r < 0.87) return pickPowersFact();
  return pickSprintFact();
}

/* ===================== PRACTICE SETUP UI ===================== */
function renderPracticeRangePills() {
  const wrap = document.getElementById('practiceRangePills');
  const dirGroup = document.getElementById('directionOptGroup');
  const rangeGroup = document.getElementById('rangeOptGroup');
  dirGroup.hidden = currentMode === 'tables' || currentMode === 'powers' || currentMode === 'sprint';
  rangeGroup.hidden = currentMode === 'mixed' || currentMode === 'weak' || currentMode === 'powers' || currentMode === 'sprint';

  let opts = [];
  let activeVal = '';
  if (currentMode === 'tables') {
    opts = [
      { v: 'all', l: `All 1–30 (×${tableMaxM})` },
      { v: 'hard', l: 'Hard / Primes' },
    ];
    if (practiceRange.tables === 'single') opts.push({ v: 'single', l: `Only ${singleTableTarget}×` });
    activeVal = practiceRange.tables;
  } else if (currentMode === 'squares') {
    opts = [
      { v: '1-50', l: '1–50' }, { v: '1-25', l: '1–25' },
      { v: '26-50', l: '26–50' }, { v: '51-100', l: '51–100' },
    ];
    activeVal = practiceRange.squares;
  } else if (currentMode === 'cubes') {
    opts = [{ v: '1-20', l: '1–20' }, { v: '1-10', l: '1–10' }, { v: '11-20', l: '11–20' }];
    activeVal = practiceRange.cubes;
  } else if (currentMode === 'fractions') {
    opts = [{ v: 'all', l: 'x ≤ 30' }, { v: '11-29', l: 'Hard (11–29)' }, { v: '2-15', l: 'Core (≤ 15)' }];
    activeVal = practiceRange.fractions;
  }

  wrap.innerHTML = opts.map(o => `<button class="pill ${o.v === activeVal ? 'is-active' : ''}" data-rv="${o.v}">${o.l}</button>`).join('');
  wrap.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      practiceRange[currentMode] = btn.dataset.rv;
      renderPracticeRangePills();
    });
  });
}

function syncPracticeSelectors() {
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.mode === currentMode));
  document.querySelectorAll('#roundLengthSwitch .seg-btn').forEach(b => b.classList.toggle('is-active', parseInt(b.dataset.len, 10) === roundLength));
  document.querySelectorAll('#directionSwitch .seg-btn').forEach(b => b.classList.toggle('is-active', b.dataset.dir === practiceDirection));
  renderPracticeRangePills();
}

function renderPracticeSetup() {
  syncPracticeSelectors();
  const weaks = getWeakFacts(50);
  const weakBtn = document.querySelector('.mode-btn--weak');
  weakBtn.classList.toggle('has-items', weaks.length > 0);
  document.getElementById('weakModeSub').textContent = weaks.length ? `${weaks.length} fact${weaks.length > 1 ? 's' : ''} to fix` : '0 missed facts yet';

  const weakStrip = document.getElementById('weakStrip');
  if (weaks.length) {
    weakStrip.hidden = false;
    document.getElementById('weakChips').innerHTML = weaks.slice(0, 5).map(w =>
      `<span class="weak-chip">${formatWeakLabel(w)}</span>`
    ).join('');
  } else {
    weakStrip.hidden = true;
  }

  const t = state.totals[currentMode] || { seen: 0, correct: 0 };
  const pct = t.seen ? Math.round((t.correct / t.seen) * 100) : 0;
  const pb = state.bestAvgMs[currentMode];
  document.getElementById('modeStats').innerHTML = `
    <span>clock: ${state.timeLimits[currentMode] || 12}s</span>
    <span>accuracy: ${pct}% (${t.seen} asked)</span>
    <span>faster clock streak: ${state.streaks[currentMode] || 0}/${STREAK_TO_STEP_DOWN}</span>
    <span>daily streak: ${state.dailyStreak}d</span>
    ${pb ? `<span>best avg: ${formatMs(pb)}</span>` : ''}
  `;
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentMode = btn.dataset.mode;
    renderPracticeSetup();
  });
});
document.querySelectorAll('#roundLengthSwitch .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    roundLength = parseInt(btn.dataset.len, 10);
    syncPracticeSelectors();
  });
});
document.querySelectorAll('#directionSwitch .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    practiceDirection = btn.dataset.dir;
    syncPracticeSelectors();
  });
});
document.getElementById('drillWeakQuick').addEventListener('click', () => {
  currentMode = 'weak';
  renderPracticeSetup();
  startSession('weak');
});
document.getElementById('resetProgress').addEventListener('click', () => {
  if (!confirm('Reset all saved progress, daily streak, and adaptive timers? This cannot be undone.')) return;
  const keepTheme = state.theme;
  const keepSound = state.sound;
  state = defaultState();
  state.theme = keepTheme;
  state.sound = keepSound;
  saveState();
  renderPracticeSetup();
  refreshTablesMasteryUI();
});

/* ===================== LIVE PRACTICE SESSION ===================== */
let session = null;
let question = null;
let rafId = null;
let activeMcqKeyHandler = null;
let lastMissedQueue = [];

const setupEl = document.getElementById('quizSetup');
const liveEl = document.getElementById('quizLive');
const summaryEl = document.getElementById('quizSummary');
const marginRule = document.getElementById('marginRule');
const nextBtn = document.getElementById('nextQuestionBtn');
const inputArea = document.getElementById('inputArea');
const answerInput = document.getElementById('answerInput');
const submitAnswerBtn = document.getElementById('submitAnswerBtn');
const optionsGrid = document.getElementById('optionsGrid');
const trickTipEl = document.getElementById('trickTip');
const feedbackFracBar = document.getElementById('feedbackFracBar');
const feedbackFracFill = document.getElementById('feedbackFracFill');

document.getElementById('startQuiz').addEventListener('click', () => startSession(currentMode));
document.getElementById('stopQuiz').addEventListener('click', () => endLiveQuiz(true));
document.getElementById('againQuiz').addEventListener('click', () => startSession(currentMode));
document.getElementById('backToSetup').addEventListener('click', () => {
  summaryEl.hidden = true;
  setupEl.hidden = false;
  renderPracticeSetup();
});
document.getElementById('retryMissedBtn').addEventListener('click', () => {
  if (!lastMissedQueue.length) return;
  startSession(currentMode, [...lastMissedQueue]);
});
nextBtn.addEventListener('click', () => { if (session) advanceOrFinish(); });

function clearMcqListener() {
  if (activeMcqKeyHandler) {
    document.removeEventListener('keydown', activeMcqKeyHandler);
    activeMcqKeyHandler = null;
  }
}

function advanceOrFinish() {
  if (!session) return;
  if (session.queue && session.total >= session.queue.length) { endLiveQuiz(true); return; }
  if (!session.queue && session.targetLen > 0 && session.total >= session.targetLen) { endLiveQuiz(true); return; }
  askQuestion();
}

submitAnswerBtn.addEventListener('click', () => {
  if (!question || question.answered || question.inputType !== 'number') return;
  const val = parseFloat(answerInput.value.trim());
  if (!Number.isNaN(val)) handleAnswer(val, false, null);
});

answerInput.addEventListener('input', () => {
  if (!question || question.answered || question.inputType !== 'number') return;
  const cleaned = question.allowDecimal
    ? answerInput.value.replace(/[^0-9.]/g, '')
    : answerInput.value.replace(/[^0-9]/g, '');
  if (cleaned !== answerInput.value) answerInput.value = cleaned;
  if (!cleaned || cleaned === '.') return;
  const typed = question.allowDecimal ? parseFloat(cleaned) : parseInt(cleaned, 10);
  if (!Number.isNaN(typed) && Math.abs(typed - question.answer) < 0.001) handleAnswer(typed, false, null);
});

answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (!question) return;
    if (question.answered) { advanceOrFinish(); return; }
    const val = parseFloat(answerInput.value.trim());
    if (!Number.isNaN(val)) handleAnswer(val, false, null);
  }
});

function startSession(mode, retryQueue = null) {
  if (mode === 'weak' && !retryQueue && getWeakFacts(1).length === 0) {
    alert('No weak spots yet! Practice a round first and any missed facts will show up here.');
    return;
  }
  const targetLen = retryQueue ? retryQueue.length : roundLength;
  session = {
    mode,
    targetLen,
    queue: retryQueue || null,
    total: 0,
    correct: 0,
    runStreak: 0,
    totalElapsedMs: 0,
    missed: [],
  };
  setupEl.hidden = true;
  summaryEl.hidden = true;
  liveEl.hidden = false;

  document.getElementById('quizModeLabel').textContent = retryQueue ? 'Retry missed' : (mode === 'weak' ? 'Weak spots' : mode);
  const scopeBadge = document.getElementById('quizScopeBadge');
  let scopeText = '';
  if (mode === 'tables' && practiceRange.tables === 'single') scopeText = `Only ${singleTableTarget}×`;
  else if (mode === 'tables' && practiceRange.tables === 'hard') scopeText = 'Hard / Primes';
  else if (mode === 'squares') scopeText = practiceRange.squares;
  else if (mode === 'cubes') scopeText = practiceRange.cubes;
  else if (mode === 'fractions') scopeText = practiceRange.fractions === 'all' ? 'x ≤ 30' : practiceRange.fractions;
  if (scopeText && !retryQueue) { scopeBadge.textContent = scopeText; scopeBadge.hidden = false; }
  else scopeBadge.hidden = true;

  marginRule.classList.remove('is-idle');
  askQuestion();
}

function updateDailyStreak() {
  const t = todayISO();
  if (state.lastPracticeDate === t) return;
  if (state.lastPracticeDate === yesterdayISO()) state.dailyStreak++;
  else state.dailyStreak = 1;
  state.lastPracticeDate = t;
}

function endLiveQuiz(showSummary) {
  clearMcqListener();
  cancelAnimationFrame(rafId);
  marginRule.classList.add('is-idle');
  marginRule.style.transform = 'scaleY(1)';
  if (!session) return;

  if (showSummary && session.total > 0) {
    playTone('done');
    liveEl.hidden = true;
    summaryEl.hidden = false;
    const pct = Math.round((session.correct / session.total) * 100);
    const avgMs = session.totalElapsedMs / session.total;
    let isPB = false;
    if (!session.queue && session.total >= 5 && pct >= 70) {
      const prev = state.bestAvgMs[session.mode];
      if (!prev || avgMs < prev) {
        state.bestAvgMs[session.mode] = avgMs;
        isPB = true;
        saveState();
      }
    }

    document.getElementById('summaryKpis').innerHTML = `
      <div class="kpi"><div class="kpi-label">Score</div><div class="kpi-val">${session.correct}/${session.total}</div></div>
      <div class="kpi"><div class="kpi-label">Accuracy</div><div class="kpi-val">${pct}%</div></div>
      <div class="kpi ${isPB ? 'is-pb' : ''}"><div class="kpi-label">${isPB ? 'Avg speed · PB!' : 'Avg speed'}</div><div class="kpi-val">${formatMs(avgMs)}</div></div>
      <div class="kpi"><div class="kpi-label">Daily streak</div><div class="kpi-val">${state.dailyStreak}d</div></div>
    `;
    document.getElementById('summaryText').textContent =
      `Adaptive clock now sits at ${state.timeLimits[session.mode] || 12}s for ${session.mode}.`;

    const missedSec = document.getElementById('missedSection');
    const retryBtn = document.getElementById('retryMissedBtn');
    lastMissedQueue = session.missed.map(m => ({ category: m.category, key: m.key }));
    if (session.missed.length) {
      missedSec.hidden = false;
      retryBtn.hidden = false;
      retryBtn.textContent = `Retry missed (${session.missed.length})`;
      document.getElementById('missedList').innerHTML = session.missed.map(m => `
        <li>
          <span>${m.equation} = <strong>${m.answerDisplay}</strong></span>
          <span style="color:var(--wrong);">${m.userDisplay}</span>
          ${m.tip ? `<span class="missed-tip">${m.tip}</span>` : ''}
        </li>
      `).join('');
    } else {
      missedSec.hidden = true;
      retryBtn.hidden = true;
    }
  } else {
    liveEl.hidden = true;
    setupEl.hidden = false;
  }
  session = null;
  renderPracticeSetup();
}

function askQuestion() {
  clearMcqListener();
  const fact = session.queue ? buildFactFromWeak(session.queue[session.total]) : nextFact(session.mode);
  const timeLimit = state.timeLimits[session.mode] || 12;
  question = { ...fact, startTs: performance.now(), timeLimit, answered: false };

  const progressText = session.targetLen > 0 ? `Q ${session.total + 1}/${session.targetLen}` : `Q ${session.total + 1}`;
  document.getElementById('quizProgressLabel').textContent = progressText;
  document.getElementById('sessionFill').style.width = session.targetLen > 0 ? `${(session.total / session.targetLen) * 100}%` : '100%';
  const sb = document.getElementById('quizStreakBadge');
  if (session.runStreak >= 3) { sb.textContent = `🔥 ${session.runStreak}`; sb.hidden = false; }
  else sb.hidden = true;

  document.getElementById('questionSub').textContent = fact.subLabel || '';
  document.getElementById('questionText').textContent = fact.text + ' = ?';
  document.getElementById('quizTimeLimitLabel').textContent = timeLimit + 's';
  document.getElementById('quizScore').textContent = `${session.correct}/${session.total}`;
  const fb = document.getElementById('feedbackText');
  fb.textContent = '';
  fb.className = 'feedback';
  trickTipEl.hidden = true;
  trickTipEl.textContent = '';
  feedbackFracBar.hidden = true;
  nextBtn.hidden = true;

  if (fact.inputType === 'number') {
    optionsGrid.hidden = true;
    inputArea.hidden = false;
    answerInput.value = '';
    answerInput.disabled = false;
    answerInput.className = 'answer-input';
    submitAnswerBtn.disabled = false;
    setTimeout(() => answerInput.focus(), 10);
  } else {
    inputArea.hidden = true;
    optionsGrid.hidden = false;
    const rawOpts = fact.mcqKind === 'text' ? [fact.answer, ...fact.optionsList] : [fact.answer, ...fact.distract()];
    const options = shuffle(rawOpts);
    optionsGrid.innerHTML = '';
    options.forEach((val, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.dataset.val = String(val);
      const disp = fact.mcqKind === 'pct' ? val.toFixed(2) + '%' : String(val);
      b.innerHTML = `${disp}<span class="key-hint">${i + 1}</span>`;
      b.addEventListener('click', () => { if (!question.answered) handleAnswer(val, false, b); });
      optionsGrid.appendChild(b);
    });

    activeMcqKeyHandler = (e) => {
      if (!question || question.answered || question.inputType !== 'mcq') return;
      const idx = parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < options.length) {
        e.preventDefault();
        handleAnswer(options[idx], false, optionsGrid.children[idx]);
      }
    };
    document.addEventListener('keydown', activeMcqKeyHandler);
  }

  marginRule.style.transform = 'scaleY(1)';
  runTimer();
}

function runTimer() {
  cancelAnimationFrame(rafId);
  const tick = () => {
    if (!question || question.answered) return;
    const elapsed = (performance.now() - question.startTs) / 1000;
    const frac = Math.max(0, 1 - elapsed / question.timeLimit);
    marginRule.style.transform = `scaleY(${frac})`;
    if (frac <= 0) { handleAnswer(null, true, null); return; }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function handleAnswer(val, timedOut, btnEl) {
  clearMcqListener();
  question.answered = true;
  cancelAnimationFrame(rafId);
  const elapsedMs = performance.now() - question.startTs;
  const elapsed = elapsedMs / 1000;
  const isTextMcq = question.mcqKind === 'text';
  const correct = !timedOut && val !== null && (isTextMcq ? String(val) === String(question.answer) : Math.abs(val - question.answer) < 0.001);
  const slow = elapsed > question.timeLimit * 0.7;

  const answerDisplay = question.mcqKind === 'pct' ? question.answer.toFixed(2) + '%' : String(question.answer);
  const userDisplay = timedOut ? 'Timed out' : (val === null ? '—' : (question.mcqKind === 'pct' ? Number(val).toFixed(2) + '%' : String(val)));

  if (question.inputType === 'number') {
    answerInput.disabled = true;
    submitAnswerBtn.disabled = true;
    if (correct) {
      answerInput.classList.add('is-correct');
    } else {
      answerInput.classList.add('is-wrong');
      answerInput.value = !timedOut && val !== null ? `${val} → ${question.answer}` : String(question.answer);
    }
  } else {
    document.querySelectorAll('.option-btn').forEach(b => {
      b.disabled = true;
      const bv = b.dataset.val;
      const match = isTextMcq ? bv === String(question.answer) : Math.abs(parseFloat(bv) - question.answer) < 0.001;
      if (match) b.classList.add('is-correct');
      else if (b === btnEl) b.classList.add('is-wrong');
    });
  }

  const fb = document.getElementById('feedbackText');
  if (timedOut) {
    fb.textContent = `Time's up — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-timeout';
    playTone('wrong');
  } else if (correct) {
    fb.textContent = `Right, in ${elapsed.toFixed(1)}s — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-correct';
    playTone('correct');
  } else {
    fb.textContent = `Not quite — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-wrong';
    playTone('wrong');
  }

  if (question.pctBar !== undefined) {
    feedbackFracFill.style.width = `${Math.min(100, question.pctBar)}%`;
    feedbackFracBar.hidden = false;
  }
  if (question.tip) {
    trickTipEl.textContent = `Shortcut: ${question.tip}`;
    trickTipEl.hidden = false;
  }

  recordFactResult(question.category, question.key, correct, slow);
  updateDailyStreak();
  session.total++;
  session.totalElapsedMs += elapsedMs;
  if (correct) { session.correct++; session.runStreak++; }
  else {
    session.runStreak = 0;
    session.missed.push({ category: question.category, key: question.key, equation: question.equation, answerDisplay, userDisplay, tip: question.tip });
  }
  if (state.totals[session.mode]) {
    state.totals[session.mode].seen++;
    if (correct) state.totals[session.mode].correct++;
  }

  adjustClock(session.mode, correct, slow);
  saveState();

  document.getElementById('quizScore').textContent = `${session.correct}/${session.total}`;
  document.getElementById('quizTimeLimitLabel').textContent = (state.timeLimits[session.mode] || 12) + 's';
  if (session.targetLen > 0) document.getElementById('sessionFill').style.width = `${(session.total / session.targetLen) * 100}%`;

  const isLast = (session.queue && session.total >= session.queue.length) || (!session.queue && session.targetLen > 0 && session.total >= session.targetLen);
  nextBtn.textContent = isLast ? 'See summary →' : 'Next question →';
  nextBtn.hidden = false;
  nextBtn.focus();
}

function adjustClock(mode, correct, slow) {
  const cur = state.timeLimits[mode] || 12;
  const idx = TIME_STEPS.indexOf(cur);
  if (correct && !slow) {
    state.streaks[mode] = (state.streaks[mode] || 0) + 1;
    if (state.streaks[mode] >= STREAK_TO_STEP_DOWN) {
      state.streaks[mode] = 0;
      state.timeLimits[mode] = TIME_STEPS[Math.min(Math.max(idx, 0) + 1, TIME_STEPS.length - 1)];
    }
  } else {
    state.streaks[mode] = 0;
    if (!correct) state.timeLimits[mode] = TIME_STEPS[Math.max(idx - 1, 0)];
  }
}

/* ===================== GLOBAL KEYBOARD SHORTCUTS ===================== */
document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key >= '1' && e.key <= '6') {
    if (activeTab === 'practice' && session && question && !question.answered && question.inputType === 'mcq') return;
    const idx = parseInt(e.key, 10) - 1;
    if (TABS[idx]) switchTab(TABS[idx]);
    return;
  }
  if (e.key === '/') {
    e.preventDefault();
    if (activeTab !== 'tables') switchTab('tables');
    setTimeout(() => tableSearchEl.focus(), 20);
    return;
  }
  if (activeTab === 'tables' && tableView === 'focus') {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusTableN = focusTableN <= 1 ? TABLES_MAX_N : focusTableN - 1;
      renderTablesFocus();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusTableN = focusTableN >= TABLES_MAX_N ? 1 : focusTableN + 1;
      renderTablesFocus();
    } else if (e.key === ' ') {
      e.preventDefault();
      focusHideAnswers = !focusHideAnswers;
      renderTablesFocus();
    }
  }
});

/* ===================== INIT ===================== */
renderActiveTablesView();
renderSquaresGroups();
renderTriplets();
renderCubesGroups();
renderPowersRef();
renderFractions();
renderCiRates();
renderPrimesGrid();
renderPracticeSetup();

const initialHash = location.hash.replace('#', '');
if (TABS.includes(initialHash)) switchTab(initialHash, false);
else requestAnimationFrame(positionTabIndicator);
