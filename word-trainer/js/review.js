/*
 * Review: missed words and quizzes (choose the meaning, type the word, fill the blank).
 */
let quiz = null;

function showReview() {
  quiz = null;
  const weak = weakWords();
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
      <div class="row"><button data-quiz="weak">Practise these</button></div>` : '<p class="small">Nothing here yet.</p>'}</div>`;
}

function startQuiz(words, mode, from) {
  if (!words.length) return;
  quiz = { list: shuffle(words), i: 0, right: 0, mode, from, missed: [] };
  ask();
}
function ask() {
  const w = quiz.list[quiz.i];
  scrollTo(0, 0);
  if (!w) {
    $('view').innerHTML = `<div class="card"><h1>${quiz.right} of ${quiz.list.length}</h1>
      <p>${quiz.missed.length ? 'Look again at: ' + quiz.missed.map((x) => esc(x.word)).join(', ') : 'Nothing missed.'}</p>
      <div class="row"><button class="primary" data-quiz="close">Back to review</button>${quiz.missed.length ? '<button data-quiz="retry">Retry missed</button>' : ''}</div></div>` + (quiz.from ? flowNav(quiz.from) : '');
    return;
  }
  const mode = quiz.mode === 'mix' ? ['type', 'choice', 'blank'][quiz.i % 3] : quiz.mode;
  quiz.done = false;
  let body;
  if (mode === 'choice') {
    quiz.options = shuffle([w, ...shuffle(allWords().filter((x) => x.word !== w.word)).slice(0, 3)]);
    body = `<h1 class="word">${esc(w.word)}</h1>` + quiz.options.map((o, i) => `<button class="option" data-pick="${i}">${esc(o.meaning)}</button>`).join('');
  } else {
    body = `${mode === 'blank' ? `<blockquote>${example(w, true)}</blockquote><p class="small">Meaning: ${esc(w.meaning)}</p>` : `<p>${esc(w.meaning)}</p>`}
      <form id="quizform"><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word">
      <div class="row"><button class="primary">Check</button><button type="button" data-quiz="skip">I don't know</button></div></form>`;
  }
  $('view').innerHTML = `<p class="eyebrow">Question ${quiz.i + 1} of ${quiz.list.length}</p><div class="card">${body}<div id="fb" role="status"></div></div>
    <button data-quiz="close">Stop quiz</button>`;
}
function grade(ok) {
  if (quiz.done) return;
  quiz.done = true;
  const w = quiz.list[quiz.i];
  mark(w, ok);
  if (ok) quiz.right++; else quiz.missed.push(w);
  document.querySelectorAll('[data-pick], #quizform button, #answer').forEach((el) => { el.disabled = true; });
  $('fb').innerHTML = `<p class="${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct' : 'Not quite'}: ${esc(w.word)}</b></p>
    <p>${esc(w.meaning)}</p><blockquote>${example(w)}</blockquote><button class="primary" data-quiz="next">Continue</button>`;
}

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'quizform') return;
  e.preventDefault();
  const typed = $('answer').value.trim().toLowerCase();
  if (typed) grade(typed === quiz.list[quiz.i].word.toLowerCase());
});

function reviewClick(d) {
  if (d.pick !== undefined) return grade(quiz.options[d.pick].word === quiz.list[quiz.i].word);
  switch (d.quiz) {
    case 'due': return startQuiz(dueWords(), 'mix');
    case 'weak': return startQuiz(weakWords(), 'mix');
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
