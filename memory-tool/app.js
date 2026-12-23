/* ===================== CONFIG ===================== */
const TABLES_MAX_N = 30;
const TABLES_MAX_M = 10;
const HARD_TABLES = new Set([13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29]); // weighted higher quietly
const SQUARES_MEM_MAX = 50;
const SQUARES_PRACTICE_MAX = 50;               // full 1-50 drill including 25-mirror & 50-base tricks
const SQUARES_REF_MAX = 100;
const CUBES_MAX = 20;
const FRACTIONS_MAX_X = 30;
const FRACTIONS_MAX_N = 5;
const FRACTIONS_HARD_LO = 11, FRACTIONS_HARD_HI = 29;
const TIME_STEPS = [12, 10, 8, 6, 4];          // slightly generous start for typed answers
const STREAK_TO_STEP_DOWN = 5;
const STORAGE_KEY = 'numberLedgerState_v3';

/* ===================== STATE ===================== */
function defaultState() {
  return {
    theme: 'dark', // dark by default, toggleable to light
    timeLimits: { tables: 12, squares: 12, cubes: 12, fractions: 10, mixed: 12 },
    streaks:    { tables: 0,  squares: 0,  cubes: 0,  fractions: 0,  mixed: 0 },
    totals: {
      tables:   { seen: 0, correct: 0 },
      squares:  { seen: 0, correct: 0 },
      cubes:    { seen: 0, correct: 0 },
      fractions:{ seen: 0, correct: 0 },
      mixed:    { seen: 0, correct: 0 },
    },
    facts: { tables: {}, squares: {}, cubes: {}, fractions: {} },
  };
}
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const d = defaultState();
    return {
      theme: parsed.theme ?? d.theme,
      timeLimits: Object.assign(d.timeLimits, parsed.timeLimits),
      streaks: Object.assign(d.streaks, parsed.streaks),
      totals: Object.assign(d.totals, parsed.totals),
      facts: Object.assign(d.facts, parsed.facts),
    };
  } catch (e) { return defaultState(); }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

/* ===================== THEME ===================== */
function applyTheme() {
  const mode = state.theme || 'dark';
  document.documentElement.setAttribute('data-theme', mode);
  document.querySelector('.theme-icon').textContent = mode === 'dark' ? '☀' : '☾';
}
document.getElementById('themeToggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  state.theme = current === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
});
applyTheme();

/* ===================== TABS ===================== */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('is-active'));
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(btn.dataset.tab).classList.add('is-active');
    if (btn.dataset.tab !== 'practice') endLiveQuiz(false);
  });
});

/* ===================== REFERENCE: TABLES ===================== */
function renderTablesChips() {
  const wrap = document.getElementById('tablesChips');
  wrap.innerHTML = '';
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = n;
    chip.addEventListener('click', () => {
      const el = document.getElementById('table-item-' + n);
      el.open = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    wrap.appendChild(chip);
  }
}

function renderTablesGrid() {
  const grid = document.getElementById('tablesGrid');
  grid.innerHTML = '';
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    const details = document.createElement('details');
    details.className = 'table-item';
    details.id = 'table-item-' + n;

    const summary = document.createElement('summary');
    summary.innerHTML = `<span class="n">${n}×</span><span>table of ${n}</span>`;
    details.appendChild(summary);

    const body = document.createElement('div');
    body.className = 'table-item-body';
    for (let m = 1; m <= TABLES_MAX_M; m++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.innerHTML = `<span class="op">${n}×${m}</span><span>${n * m}</span>`;
      body.appendChild(cell);
    }
    details.appendChild(body);
    grid.appendChild(details);
  }
}

/* ===================== REFERENCE: SQUARES ===================== */
function renderSquares() {
  const t = document.getElementById('squaresTable');
  let rows = '<tr><th>n</th><th>n²</th><th>Pattern / shortcut</th></tr>';
  for (let n = 1; n <= SQUARES_MEM_MAX; n++) {
    rows += `<tr><td>${n}</td><td>${n * n}</td><td class="hint-cell">${escapeHint(getSquareTableHint(n))}</td></tr>`;
  }
  t.innerHTML = rows;

  const big = document.getElementById('bigSquaresTable');
  let bigRows = '<tr><th>n</th><th>n²</th></tr>';
  for (let n = SQUARES_MEM_MAX + 1; n <= SQUARES_REF_MAX; n++) bigRows += `<tr><td>${n}</td><td>${n * n}</td></tr>`;
  big.innerHTML = bigRows;
}
function escapeHint(s) { return s || '—'; }
document.getElementById('revealBig').addEventListener('click', (e) => {
  const wrap = document.getElementById('bigSquaresWrap');
  wrap.hidden = !wrap.hidden;
  e.target.textContent = wrap.hidden ? `Show computed values, ${SQUARES_MEM_MAX + 1} → ${SQUARES_REF_MAX}` : 'Hide computed values';
});

