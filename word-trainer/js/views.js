/* Today, Roots, Progress and Review menu */
const V = {
  today() {
    const d = due(),
      f = fresh();
    let n = 0,
      t = today();
    if (!S.days[t]) t--;
    while (S.days[t]) {
      n++;
      t--;
    }
    $('view').innerHTML =
      `<div class="card"><h2>${d.length} to review, ${f.length} new</h2><p class="m">Day streak: ${n}. Missed words come back the same day; known words return after 1, 3, 7, 16 and 35 days.</p>
 <div class="row"><button class="go" data-act="review" ${d.length ? '' : 'disabled'}>Review due words</button><button data-act="new" ${f.length ? '' : 'disabled'}>Test 10 new words</button></div></div>
 <div class="card"><h2>Your course</h2><p>Read and practise one session at a time. Come back tomorrow to review it.</p><button class="go" data-go="learn">Open sessions</button></div>${saveOk ? '' : '<p class="no">This browser is not saving progress.</p>'}`;
  },
  learn() {
    course();
  },
  book() {
    bookView();
  },
  quiz() {
    if (q) return ask();
    $('view').innerHTML = `<div class="card"><h2>Quiz</h2>
 <p><select id="scope"><option value="all">All words (mixed test)</option>${sesOpts(ses)}<option value="weak">Weak words</option></select></p>
 <p><select id="mode"><option value="recall">Meaning to word (type it)</option><option value="choice">Word to meaning (choose)</option><option value="blank">Fill the blank (type it)</option><option value="mix">Mix of all three</option></select></p>
 <button class="go" data-act="start">Start</button><p id="msg" class="m"></p></div>`;
  },
  roots() {
    $('view').innerHTML =
      '<p class="m">Learn one root and several words open up.</p>' +
      Object.entries(ROOTS)
        .map(([r, [m, l]]) => {
          const ws = words().filter((w) => (w.r || []).includes(r));
          return ws.length
            ? `<div class="card"><h2>${r}</h2><div class="m">${l}: ${m}</div><p>${ws.map((w) => esc(w.w)).join(', ')}</p></div>`
            : '';
        })
        .join('');
  },
  progress() {
    const weak = words()
      .filter((w) => st(w).miss && st(w).box < 3)
      .sort((a, b) => st(b).miss - st(a).miss);
    $('view').innerHTML = `<div class="card"><h2>Mastered by session</h2>${sessions()
      .map((s) => {
        const a = words().filter((w) => w.s == s),
          k = a.filter((w) => st(w).box >= 3).length;
        return `<p>Session ${s}: ${k} of ${a.length}<span class="bar" style="display:block"><i style="width:${(k / a.length) * 100}%"></i></span></p>`;
      })
      .join('')}<div class="m">A word counts as mastered after three spaced correct answers.</div></div>
 <div class="card"><h2>Weak words</h2><p>${weak.map((w) => `${esc(w.w)} <span class="m">(missed ${st(w).miss})</span>`).join('<br>') || 'None yet.'}</p></div>
 <div class="card"><h2>Add a word</h2><input id="aw" placeholder="Word"><input id="am" placeholder="Meaning"><input id="ae" placeholder="Example, with the word in [brackets]"><input id="as" type="number" min="1" max="47" placeholder="Session number"><div class="row"><button class="go" data-act="add">Add word</button></div><p id="amsg" class="m"></p></div>
 <div class="card"><h2>Backup</h2><p class="m">Progress stays in this browser only. Copy this text somewhere safe, or paste an old copy and restore.</p><textarea id="bk" rows="4">${esc(JSON.stringify(S))}</textarea><div class="row"><button data-act="copy">Copy</button><button data-act="restore">Restore from box</button></div><p id="bmsg" class="m"></p></div>`;
  },
};
