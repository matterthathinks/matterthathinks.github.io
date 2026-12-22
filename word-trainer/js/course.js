/* Guided sessions */
/* guided sessions */
let open_ = 0,
  R = null;
const cs = (s) =>
  (S.course || (S.course = {}))[s] || (S.course[s] = { step: 0, done: false, best: 0, right: {} });
const byName = (n) => words().find((w) => w.w == n);
const steps = (s) => [
  ...COURSE[s].pages.map((_, i) => ['page', i]),
  ['match'],
  ['yn'],
  ['recall'],
  ['write'],
  ['done'],
];
function course() {
  if (!open_) {
    $('view').innerHTML = Object.entries(COURSE)
      .map(([s, c]) => {
        const p = cs(s),
          n = steps(s).length;
        return `<div class="card"><div class="m">Session ${s} ${p.done ? '&middot; completed, best ' + p.best + '%' : p.step ? '&middot; in progress' : ''}</div><h2>${c.t}</h2><p class="m">${c.pages.flatMap((x) => x.words).join(', ')}</p><span class="bar" style="display:block"><i style="width:${p.done ? 100 : (p.step / (n - 1)) * 100}%"></i></span><div class="row"><button class="go" data-ses="${s}">${p.done ? 'Study again' : p.step ? 'Continue' : 'Start'}</button></div></div>`;
      })
      .join('');
    return;
  }
  const s = open_,
    c = COURSE[s],
    p = cs(s),
    all = steps(s),
    [kind, i] = all[p.step];
  let h = '';
  const head = `<div class="m">Session ${s} &middot; step ${p.step + 1} of ${all.length}</div><span class="bar" style="display:block;margin-bottom:12px"><i style="width:${((p.step + 1) / all.length) * 100}%"></i></span>`;
  if (kind == 'page') {
    const g = c.pages[i];
    R = { opts: shuffle(g.opts) };
    h =
      (p.step ? '' : `<p>${c.intro}</p>`) +
      `<h2>${g.h}</h2>${g.text.map((t) => `<p class="read">${t}</p>`).join('')}${g.words.map(byName).map(card).join('')}<div class="card"><b>Check yourself</b><p>${g.q}</p>${R.opts.map((o, k) => `<button class="opt" data-ck="${k}">${o}</button>`).join('')}<p id="fb" role="status"></p></div>`;
  }
  const list = c.pages.flatMap((x) => x.words).map(byName);
  if (kind == 'match') {
    const set = shuffle(list).slice(0, 6);
    R = { set, left: set.length, miss: 0 };
    const ms = shuffle(set);
    h = `<h2>Match them up</h2><p>Pick the word for each meaning.</p>${set.map((w, k) => `<div class="card"><p>${w.m}</p><select data-match="${k}"><option value="">Choose a word</option>${ms.map((x) => `<option>${x.w}</option>`).join('')}</select> <span id="mr${k}"></span></div>`).join('')}`;
  }
  if (kind == 'yn') {
    R = { k: 0, right: 0 };
    h = `<h2>Think it through</h2><div id="yn"></div>`;
  }
  if (kind == 'recall') {
    R = { list: shuffle(list), k: 0, right: 0, missed: [] };
    h = `<h2>From memory</h2><p>No options this time.</p><div id="rc"></div>`;
  }
  if (kind == 'write') {
    h = `<h2>Make them yours</h2><p>Write a sentence about your own life for at least three words. This is what makes them stick.</p>${list.map((w) => `<div class="card"><b>${w.w}</b><div class="m">${w.m}</div><textarea rows="2" data-own="${esc(w.w)}">${esc(S.own[w.w])}</textarea></div>`).join('')}`;
  }
  if (kind == 'done') {
    const sc = p.right,
      v = Object.values(sc),
      pct = v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 100) : 0;
    p.done = true;
    p.best = Math.max(p.best, pct);
    save();
    h = `<div class="card"><h2>Session ${s} complete</h2><p>Practice score: ${pct}%</p><p>These words are now in your review queue and will return tomorrow or later.</p><div class="row"><button class="go" data-act="list">All sessions</button></div></div>`;
  }
  const wait = ['match', 'yn', 'recall'].includes(kind);
  $('view').innerHTML =
    head +
    h +
    `<div class="row"><button data-act="list">All sessions</button>${p.step ? '<button data-act="back">Back</button>' : ''}${kind != 'done' ? `<button class="go" id="cont" data-act="cont" ${wait ? 'disabled' : ''}>Continue</button>` : ''}</div>`;
  if (kind == 'yn') ynShow();
  if (kind == 'recall') rcShow();
}
function score(k, v) {
  cs(open_).right[k] = v;
  save();
  const c = $('cont');
  if (c) c.disabled = false;
}
function matchPick(el) {
  const k = +el.dataset.match,
    w = R.set[k];
  if (el.value == w.w) {
    el.disabled = true;
    $('mr' + k).innerHTML = '<b class="ok">Right</b>';
    if (!--R.left) score('match', Math.max(0, 1 - R.miss / R.set.length));
  } else if (el.value) {
    R.miss++;
    $('mr' + k).innerHTML = '<span class="no">Try again</span>';
  }
}
function ynShow() {
  const y = COURSE[open_].yn,
    q_ = y[R.k];
  if (!q_) {
    $('yn').innerHTML = `<p>${R.right} of ${y.length} correct.</p>`;
    return score('yn', R.right / y.length);
  }
  $('yn').innerHTML =
    `<div class="card"><div class="m">${R.k + 1} of ${y.length}</div><p>${q_[0]}</p><div class="row"><button data-yn="1">Yes</button><button data-yn="0">No</button></div><p id="fb" role="status"></p></div>`;
}
function rcShow() {
  const w = R.list[R.k];
  if (!w) {
    $('rc').innerHTML =
      `<p>${R.right} of ${R.list.length} recalled.${R.missed.length ? ' Look again at: ' + R.missed.join(', ') : ''}</p>`;
    return score('recall', R.right / R.list.length);
  }
  $('rc').innerHTML =
    `<div class="card"><div class="m">${R.k + 1} of ${R.list.length}</div><p>${w.m}</p><div class="m">Starts with "${w.w[0]}"</div><form id="rf"><input id="ra" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row"><button class="go">Check</button></div></form><p id="fb" role="status"></p></div>`;
  $('ra').focus();
}
function recallCheck() {
  const w = R.list[R.k],
    inp = $('ra');
  if (inp.disabled) return;
  const ok = inp.value.trim().toLowerCase() == w.w;
  inp.disabled = true;
  mark(w, ok);
  ok ? R.right++ : R.missed.push(w.w);
  document.querySelector('#rf button').disabled = true;
  $('fb').innerHTML =
    `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct' : 'It is ' + w.w}</b> <button id="rn" data-act="rn">Next</button>`;
  $('rn').focus();
}
function courseClick(d) {
  const p = open_ && cs(open_);
  if (d.ses) {
    open_ = +d.ses;
    const x = cs(open_);
    if (x.done) x.step = 0;
  } else if (d.act == 'list') open_ = 0;
  else if (d.act == 'cont' || d.act == 'back') {
    p.step += d.act == 'cont' ? 1 : -1;
    save();
  } else if (d.ck !== undefined) {
    const g = COURSE[open_].pages[steps(open_)[p.step][1]],
      ok = R.opts[d.ck] == g.opts[0];
    $('fb').innerHTML =
      `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Yes.' : 'Not this one, try again.'}</b> ${ok ? g.why : ''}`;
    return true;
  } else if (d.yn !== undefined) {
    const q_ = COURSE[open_].yn[R.k],
      ok = (d.yn == '1') == q_[1];
    if (ok) R.right++;
    document.querySelectorAll('[data-yn]').forEach((b) => (b.disabled = true));
    $('fb').innerHTML =
      `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'No.'}</b> ${q_[2]} <button data-act="yn">Next</button>`;
    return true;
  } else if (d.act == 'yn') {
    R.k++;
    ynShow();
    return true;
  } else if (d.act == 'rn') {
    R.k++;
    rcShow();
    return true;
  } else return false;
  render();
  scrollTo(0, 0);
  return true;
}
