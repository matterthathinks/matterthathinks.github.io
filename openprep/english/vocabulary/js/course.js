/*
 * Guided sessions. Each session is a row of small steps:
 * story → one word at a time → check → ... → match → yes/no → recall → your sentences → done
 */
let current = 0; // session on screen
let R = {};      // temporary state of the step on screen

function steps(n) {
  const list = [];
  SESSIONS[n].lessons.forEach((lesson) => {
    list.push({ kind: 'story', lesson });
    lesson.words.forEach((word) => list.push({ kind: 'word', word }));
    list.push({ kind: 'check', lesson });
  });
  return list.concat([{ kind: 'match' }, { kind: 'yesno' }, { kind: 'recall' }, { kind: 'sentences' }, { kind: 'done' }]);
}
function progressOf(n) {
  const c = S.course[n];
  // progress saved by an older layout starts that session again, keeping the best score
  if (!c || c.v !== 3) S.course[n] = { v: 3, step: 0, done: !!c?.done, best: c?.best || 0, score: {} };
  return S.course[n];
}

function sessionCard(n) {
  const s = SESSIONS[n], p = progressOf(n), total = steps(n).length - 1;
  const status = p.step ? `In progress, step ${p.step + 1}` : p.done ? `Completed, best ${p.best}%` : 'Not started';
  return `<div class="card"><p class="eyebrow">Session ${n} · ${status}</p><h2>${esc(s.title)}</h2>
    <p class="small">${s.words.map((w) => esc(w.word)).join(', ')}</p>
    <span class="bar"><i style="width:${p.step ? (p.step / total) * 100 : p.done ? 100 : 0}%"></i></span>
    <a class="btn primary" href="#session-${n}">${p.step ? 'Continue' : p.done ? 'Study again' : 'Start'}</a>
    ${p.step ? `<button data-restart="${n}">Start over</button>` : ''}</div>`;
}
const pageRow = (id, label, title) => `<a class="pagerow" href="#read-${id}"><span class="small">${label}</span>${esc(title)}</a>`;
const group = (label, title, open, body) => `<details class="chapter" ${open ? 'open' : ''}>
  <summary><span class="eyebrow">${label}</span><h2>${esc(title)}</h2></summary>${body}</details>`;

// Sessions screen: chapters that open and close, with reading pages in between.
function showSessionList() {
  const numbers = Object.keys(SESSIONS).map(Number).sort((a, b) => a - b);
  const last = SESSIONS[S.last] ? +S.last : 0;
  const test = S.test ? `First ${S.test.first}, latest ${S.test.last} of ${START_TEST.length}` : `${START_TEST.length} words, optional`;
  const intro = READING.filter((p) => !p.after).map((p) => pageRow(p.id, 'Read', p.title)).join('') + pageRow('test', test, 'Starting test');
  $('view').innerHTML = '<h1>Sessions</h1>' + group('Before you begin', 'Getting started', !last, intro) +
    CHAPTERS.map(([title, from, to], i) => {
      const inside = numbers.filter((n) => n >= from && n <= to);
      if (!inside.length) return '';
      const body = inside.map((n) => sessionCard(n) +
        READING.filter((p) => p.after === n).map((p) => pageRow(p.id, p.big ? 'Test' : 'Intermission', p.title)).join('')).join('');
      const open = last ? last >= from && last <= to : i === 0;
      return group(`Chapter ${i + 1}`, title, open, body);
    }).join('');
}

// In lesson text: a taught word is bold the first time on a page, italic after that.
function highlight(text, seen) {
  const names = allWords().map((w) => w.word).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`\\b(${names.join('|')})(s|es)?\\b`, 'gi');
  return esc(text).replace(pattern, (match, word) => {
    const key = word.toLowerCase();
    const tag = seen.has(key) ? 'em' : 'strong';
    seen.add(key);
    return `<${tag}>${match}</${tag}>`;
  });
}