/* ===================== REFERENCE: CUBES ===================== */
function renderCubes() {
  const t = document.getElementById('cubesTable');
  let rows = '<tr><th>n</th><th>n³</th></tr>';
  for (let n = 1; n <= CUBES_MAX; n++) rows += `<tr><td>${n}</td><td>${n * n * n}</td></tr>`;
  t.innerHTML = rows;
}

/* ===================== REFERENCE: FRACTIONS ===================== */
function pctOf(n, x) { return Math.round((n / x) * 10000) / 100; }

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
      body += `<td>${pctOf(n, x).toFixed(2)}</td>`;
    }
    body += '</tr>';
  }
  t.innerHTML = head + body;
}

renderTablesChips();
renderTablesGrid();
renderSquares();
renderCubes();
renderFractions();

/* ===================== QUIZ: HELPERS ===================== */
function shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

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
function pickThree(candidateSet, correct) {
  const pool = [...candidateSet].filter(v => v > 0 && Math.abs(v - correct) > 0.001);
  shuffle(pool);
  const out = [];
  for (const v of pool) { if (!out.some(o => Math.abs(o - v) < 0.001)) out.push(v); if (out.length === 3) break; }
  while (out.length < 3) {
    const jitter = Math.round((correct + (Math.floor(Math.random() * 20) - 10 || 1)) * 100) / 100;
    if (jitter > 0 && Math.abs(jitter - correct) > 0.001 && !out.some(o => Math.abs(o - jitter) < 0.001)) out.push(jitter);
  }
  return out;
}

function formatValue(category, val) {
  return category === 'fractions' ? val.toFixed(2) + '%' : String(val);
}

/* ===================== QUIZ: TRICK HINTS FOR FEEDBACK ===================== */
function getSquareTableHint(n) {
  if (n === 25) return 'Anchor (mirror center): 625';
  if (n === 32) return '2¹⁰ · or 18² + 700';
  if (n === 33) return 'Reverse of 99² (9801) · 17² + 800';
  if (n === 38) return 'Triple 4s · 12² + 1300';
  if (n === 50) return 'Base 50: 25 | 00';
  if (n % 10 === 5) {
    const a = Math.floor(n / 10);
    return `${a}×${a + 1} = ${a * (a + 1)}, append 25`;
  }
  if (n >= 41 && n <= 49) {
    const d = 50 - n;
    return `50−${d}: ${25 - d} | ${String(d * d).padStart(2, '0')} (${d}²)`;
  }
  if (n > 25 && n <= 40) {
    const d = n - 25;
    const mirror = 25 - d;
    return `${mirror}² (${mirror * mirror}) + ${100 * d}`;
  }
  return '';
}

function getSquareHint(n) {
  if (n === 25) return `Center anchor: 25² = 625 (numbers ±d around it end in the same 2 digits)`;
  if (n === 32) return `Binary anchor: 32² = 2¹⁰ = 1024 (also 18² + 700 = 324 + 700)`;
  if (n === 33) return `Mirror of 17²: 289 + 800 = 1089 (and reverse of 99² = 9801)`;
  if (n === 38) return `Mirror of 12²: 144 + 1300 = 1444 (triple 4!)`;
  if (n === 50) return `50² = 2500 (center of the 50-base rule)`;
  if (n % 10 === 5) {
    const a = Math.floor(n / 10);
    return `Ending in 5: ${a} × ${a + 1} = ${a * (a + 1)}, append 25 → ${n * n}`;
  }
  if (n >= 41 && n <= 49) {
    const d = 50 - n;
    return `50-base (d=${d}): (25−${d}) | ${d}² → ${25 - d} | ${String(d * d).padStart(2, '0')} = ${n * n}`;
  }
  if (n > 25 && n <= 40) {
    const d = n - 25;
    const mirror = 25 - d;
    return `Mirror around 25 (d=${d}): ${mirror}² + ${100 * d} = ${mirror * mirror} + ${100 * d} = ${n * n}`;
  }
  if (n >= 20 && n <= 24) {
    const d = 25 - n;
    const twin = 25 + d;
    return `Mirror pair with ${twin}²: ${n}² = ${n * n}, ${twin}² = ${twin * twin} (+${100 * d}, same last 2 digits)`;
  }
  return '';
}

