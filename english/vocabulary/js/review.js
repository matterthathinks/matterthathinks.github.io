/*
 * Review: missed words and quizzes (choose the meaning, type the word, fill the blank).
 */
let quiz = null;

function showReview() {
  quiz = null;
  const weak = weakWords();
  const saved = savedWords();
  $('view').innerHTML = `<h1>Review</h1>
    <div class="card"><h2>${dueWords().length} due today</h2>
      <p class="small">Missed words return the same day. Known words return after 1, 3, 7, 16 and 35 days.</p>
      <button class="primary" data-quiz="due" ${dueWords().length ? '' : 'disabled'}>Review due words</button></div>
    <div class="card"><h2>Practise</h2>
      <p><select id="scope" aria-label="Which words"><option value="all">All words</option>${Object.keys(SESSIONS).map((n) => `<option value="${n}">Session ${n}</option>`).join('')}</select></p>
      <p><select id="mode" aria-label="Kind of question"><option value="mix">Mixed questions</option><option value="choice">Word meaning (choose)</option><option value="type">Meaning to word (type)</option><option value="blank">Fill in the blank</option></select></p>
      <button class="primary" data-quiz="pick">Start</button></div>
    <div class="card"><h2>Missed words</h2>
      ${weak.length ? `<ul class="list">${weak.map((w) => `<li><b>${esc(w.word)}</b><br><span class="small">${esc(w.meaning)}</span></li>`).join('')}</ul>
      <div class="row"><button data-quiz="weak">Practise these</button></div>` : '<p class="small">Nothing here yet.</p>'}</div>
    <div class="card"><h2>Saved words${saved.length ? ` (${saved.length})` : ''}</h2>
      ${saved.length ? `<ul class="list">${saved.map((w) => `<li><b>${esc(w.word)}</b><br><span class="small">${esc(w.meaning)}</span></li>`).join('')}</ul>
      <div class="row"><button data-quiz="saved">Practise these</button></div>` : '<p class="small">Star any tricky word inside a session to keep it here.</p>'}</div>`;
}

