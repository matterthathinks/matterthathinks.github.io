/*
 * Reading pages and the starting test, opened from the Sessions screen (text is in data/reading.js).
 */
let RT = null; // starting test in progress

function showReading(id) {
  if (id === 'test') { RT = { i: 0, right: 0 }; return askTest(); }
  const page = READING.find((p) => p.id === id);
  if (!page) return showSessionList();
  const quiz = (page.quiz || []).map(([q, options], i) => `<div class="card"><p>${i + 1}. ${esc(q)}</p>
    ${shuffle(options).map((o) => `<button class="option" data-rq="${i}" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}
    <p id="rq${i}" role="status"></p></div>`).join('');
  $('view').innerHTML = `<p class="eyebrow">${page.after ? 'Intermission' : 'Getting started'}</p><h1>${esc(page.title)}</h1>
    <div class="card">${page.text.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}</div>${quiz}
    <div class="row"><a class="btn" href="#sessions">All sessions</a></div>`;
  $('view').dataset.page = id;
}

function askTest() {
  const q = START_TEST[RT.i];
  if (!q) {
    S.test = { first: S.test ? S.test.first : RT.right, last: RT.right };
    save();
    $('view').innerHTML = `<div class="card"><p class="eyebrow">Starting test</p><h1>${RT.right} of ${START_TEST.length}</h1>
      <p>This is only a rough marker, not a measure of your whole vocabulary. Take it again after some weeks and compare.</p>
      <div class="row"><a class="btn primary" href="#sessions">Go to sessions</a><a class="btn" href="#read-start">Start here</a></div></div>`;
    return;
  }
  RT.options = shuffle(q.slice(1));
  $('view').innerHTML = `<p class="eyebrow">Starting test · ${RT.i + 1} of ${START_TEST.length}</p><div class="card">
    <h1 class="word">${esc(q[0])}</h1>${RT.options.map((o, i) => `<button class="option" data-test="${i}">${esc(o)}</button>`).join('')}
    <button class="option" data-test="skip">I don't know</button></div>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.test !== undefined) {
    if (RT.options[d.test] === START_TEST[RT.i][1]) RT.right++;
    RT.i++;
    askTest();
    scrollTo(0, 0);
  } else if (d.rq !== undefined) {
    const [, options, why] = READING.find((p) => p.id === $('view').dataset.page).quiz[d.rq];
    const ok = d.answer === options[0];
    b.parentElement.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    $('rq' + d.rq).innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'It is “' + esc(options[0]) + '”.'}</b> ${esc(why)}`;
  }
});
