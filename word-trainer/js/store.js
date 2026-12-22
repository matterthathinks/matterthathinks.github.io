/* Saved progress and shared helpers */
const KEY = 'wordTrainer.v1',
  GAP = [0, 1, 3, 7, 16, 35];
let S = { p: {}, own: {}, extra: [], days: {} },
  saveOk = true;
try {
  S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) {
  saveOk = false;
}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    saveOk = false;
  }
};
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const words = () => BASE.concat(S.extra);
const today = () => {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
};
const st = (w) => S.p[w.w] || { box: 0, due: 0, seen: 0, miss: 0 };
const sessions = () => [...new Set(words().map((w) => w.s))].sort((a, b) => a - b);
const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sent = (w, blank) =>
  esc(w.e)
    .replace(/\[([^\]]*)\]/, (_, x) => (blank ? '_______' : '<b>' + x + '</b>'))
    .replace(/^<b>(\w)/, (_, c) => '<b>' + c.toUpperCase());
const say = (t) => {
  try {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'en-US';
    u.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) {}
};
function mark(w, right) {
  const p = st(w);
  p.seen++;
  const early = p.due > today();
  if (!right) {
    p.miss++;
    p.box = 1;
  } else if (!early) p.box = Math.min(5, p.box + 1);
  if (!right || !early) p.due = today() + (right ? GAP[p.box] : 0);
  S.p[w.w] = p;
  S.days[today()] = (S.days[today()] || 0) + 1;
  save();
}
let tab = 'today',
  ses = 1,
  q = null;
const TABS = {
  today: 'Today',
  learn: 'Sessions',
  book: 'My Book',
  quiz: 'Review',
  roots: 'Roots',
  progress: 'Progress',
};
function go(t) {
  tab = t;
  q = null;
  render();
}
function render() {
  $('nav').innerHTML = Object.entries(TABS)
    .map(([k, v]) => `<button class="${k == tab ? 'on' : ''}" data-go="${k}">${v}</button>`)
    .join('');
  V[tab]();
}
const due = () => words().filter((w) => st(w).seen && st(w).due <= today());
const fresh = () =>
  words()
    .filter((w) => !st(w).seen)
    .sort((a, b) => a.s - b.s);
const sesOpts = (sel) =>
  sessions()
    .map((s) => `<option value="${s}" ${s == sel ? 'selected' : ''}>Session ${s}</option>`)
    .join('');
