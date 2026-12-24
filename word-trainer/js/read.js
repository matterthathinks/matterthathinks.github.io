/*
 * Reading pages and the starting test, opened from the Sessions screen (text is in data/reading.js).
 */
let RT = null; // starting test in progress
const TEST_SIZE = 20; // questions per attempt, drawn from the bigger pool in START_TEST

// The whole course in reading order: used by every Previous and Next button.
function flow() {
  const page = (p) => ({ id: 'read-' + p.id, name: p.title });
  const list = READING.filter((p) => !p.after).map(page).concat({ id: 'read-test', name: 'Starting test' });
  Object.keys(SESSIONS).map(Number).sort((a, b) => a - b).forEach((n) => {
    list.push({ id: 'session-' + n, name: 'Session ' + n }, ...READING.filter((p) => p.after === n).map(page));
  });
  return list;
}
function flowNav(id) {
  const list = flow(), i = list.findIndex((x) => x.id === id), before = list[i - 1], after = list[i + 1];
  return `<div class="row">${before ? `<a class="btn" href="#${before.id}">Previous</a>` : ''}
    <a class="btn primary end" href="#${after ? after.id : 'sessions'}">${after ? 'Next: ' + esc(after.name) : 'All sessions'}</a></div>`;
}

function showReading(id) {
  if (id === 'test') return startTest();
  const page = READING.find((p) => p.id === id);
  if (!page) return showSessionList();
  if (page.big) return showBigTest(page);
  const quiz = shuffle((page.quiz || []).map((item, i) => [...item, i])).map(([q, options, , i], n) => `<div class="card"><p>${n + 1}. ${esc(q)}</p>
    ${shuffle(options).map((o) => `<button class="option" data-rq="${i}" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}
    <p id="rq${i}" role="status"></p></div>`).join('');
  $('view').innerHTML = `<p class="eyebrow">${page.after ? 'Intermission' : 'Getting started'}</p><h1>${esc(page.title)}</h1>
    <div class="card">${page.text.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}</div>${quiz}
    ${flowNav('read-' + id)}<p><a class="small" href="#sessions">All sessions</a></p>`;
  $('view').dataset.page = id;
}

const BIG_SIZE = 60;
const bigWords = (page) => allWords().filter((w) => w.session >= page.big[0] && w.session <= page.big[1]);
function showBigTest(page) {
  const words = bigWords(page), count = Math.min(BIG_SIZE, words.length);
  $('view').innerHTML = `<p class="eyebrow">Test</p><h1>${esc(page.title)}</h1><div class="card">
    <p>${count} mixed questions from Sessions ${page.big[0]} to ${page.big[1]}: choose the meaning, type the word or fill the blank.</p>
    <p class="small">A new mix each time. Words you miss go to Review.</p>
    <button class="primary" data-big="${page.id}">Start</button></div>${flowNav('read-' + page.id)}
    <p><a class="small" href="#sessions">All sessions</a></p>`;
}

// Each attempt uses words you have not met in the test yet, then starts repeating.
function startTest() {
  const seen = S.test?.seen || [];
  const fresh = shuffle(START_TEST.filter((q) => !seen.includes(q[0])));
  const old = shuffle(START_TEST.filter((q) => seen.includes(q[0])));
  RT = { list: shuffle(fresh.concat(old).slice(0, TEST_SIZE)), i: 0, right: 0, missed: [] };
  askTest();
}
function askTest() {
  const q = RT.list[RT.i];
  if (!q) return testResult();
  RT.options = shuffle(q.slice(1));
  $('view').innerHTML = `<p class="eyebrow">Starting test · ${RT.i + 1} of ${RT.list.length}</p><div class="card">
    <h1 class="word">${esc(q[0])}</h1>${RT.options.map((o, i) => `<button class="option" data-test="${i}">${esc(o)}</button>`).join('')}
    <button class="option" data-test="skip">I don't know</button></div>`;
}
function testResult() {
  const seen = new Set([...(S.test?.seen || []), ...RT.list.map((q) => q[0])]);
  S.test = { first: S.test ? S.test.first : RT.right, last: RT.right, seen: [...seen] };
  save();
  $('view').innerHTML = `<div class="card"><p class="eyebrow">Starting test</p><h1>${RT.right} of ${RT.list.length}</h1>
    <p>This is only a rough marker, not a measure of your whole vocabulary. Take it again after some weeks and compare.</p>
    ${RT.missed.length ? '<p class="small">Many of these words are taught later, so you may prefer to leave the answers unseen.</p><button data-mistakes="1">Show my mistakes</button>' : ''}
    <div id="mistakes"></div></div>${flowNav('read-test')}<p><a class="small" href="#sessions">All sessions</a></p>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.test !== undefined) {
    const q = RT.list[RT.i], picked = RT.options[d.test];
    if (picked === q[1]) RT.right++; else RT.missed.push([q[0], q[1], picked]);
    RT.i++;
    askTest();
    scrollTo(0, 0);
  } else if (d.big) {
    const page = READING.find((p) => p.id === d.big);
    startQuiz(shuffle(bigWords(page)).slice(0, BIG_SIZE), 'mix', 'read-' + page.id);
  } else if (d.mistakes) {
    b.remove();
    $('mistakes').innerHTML = `<ul class="list">${RT.missed.map(([word, right, picked]) => `<li><b>${esc(word)}</b>: ${esc(right)}<br>
      <span class="small">${picked ? 'You chose: ' + esc(picked) : 'You did not know this one'}</span></li>`).join('')}</ul>`;
  } else if (d.rq !== undefined) {
    const [, options, why] = READING.find((p) => p.id === $('view').dataset.page).quiz[d.rq];
    const ok = d.answer === options[0];
    b.parentElement.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    $('rq' + d.rq).innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'It is “' + esc(options[0]) + '”.'}</b> ${esc(why)}`;
  }
});
