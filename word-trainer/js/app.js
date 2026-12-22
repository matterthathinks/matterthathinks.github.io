/* Start-up and click handling */
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.go) {
    open_ = 0;
    reading = false;
    return go(d.go);
  }
  if (courseClick(d) || bookClick(d, b)) return;
  if (d.say !== undefined) return say(d.say);
  if (d.pick !== undefined) return grade(q.opts[d.pick].w == q.list[q.i].w);
  const a = d.act;
  if (!a) return;
  if (a == 'review') start(due(), 'mix');
  else if (a == 'new') start(fresh().slice(0, 10), 'mix');
  else if (a == 'start') {
    const s = $('scope').value;
    start(
      s == 'all'
        ? words()
        : s == 'weak'
          ? words().filter((w) => st(w).miss && st(w).box < 3)
          : words().filter((w) => w.s == s),
      $('mode').value,
    );
  } else if (a == 'retry') start(q.missed, q.mode);
  else if (a == 'skip') grade(false);
  else if (a == 'next') {
    q.i++;
    ask();
  } else if (a == 'add') {
    const w = $('aw').value.trim(),
      m = $('am').value.trim(),
      s = +$('as').value;
    if (!w || !m || !s) return void ($('amsg').textContent = 'Word, meaning and session number are needed.');
    if (words().some((x) => x.w.toLowerCase() == w.toLowerCase()))
      return void ($('amsg').textContent = 'That word is already in the list.');
    S.extra.push({ w, m, s, p: '', r: [], e: $('ae').value.trim() });
    save();
    render();
    $('amsg').textContent = 'Added ' + w + '.';
  } else if (a == 'copy') {
    $('bk').select();
    navigator.clipboard
      ?.writeText($('bk').value)
      .then(() => ($('bmsg').textContent = 'Copied.'))
      .catch(() => ($('bmsg').textContent = 'Press copy on your keyboard.'));
  } else if (a == 'restore') {
    try {
      const o = JSON.parse($('bk').value);
      if (!o.p || !Array.isArray(o.extra)) throw 0;
      S = Object.assign({ p: {}, own: {}, extra: [], days: {} }, o);
      save();
      render();
      $('bmsg').textContent = 'Restored.';
    } catch (x) {
      $('bmsg').textContent = 'That text is not a valid backup.';
    }
  }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id == 'rf') return recallCheck();
  const v = $('ans').value.trim().toLowerCase().replace(/\s+/g, ' ');
  if (v) grade(v == q.list[q.i].w.toLowerCase());
});
document.addEventListener('input', (e) => {
  const w = e.target.dataset.own;
  if (w !== undefined) {
    S.own[w] = e.target.value;
    save();
  }
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.match !== undefined) matchPick(e.target);
  if (e.target.id === 'file' && e.target.files[0]) loadFile(e.target.files[0]);
});
render();
restoreBook();