function getTableHint(n, m) {
  if (n === 19) return `Split 19: (20 × ${m}) − ${m} = ${20 * m} − ${m} = ${19 * m}`;
  if (n === 29) return `Split 29: (30 × ${m}) − ${m} = ${30 * m} − ${m} = ${29 * m}`;
  if (n === 17) return `Split 17: (10 × ${m}) + (7 × ${m}) = ${10 * m} + ${7 * m} = ${17 * m}`;
  if (n === 13) return `Split 13: (10 × ${m}) + (3 × ${m}) = ${10 * m} + ${3 * m} = ${13 * m}`;
  if (n === 23) return `Split 23: (20 × ${m}) + (3 × ${m}) = ${20 * m} + ${3 * m} = ${23 * m}`;
  return '';
}

/* ===================== QUIZ: FACT POOLS ===================== */
function pickTablesFact() {
  const items = [];
  for (let n = 1; n <= TABLES_MAX_N; n++) {
    const boost = HARD_TABLES.has(n) ? 3.5 : 1;
    for (let m = 2; m <= TABLES_MAX_M; m++) { // skip trivial ×1
      const key = `${n}x${m}`;
      items.push({ n, m, key, weight: factWeight('tables', key, boost) });
    }
  }
  const p = weightedPick(items);
  return {
    category: 'tables',
    inputType: 'number',
    subLabel: 'Multiplication',
    key: p.key,
    text: `${p.n} × ${p.m}`,
    equation: `${p.n} × ${p.m}`,
    answer: p.n * p.m,
    tip: getTableHint(p.n, p.m),
  };
}

function pickSquaresFact() {
  const items = [];
  for (let n = 2; n <= SQUARES_PRACTICE_MAX; n++) {
    items.push({ n, key: `sq_${n}`, weight: factWeight('squares', `sq_${n}`, n > 12 ? 1.5 : 1) });
  }
  const p = weightedPick(items);
  const sq = p.n * p.n;
  const isRoot = Math.random() < 0.45; // 45% square root, 55% square

  if (isRoot) {
    return {
      category: 'squares',
      inputType: 'number',
      subLabel: 'Square Root',
      key: p.key,
      text: `√${sq}`,
      equation: `√${sq}`,
      answer: p.n,
      tip: getSquareHint(p.n),
    };
  }
  return {
    category: 'squares',
    inputType: 'number',
    subLabel: 'Square',
    key: p.key,
    text: `${p.n}²`,
    equation: `${p.n}²`,
    answer: sq,
    tip: getSquareHint(p.n),
  };
}

function pickCubesFact() {
  const items = [];
  for (let n = 2; n <= CUBES_MAX; n++) {
    items.push({ n, key: `cb_${n}`, weight: factWeight('cubes', `cb_${n}`, n >= 11 ? 1.8 : 1) });
  }
  const p = weightedPick(items);
  const cb = p.n * p.n * p.n;
  const isRoot = Math.random() < 0.45; // 45% cube root, 55% cube

  if (isRoot) {
    const unit = cb % 10;
    return {
      category: 'cubes',
      inputType: 'number',
      subLabel: 'Cube Root',
      key: p.key,
      text: `∛${cb}`,
      equation: `∛${cb}`,
      answer: p.n,
      tip: `Last digit ${unit} → ends in ${p.n % 10}; ${p.n}³ = ${cb}`,
    };
  }
  return {
    category: 'cubes',
    inputType: 'number',
    subLabel: 'Cube',
    key: p.key,
    text: `${p.n}³`,
    equation: `${p.n}³`,
    answer: cb,
    tip: p.n === 18 ? `Digit sum hook: 5 + 8 + 3 + 2 = 18` : (p.n === 17 ? `Hook: 7² = 49 followed by 13 → 4913` : ''),
  };
}

