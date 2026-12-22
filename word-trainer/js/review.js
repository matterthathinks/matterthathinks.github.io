/* Quizzes and spaced repetition */
/* quiz */
function start(list, mode) {
  if (!list.length) {
    const m = $('msg');
    if (m) m.textContent = 'No words in that set yet.';
    return;
  }
  tab = 'quiz';
  q = { list: shuffle(list), i: 0, right: 0, mode, missed: [] };
  render();
}
function ask() {
  const w = q.list[q.i];
  if (!w) {
    $('view').innerHTML =
      `<div class="card"><h2>${q.right} of ${q.list.length} correct</h2><p>${q.missed.length ? 'Review these: ' + q.missed.map((x) => esc(x.w)).join(', ') : 'Nothing missed.'}</p><div class="row"><button class="go" data-go="quiz">New quiz</button>${q.missed.length ? '<button data-act="retry">Retry missed</button>' : ''}</div></div>`;
    return;
  }
  let m = q.mode == 'mix' ? ['recall', 'choice', 'blank'][q.i % 3] : q.mode;
  if (m == 'blank' && !/\[/.test(w.e || '')) m = 'recall';
  q.m = m;
  q.done = false;
  let body;
  if (m == 'choice') {
    q.opts = shuffle([w, ...shuffle(words().filter((x) => x.w != w.w && x.m != w.m)).slice(0, 3)]);
    body =
      `<h2>${esc(w.w)}</h2>` +
      q.opts.map((o, i) => `<button class="opt" data-pick="${i}">${esc(o.m)}</button>`).join('');
  } else
    body = `<p>${m == 'blank' ? sent(w, true) : esc(w.m)}</p>${m == 'blank' ? `<div class="m">Meaning: ${esc(w.m)}</div>` : ''}<form id="f"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"><div class="row"><button class="go">Check</button><button type="button" data-act="skip">I don't know</button></div></form>`;
  $('view').innerHTML =
    `<div class="card"><div class="m">${q.i + 1} of ${q.list.length}</div>${body}<div id="fb" role="status"></div></div>`;
  $('ans')?.focus();
}
function grade(ok) {
  if (q.done) return;
  q.done = true;
  const w = q.list[q.i];
  mark(w, ok);
  ok ? q.right++ : q.missed.push(w);
  document.querySelectorAll('[data-pick],#f button,#ans').forEach((e) => (e.disabled = true));
  $('fb').innerHTML =
    `<p class="${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct' : 'Not quite'}: ${esc(w.w)}</b></p><p>${esc(w.m)}<br>${sent(w)}</p><button class="go" id="nx" data-act="next">Next</button>`;
  $('nx').focus();
}