function startQuiz(words, mode, from) {
  if (!words.length) return;
  quiz = { list: shuffle(words), i: 0, right: 0, mode, from, missed: [] };
  ask();
}
function pickDistractors(w) {
  const stop = new Set(['a', 'an', 'the', 'of', 'to', 'in', 'on', 'for', 'or', 'and', 'with', 'by', 'is', 'as', 'that', 'one', 'who', 'something', 'person', 'very', 'not']);
  const tokens = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((t) => t.length > 2 && !stop.has(t)));
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const targetMean = norm(w.meaning);
  const targetToks = tokens(w.meaning);
  const overlaps = (a, b) => {
    if (!a.size || !b.size) return false;
    let hit = 0;
    a.forEach((t) => { if (b.has(t)) hit++; });
    return hit / Math.min(a.size, b.size) >= 0.5;
  };
  const pool = shuffle(allWords().filter((x) => x.word !== w.word && norm(x.meaning) !== targetMean));
  const picked = [];
  const usedMean = new Set([targetMean]);
  // Pass 1: prefer clean, distinct meanings with no overlap (nearby sessions first for realistic feel)
  const ordered = pool.slice().sort((a, b) => Math.abs(a.session - w.session) - Math.abs(b.session - w.session));
  for (const cand of ordered) {
    if (picked.length === 3) break;
    const cm = norm(cand.meaning);
    if (usedMean.has(cm)) continue;
    const ct = tokens(cand.meaning);
    if (overlaps(targetToks, ct)) continue;
    if (picked.some((p) => overlaps(tokens(p.meaning), ct))) continue;
    picked.push(cand);
    usedMean.add(cm);
  }
  // Fallback if a narrow pool runs short
  for (const cand of pool) {
    if (picked.length === 3) break;
    const cm = norm(cand.meaning);
    if (usedMean.has(cm)) continue;
    picked.push(cand);
    usedMean.add(cm);
  }
  return picked;
}
function ask() {
  const w = quiz.list[quiz.i];
  scrollTo(0, 0);
  if (!w) {
    $('view').innerHTML = `<div class="card"><h1>${quiz.right} of ${quiz.list.length}</h1>
      <p>${quiz.missed.length ? 'Worth another look: ' + quiz.missed.map((x) => esc(x.word)).join(', ') : 'Every single one right.'}</p>
      <div class="row"><button class="primary" data-quiz="close">Back to review</button>${quiz.missed.length ? '<button data-quiz="retry">Retry missed</button>' : ''}</div></div>` + (quiz.from ? flowNav(quiz.from) : '');
    return;
  }
  const mode = quiz.mode === 'mix' ? ['type', 'choice', 'blank'][quiz.i % 3] : quiz.mode;
  quiz.done = false;
  let body;
  if (mode === 'choice') {
    quiz.options = shuffle([w, ...pickDistractors(w)]);
    quiz.elim = {};
    body = `<h1 class="word">${esc(w.word)}</h1>` + quiz.options.map((o, i) =>
      `<div class="opt-row"><button class="option" data-pick="${i}">${esc(o.meaning)}</button><button type="button" class="opt-strike" data-strike="${i}" aria-label="Cross out option ${i + 1}">×</button></div>`
    ).join('');
  } else {
    body = `${mode === 'blank' ? `<blockquote>${example(w, true)}</blockquote><p class="small">Meaning: ${esc(w.meaning)}</p>` : `<p>${esc(w.meaning)}</p>`}
      <form id="quizform"><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word">
      <div class="row"><button class="primary">Check</button><button type="button" data-quiz="skip">I don't know</button></div></form>`;
  }
  $('view').innerHTML = `<p class="eyebrow">Question ${quiz.i + 1} of ${quiz.list.length}</p><div class="card">${body}<div id="fb" role="status"></div></div>
    <button data-quiz="close">Stop quiz</button>`;
  if (mode !== 'choice') $('answer')?.focus();
}
function grade(ok, pickedIdx) {
  if (quiz.done) return;
  quiz.done = true;
  const w = quiz.list[quiz.i];
  mark(w, ok);
  if (ok) quiz.right++; else quiz.missed.push(w);
  document.querySelectorAll('[data-pick]').forEach((el) => {
    const i = +el.dataset.pick;
    if (quiz.options && quiz.options[i]?.word === w.word) el.classList.add('is-ok');
    else if (i === pickedIdx && !ok) el.classList.add('is-no');
    el.disabled = true;
  });
  document.querySelectorAll('[data-strike]').forEach((el) => { el.disabled = true; });
  document.querySelectorAll('#quizform button, #answer').forEach((el) => { el.disabled = true; });
  const isSaved = !!(S.saved && S.saved[w.word]);
  $('fb').innerHTML = `<p class="${ok ? 'ok' : 'no'}" style="margin-top:14px;"><b>${ok ? 'Correct' : 'Not quite'}: ${esc(w.word)}</b>${w.say ? ` <span class="small">(${esc(w.say)})</span>` : ''}</p>
    <p>${esc(w.meaning)}</p><blockquote>${example(w)}</blockquote>
    <div class="row"><button class="primary" data-quiz="next">Continue</button><button type="button" class="save-btn${isSaved ? ' on' : ''}" data-save="${esc(w.word)}" aria-pressed="${isSaved ? 'true' : 'false'}">${isSaved ? 'Saved' : 'Save'}</button></div>`;
}

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'quizform') return;
  e.preventDefault();
  const typed = $('answer').value.trim().toLowerCase();
  if (typed) grade(typed === quiz.list[quiz.i].word.toLowerCase());
});

function reviewClick(d) {
  if (d.strike !== undefined) {
    const i = +d.strike;
    const btn = document.querySelector(`[data-pick="${i}"]`);
    const sb = document.querySelector(`[data-strike="${i}"]`);
    if (btn && !btn.disabled) {
      const on = btn.classList.toggle('elim');
      if (sb) sb.classList.toggle('on', on);
    }
    return;
  }
  if (d.pick !== undefined) return grade(quiz.options[d.pick].word === quiz.list[quiz.i].word, +d.pick);
  switch (d.quiz) {
    case 'due': return startQuiz(dueWords(), 'mix');
    case 'weak': return startQuiz(weakWords(), 'mix');
    case 'saved': return startQuiz(savedWords(), 'mix');
    case 'pick': {
      const scope = $('scope').value;
      return startQuiz(scope === 'all' ? allWords() : allWords().filter((w) => w.session === +scope), $('mode').value);
    }
    case 'retry': return startQuiz(quiz.missed, quiz.mode, quiz.from);
    case 'skip': return grade(false);
    case 'next': quiz.i++; return ask();
    case 'close': return showReview();
  }
}