function pickFractionFact() {
  const items = [];
  for (let x = 2; x <= FRACTIONS_MAX_X; x++) {
    const boost = (x >= FRACTIONS_HARD_LO && x <= FRACTIONS_HARD_HI) ? 3 : 1;
    const maxN = Math.min(FRACTIONS_MAX_N, x - 1);
    for (let n = 1; n <= maxN; n++) {
      const key = `${n}/${x}`;
      items.push({ n, x, key, weight: factWeight('fractions', key, boost) });
    }
  }
  const p = weightedPick(items);
  const correct = pctOf(p.n, p.x);
  return {
    category: 'fractions',
    inputType: 'mcq',
    subLabel: 'Fraction → Percentage',
    key: p.key,
    text: `${p.n}/${p.x}`,
    equation: `${p.n}/${p.x}`,
    answer: correct,
    tip: p.n > 1 ? `Base 1/${p.x} = ${pctOf(1, p.x).toFixed(2)}% × ${p.n} = ${correct.toFixed(2)}%` : '',
    distract: () => {
      const cand = new Set([
        pctOf(p.n, p.x - 1), pctOf(p.n, p.x + 1),
        pctOf(p.n + 1, p.x), Math.max(0, pctOf(p.n - 1, p.x) || pctOf(1, p.x)),
        Math.round((correct + 1) * 100) / 100, Math.round((correct - 1) * 100) / 100,
        Math.round((correct * 2) * 100) / 100, Math.round((correct / 2) * 100) / 100,
      ]);
      return pickThree(cand, correct);
    },
  };
}

function nextFact(mode) {
  if (mode === 'tables') return pickTablesFact();
  if (mode === 'squares') return pickSquaresFact();
  if (mode === 'cubes') return pickCubesFact();
  if (mode === 'fractions') return pickFractionFact();
  const r = Math.random();
  if (r < 0.35) return pickTablesFact();
  if (r < 0.60) return pickSquaresFact();
  if (r < 0.80) return pickCubesFact();
  return pickFractionFact();
}

/* ===================== QUIZ: MODE SELECT / SETUP SCREEN ===================== */
let currentMode = 'tables';
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    currentMode = btn.dataset.mode;
    renderModeStats();
  });
});

function renderModeStats() {
  const wrap = document.getElementById('modeStats');
  const t = state.totals[currentMode];
  const pct = t.seen ? Math.round((t.correct / t.seen) * 100) : 0;
  wrap.innerHTML = `
    <span>current clock: ${state.timeLimits[currentMode]}s</span>
    <span>lifetime accuracy: ${pct}% (${t.seen} asked)</span>
    <span>streak toward faster clock: ${state.streaks[currentMode]}/${STREAK_TO_STEP_DOWN}</span>
  `;
}
renderModeStats();

document.getElementById('resetProgress').addEventListener('click', () => {
  if (!confirm('Reset all saved progress and adaptive timers? This cannot be undone.')) return;
  state = defaultState();
  saveState();
  renderModeStats();
});

/* ===================== QUIZ: LIVE SESSION ===================== */
let session = null;
let question = null;
let rafId = null;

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

document.getElementById('startQuiz').addEventListener('click', () => startSession(currentMode));
document.getElementById('stopQuiz').addEventListener('click', () => endLiveQuiz(true));
document.getElementById('againQuiz').addEventListener('click', () => startSession(currentMode));
nextBtn.addEventListener('click', () => { if (session) askQuestion(); });

submitAnswerBtn.addEventListener('click', () => {
  if (!question || question.answered || question.inputType !== 'number') return;
  const val = parseFloat(answerInput.value.trim());
  if (!Number.isNaN(val)) handleAnswer(val, false, null);
});

answerInput.addEventListener('input', () => {
  if (!question || question.answered || question.inputType !== 'number') return;
  const cleaned = answerInput.value.replace(/[^0-9]/g, '');
  if (cleaned !== answerInput.value) answerInput.value = cleaned;
  if (!cleaned) return;
  const typed = parseInt(cleaned, 10);
  // Auto-submit immediately when exact integer matches so there is zero Enter-key latency!
  if (typed === question.answer) {
    handleAnswer(typed, false, null);
  }
});

answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (!question) return;
    if (question.answered) {
      if (session) askQuestion();
      return;
    }
    const val = parseInt(answerInput.value.trim(), 10);
    if (!Number.isNaN(val)) handleAnswer(val, false, null);
  }
});

function startSession(mode) {
  session = { mode, total: 0, correct: 0 };
  setupEl.hidden = true; summaryEl.hidden = true; liveEl.hidden = false;
  document.getElementById('quizModeLabel').textContent = mode;
  marginRule.classList.remove('is-idle');
  askQuestion();
}

function endLiveQuiz(showSummary) {
  if (!session) return;
  cancelAnimationFrame(rafId);
  marginRule.classList.add('is-idle');
  marginRule.style.transform = 'scaleY(1)';
  if (showSummary) {
    liveEl.hidden = true; summaryEl.hidden = false;
    const pct = session.total ? Math.round((session.correct / session.total) * 100) : 0;
    document.getElementById('summaryText').textContent =
      `${session.correct} / ${session.total} correct (${pct}%) — clock now sits at ${state.timeLimits[session.mode]}s for ${session.mode}.`;
  } else {
    liveEl.hidden = true; setupEl.hidden = false;
  }
  session = null;
  renderModeStats();
}

