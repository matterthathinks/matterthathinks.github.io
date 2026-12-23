/*
 * Read tab: the start page, the starting test and the intermissions (text is in data/reading.js).
 */
let RT = null; // starting test in progress

SCREENS.read = () => {
  const t = S.test;
  $('view').innerHTML = '<h1>Read</h1><p class="small">Short pages to read between sessions.</p>' +
    `<div class="card"><p class="eyebrow">Before Session 1</p><h2>Starting test</h2>
      <p class="small">${t ? `First score ${t.first} of ${START_TEST.length}, latest ${t.last}.` : `${START_TEST.length} words. See where you begin.`}</p>
      <a class="btn" href="#read-test">${t ? 'Take it again' : 'Take the test'}</a></div>` +
    READING.map((p) => `<div class="card"><p class="eyebrow">${esc(p.when)}</p><h2>${esc(p.title)}</h2>
      <a class="btn" href="#read-${p.id}">${p.quiz ? 'Open' : 'Read'}</a></div>`).join('');
};

function showReading(id) {
  if (id === 'test') { RT = { i: 0, right: 0 }; return askTest(); }
  const page = READING.find((p) => p.id === id);
  if (!page) return SCREENS.read();
  const quiz = (page.quiz || []).map(([q, options], i) => `<div class="card"><p>${i + 1}. ${esc(q)}</p>
    ${shuffle(options).map((o) => `<button class="option" data-rq="${i}" data-answer="${esc(o)}">${esc(o)}</button>`).join('')}
    <p id="rq${i}" role="status"></p></div>`).join('');
  $('view').innerHTML = `<p class="eyebrow">${esc(page.when)}</p><h1>${esc(page.title)}</h1>
    <div class="card">${page.text.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}</div>${quiz}
    <div class="row"><a class="btn" href="#read">All pages</a></div>`;
  $('view').dataset.page = id;
}

function askTest() {
  const q = START_TEST[RT.i];
  if (!q) {
    S.test = { first: S.test ? S.test.first : RT.right, last: RT.right };
    save();
    $('view').innerHTML = `<div class="card"><p class="eyebrow">Starting test</p><h1>${RT.right} of ${START_TEST.length}</h1>
      <p>This is only a rough marker, not a measure of your whole vocabulary. Take it again after some weeks and compare.</p>
      <div class="row"><a class="btn primary" href="#sessions">Go to sessions</a><a class="btn" href="#read">All pages</a></div></div>`;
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