function wordCard(w) {
  const roots = allRoots();
  const isSaved = !!(S.saved && S.saved[w.word]);
  return `<div class="card">
    <div class="wordline"><h1 class="word">${esc(w.word)}</h1>
      <div style="display:flex; align-items:center; gap:8px;">
        <button type="button" class="save-btn${isSaved ? ' on' : ''}" data-save="${esc(w.word)}" aria-pressed="${isSaved ? 'true' : 'false'}">${isSaved ? 'Saved' : 'Save'}</button>
        <button class="icon" data-say="${esc(w.word)}" aria-label="Hear ${esc(w.word)}">${ICON.sound}</button>
      </div></div>
    <p class="small">${esc(w.say)}</p>
    <div class="chips">${w.roots.filter((r) => roots[r]).map((r) => `<span class="chip">${esc(r)} = ${esc(roots[r][0])}</span>`).join('')}</div>
    <p>${esc(w.meaning)}</p><blockquote>${example(w)}</blockquote>
    <label for="own">Your sentence</label>
    <textarea id="own" data-own="${esc(w.word)}" placeholder="Use it about someone or something you know">${esc(S.own[w.word])}</textarea>
  </div>`;
}

function showSession(n) {
  current = n;
  S.last = n;
  const s = SESSIONS[n], p = progressOf(n), all = steps(n);
  p.step = Math.min(p.step, all.length - 1);
  save();
  const step = all[p.step];
  const words = s.words;
  let html = '';

  if (step.kind === 'story') {
    const seen = new Set();
    html = `${p.step ? '' : `<p>${esc(s.intro)}</p>`}<div class="card"><h2>${esc(step.lesson.heading)}</h2>
      ${step.lesson.text.map((t) => highlight(t, seen)).map((t) => `<p>${t}</p>`).join('')}</div>`;
  } else if (step.kind === 'word') {
    html = wordCard(findWord(step.word));
  } else if (step.kind === 'check') {
    R = { options: shuffle(step.lesson.options) };
    html = `<div class="card"><h2>Quick check</h2><p>${esc(step.lesson.question)}</p>
      ${R.options.map((o, i) => `<button class="option" data-check="${i}">${esc(o)}</button>`).join('')}
      <p id="fb" role="status"></p></div>`;
  } else if (step.kind === 'match') {
    const set = shuffle(words).slice(0, 6), choices = shuffle(set);
    R = { set, left: set.length, slips: 0 };
    html = `<h2>Match them up</h2>` + set.map((w, i) => `<div class="card"><p>${esc(w.meaning)}</p>
      <select data-match="${i}" aria-label="Word for this meaning"><option value="">Choose a word</option>${choices.map((c) => `<option>${esc(c.word)}</option>`).join('')}</select>
      <p id="m${i}" role="status"></p></div>`).join('');
  } else if (step.kind === 'yesno') {
    R = { i: 0, right: 0 };
    html = '<h2>Think it through</h2><div id="stage"></div>';
  } else if (step.kind === 'recall') {
    R = { list: shuffle(words), i: 0, right: 0, missed: [] };
    html = '<h2>From memory</h2><div id="stage"></div>';
  } else if (step.kind === 'sentences') {
    html = '<h2>Your sentences</h2><p class="small">Fill any gaps and fix what sounds odd.</p>' + words.map((w) => `<div class="card">
      <label>${esc(w.word)}</label><p class="small">${esc(w.meaning)}</p><textarea data-own="${esc(w.word)}">${esc(S.own[w.word])}</textarea></div>`).join('');
  } else {
    const scores = Object.values(p.score);
    const percent = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) : 0;
    p.done = true;
    p.best = Math.max(p.best, percent);
    p.score = {};
    p.step = 0; // next visit starts fresh
    save();
    $('view').innerHTML = `<div class="card"><p class="eyebrow">Session ${n}</p><h1>Done.</h1><p>${scores.length ? `Practice score: ${percent}%` : 'You skipped the practice. The words will wait for you in Review.'}</p>
      <div class="row"><a class="btn" href="#review">Review</a><a class="btn" href="#sessions">All sessions</a></div></div>` +
      flowNav('session-' + n);
    return;
  }

  const waits = ['match', 'yesno', 'recall'].includes(step.kind);
  $('view').innerHTML = `<p class="eyebrow">Session ${n} · step ${p.step + 1} of ${all.length}</p>
    <span class="bar"><i style="width:${((p.step + 1) / all.length) * 100}%"></i></span>${html}
    <div class="row"><button data-move="-1" ${p.step ? '' : 'disabled'}>Previous</button>
    <button class="primary end" id="next" data-move="1">${waits ? 'Skip' : 'Next'}</button></div>`;
  if (step.kind === 'yesno') yesNo();
  if (step.kind === 'recall') recall();
}