function askQuestion() {
  const fact = nextFact(session.mode);
  const timeLimit = state.timeLimits[session.mode];
  question = { ...fact, startTs: performance.now(), timeLimit, answered: false };

  document.getElementById('questionSub').textContent = fact.subLabel || '';
  document.getElementById('questionText').textContent = fact.text + ' = ?';
  document.getElementById('quizTimeLimitLabel').textContent = timeLimit + 's';
  document.getElementById('quizScore').textContent = `${session.correct}/${session.total}`;
  document.getElementById('feedbackText').textContent = '';
  document.getElementById('feedbackText').className = 'feedback';
  trickTipEl.hidden = true;
  trickTipEl.textContent = '';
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
    const options = shuffle([fact.answer, ...fact.distract()]);
    question.options = options;
    optionsGrid.innerHTML = '';
    options.forEach((val, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.dataset.val = val;
      b.innerHTML = `${formatValue(fact.category, val)}<span class="key-hint">${i + 1}</span>`;
      b.addEventListener('click', () => selectOption(val, b));
      optionsGrid.appendChild(b);
    });

    const onKey = (e) => {
      if (!question || question.answered || question.inputType !== 'mcq') {
        document.removeEventListener('keydown', onKey);
        return;
      }
      const idx = parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < options.length) {
        selectOption(options[idx], optionsGrid.children[idx]);
        document.removeEventListener('keydown', onKey);
      }
    };
    document.addEventListener('keydown', onKey);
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

function selectOption(val, btnEl) {
  if (!question || question.answered) return;
  handleAnswer(val, false, btnEl);
}

function handleAnswer(val, timedOut, btnEl) {
  question.answered = true;
  cancelAnimationFrame(rafId);
  const elapsed = (performance.now() - question.startTs) / 1000;
  const correct = !timedOut && val !== null && Math.abs(val - question.answer) < 0.001;
  const slow = elapsed > question.timeLimit * 0.7;

  if (question.inputType === 'number') {
    answerInput.disabled = true;
    submitAnswerBtn.disabled = true;
    if (correct) {
      answerInput.classList.add('is-correct');
    } else {
      answerInput.classList.add('is-wrong');
      if (!timedOut && val !== null) answerInput.value = `${val} → ${question.answer}`;
      else answerInput.value = String(question.answer);
    }
  } else {
    document.querySelectorAll('.option-btn').forEach(b => {
      b.disabled = true;
      const v = parseFloat(b.dataset.val);
      if (Math.abs(v - question.answer) < 0.001) b.classList.add('is-correct');
      else if (b === btnEl) b.classList.add('is-wrong');
    });
  }

  const answerDisplay = formatValue(question.category, question.answer);
  const fb = document.getElementById('feedbackText');
  if (timedOut) {
    fb.textContent = `Time's up — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-timeout';
  } else if (correct) {
    fb.textContent = `Right, in ${elapsed.toFixed(1)}s — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-correct';
  } else {
    fb.textContent = `Not quite — ${question.equation} = ${answerDisplay}`;
    fb.className = 'feedback is-wrong';
  }

  if (question.tip) {
    trickTipEl.textContent = `Shortcut: ${question.tip}`;
    trickTipEl.hidden = false;
  }

  recordFactResult(question.category, question.key, correct, slow);
  session.total++; if (correct) session.correct++;
  state.totals[session.mode].seen++; if (correct) state.totals[session.mode].correct++;

  adjustClock(session.mode, correct, slow);
  saveState();
  document.getElementById('quizScore').textContent = `${session.correct}/${session.total}`;
  document.getElementById('quizTimeLimitLabel').textContent = state.timeLimits[session.mode] + 's';

  nextBtn.hidden = false;
  nextBtn.focus();
}

function adjustClock(mode, correct, slow) {
  const idx = TIME_STEPS.indexOf(state.timeLimits[mode]);
  if (correct && !slow) {
    state.streaks[mode]++;
    if (state.streaks[mode] >= STREAK_TO_STEP_DOWN) {
      state.streaks[mode] = 0;
      const nextIdx = Math.min(idx + 1, TIME_STEPS.length - 1);
      state.timeLimits[mode] = TIME_STEPS[nextIdx];
    }
  } else {
    state.streaks[mode] = 0;
    if (!correct) {
      const prevIdx = Math.max(idx - 1, 0);
      state.timeLimits[mode] = TIME_STEPS[prevIdx];
    }
  }
}