function finishPractice(name, score) {
  progressOf(current).score[name] = score;
  save();
  $('next').textContent = 'Next';
}
function yesNo() {
  const list = SESSIONS[current].yesNo, q = list[R.i];
  if (!q) {
    $('stage').innerHTML = `<p>${R.right} of ${list.length} correct.</p>`;
    return finishPractice('yesno', R.right / list.length);
  }
  $('stage').innerHTML = `<div class="card"><p class="small">${R.i + 1} of ${list.length}</p><p>${esc(q[0])}</p>
    <div class="row"><button data-yn="yes">Yes</button><button data-yn="no">No</button></div><p id="fb" role="status"></p></div>`;
}
function recall() {
  const w = R.list[R.i];
  if (!w) {
    $('stage').innerHTML = `<p>${R.right} of ${R.list.length} recalled.</p>${R.missed.length ? `<p>Look again at: ${R.missed.map(esc).join(', ')}</p>` : ''}`;
    return finishPractice('recall', R.right / R.list.length);
  }
  $('stage').innerHTML = `<form class="card" id="recall"><p class="small">${R.i + 1} of ${R.list.length}</p><p>${esc(w.meaning)}</p>
    <p class="small">Starts with “${esc(w.word[0])}”</p><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word">
    <div class="row"><button class="primary">Check</button></div><p id="fb" role="status"></p></form>`;
}

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'recall') return;
  e.preventDefault();
  const w = R.list[R.i], input = $('answer');
  if (input.disabled || !input.value.trim()) return;
  const ok = input.value.trim().toLowerCase() === w.word.toLowerCase();
  input.disabled = true;
  e.target.querySelector('button').disabled = true;
  mark(w, ok);
  if (ok) R.right++; else R.missed.push(w.word);
  $('fb').innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct' : 'It is ' + esc(w.word)}</b> <button type="button" data-next="recall">Continue</button>`;
});
document.addEventListener('change', (e) => {
  const i = e.target.dataset.match;
  if (i === undefined || !e.target.value) return;
  const ok = e.target.value === R.set[i].word;
  $('m' + i).innerHTML = ok ? '<b class="ok">Right</b>' : '<span class="no">Try again</span>';
  if (!ok) { R.slips++; return; }
  e.target.disabled = true;
  if (--R.left === 0) finishPractice('match', Math.max(0, 1 - R.slips / R.set.length));
});

function courseClick(d) {
  if (d.restart) { progressOf(d.restart).step = 0; save(); showSessionList(); }
  else if (d.move) { progressOf(current).step += +d.move; save(); showSession(current); scrollTo(0, 0); }
  else if (d.check !== undefined) {
    const lesson = steps(current)[progressOf(current).step].lesson;
    const ok = R.options[d.check] === lesson.options[0];
    $('fb').innerHTML = ok ? `<b class="ok">Yes.</b> ${esc(lesson.why)}` : '<b class="no">Not this one. Try again.</b>';
  } else if (d.yn) {
    const q = SESSIONS[current].yesNo[R.i];
    const ok = (d.yn === 'yes') === q[1];
    if (ok) R.right++;
    document.querySelectorAll('[data-yn]').forEach((b) => { b.disabled = true; });
    $('fb').innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'No.'}</b> ${esc(q[2])} <button data-next="yesno">Continue</button>`;
  } else if (d.next === 'yesno') { R.i++; yesNo(); }
  else if (d.next === 'recall') { R.i++; recall(); }
  else return false;
  return true;
}