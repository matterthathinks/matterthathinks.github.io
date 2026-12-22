/*
 * "My Book": reads YOUR copy of the text file on this device.
 * Nothing from the book is stored in this website's files.
 */
let sections = null;
let checks = []; // answer keys of the section on screen
let jumpTo = null;

const bookState = () => S.book || (S.book = { last: 0, done: {}, wrong: {} });

/* ---------- keeping the file in the browser ---------- */
function openDb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('wordTrainer', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('k');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function bookFile(value) {
  try {
    const db = await openDb();
    return await new Promise((res) => {
      const t = db.transaction('k', value === undefined ? 'readonly' : 'readwrite').objectStore('k');
      const r = value === undefined ? t.get('book') : t.put(value, 'book');
      r.onsuccess = () => res(r.result);
      r.onerror = () => res();
    });
  } catch (e) {}
}

/* ---------- splitting into sections ---------- */
const CHAPTERS = [
  [1, 3, 3],
  [4, 6, 4],
  [7, 10, 5],
  [11, 13, 6],
  [14, 17, 7],
  [18, 18, 8],
  [19, 23, 9],
  [24, 27, 10],
  [28, 31, 11],
  [32, 37, 12],
  [38, 38, 13],
  [39, 41, 14],
  [42, 44, 15],
  [45, 46, 16],
  [47, 47, 17],
];

function parseBook(text) {
  text = text
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u00ad\ufffe\uffff]/g, '-')
    .replace(/\r/g, '')
    .replace(/Ə/g, 'ə')
    .replace(/[A-Za-z]+/g, (x) => {
      const fix = LIG[x.toLowerCase()];
      if (!fix) return x;
      return x[0] === x[0].toUpperCase() ? fix[0].toUpperCase() + fix.slice(1) : fix;
    });
  const marks = [...text.matchAll(/^(SESSION \d+|Brief Intermission \w+)[ \t]*$/gm)];
  if (!marks.length) return [];
  const list = [{ name: 'Opening pages', group: 'Before you begin', text: text.slice(0, marks[0].index) }];
  let group = 'Chapter 3';
  marks.forEach((m, i) => {
    const num = +(m[1].match(/^SESSION (\d+)/) || [])[1];
    if (num) {
      const ch = CHAPTERS.find((c) => num >= c[0] && num <= c[1]);
      if (ch) group = 'Chapter ' + ch[2];
    }
    list.push({
      name: num ? 'Session ' + num : m[1],
      group,
      text: text.slice(m.index, marks[i + 1] ? marks[i + 1].index : undefined),
    });
  });
  return list;
}

/* ---------- answer keys ---------- */
function readKey(raw) {
  const parts = raw.replace(/^KEY:\s*/, '').split(/(?:^|[\s,;:])(\d{1,3})\s*[–-]\s*/);
  const answers = [];
  for (let i = 1; i < parts.length; i += 2) {
    answers.push({ n: parts[i], a: parts[i + 1].replace(/[\s,;.]+$/, '').trim() });
  }
  return answers;
}
const keyContinues = (key, line) =>
  /([,–-]|\bor|\band)$/.test(key.trim()) ||
  /^\s*\d+\s*[–-]/.test(line) ||
  /^[a-z].{0,80}?\b\d+–/.test(line.trim());

function sheet(raw) {
  const answers = readKey(raw);
  if (!answers.length) return `<details><summary>Show answers</summary>${esc(raw)}</details>`;
  const k = checks.push(answers) - 1;
  const rows = answers.map((x, i) => {
    const low = x.a.toLowerCase();
    let field;
    if (/^(yes|no)$/.test(low)) field = pick(['yes', 'no']);
    else if (answers.every((y) => /^[tf]$/i.test(y.a))) field = pick(['T', 'F']);
    else if (/^[a-k]$/.test(low)) field = pick('abcdefghijk'.split(''));
    else field = '<input autocomplete="off" autocapitalize="off" spellcheck="false">';
    return `<label class="ans"><span>${esc(x.n)}.</span>${field}<em data-mark="${i}"></em></label>`;
  });
  return `<div class="sheet" data-sheet="${k}"><b>Your answers</b>${rows.join('')}
    <div class="row"><button class="go" data-check="${k}">Check</button><button data-reveal="${k}">Show answers</button></div>
    <p data-result="${k}" role="status"></p></div>`;
}
const pick = (opts) =>
  `<select><option value=""></option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;

function checkSheet(k, reveal) {
  const box = document.querySelector(`[data-sheet="${k}"]`);
  const fields = box.querySelectorAll('input,select');
  let right = 0,
    tried = 0;
  checks[k].forEach((x, i) => {
    const given = fields[i].value.trim().toLowerCase();
    const good = x.a
      .toLowerCase()
      .split(/\s*,\s*|\s+or\s+/)
      .map((v) => v.replace(/^or\s+/, ''));
    const ok = given !== '' && (good.includes(given) || given === x.a.toLowerCase());
    const mark = box.querySelector(`[data-mark="${i}"]`);
    if (reveal) {
      mark.textContent = x.a;
      mark.className = '';
      return;
    }
    if (!given) {
      mark.textContent = '';
      return;
    }
    tried++;
    if (ok) right++;
    mark.textContent = ok ? 'Right' : 'Not yet';
    mark.className = ok ? 'ok' : 'no';
    const id = `${bookState().last}:${k}:${x.n}`;
    if (ok) delete bookState().wrong[id];
    else bookState().wrong[id] = { sec: bookState().last, sheet: k, n: x.n };
  });
  if (!reveal)
    box.querySelector(`[data-result="${k}"]`).textContent = `${right} of ${tried} answered are right.`;
  save();
}

/* ---------- turning plain text into pages ---------- */
function formatText(text) {
  checks = [];
  const out = [];
  let para = '',
    key = null,
    prev = '';
  const endPara = () => {
    if (para) out.push(`<p>${esc(para)}</p>`);
    para = '';
  };
  const endKey = () => {
    if (key !== null) out.push(sheet(key));
    key = null;
  };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (/^KEY:/.test(line)) {
      endPara();
      endKey();
      key = line;
      continue;
    }
    if (key !== null) {
      if (keyContinues(key, line)) {
        key += ' ' + line;
        continue;
      }
      endKey();
    }
    if (!line) {
      endPara();
      prev = '';
      continue;
    }
    if (/^[A-Z][A-Z ,’'?!()-]{5,}$/.test(line)) {
      endPara();
      out.push(`<h3>${esc(line)}</h3>`);
      prev = '';
      continue;
    }
    const wraps = prev.length > 48 && !/^(\d+\.|[a-k]\.|YES)/.test(line);
    if (wraps && para) para += ' ' + line;
    else {
      endPara();
      para = line;
    }
    prev = line;
  }
  endPara();
  endKey();
  return out.join('\n');
}

/* ---------- screens ---------- */
let reading = false;
function bookView() {
  const view = $('view');
  if (!sections) {
    view.innerHTML = `<div class="card"><h2>Bring your book</h2>
      <p>Choose the text (.txt) file of your eBook. You only do this once on each device. It stays in this browser and is not uploaded anywhere.</p>
      <input type="file" id="file" accept=".txt,text/plain"><p id="bookmsg" class="m"></p></div>`;
    return;
  }
  const b = bookState();
  if (!reading) {
    const groups = [...new Set(sections.map((s) => s.group))];
    const wrong = Object.values(b.wrong);
    view.innerHTML = `<div class="card"><h2>Contents</h2>
      <p class="m">${Object.keys(b.done).length} of ${sections.length} sections marked done.</p>
      <button class="go" data-open="${b.last}">Continue: ${esc(sections[b.last]?.name || '')}</button></div>
      ${wrong.length ? `<div class="card"><h2>Try again</h2>${wrong.map((w) => `<button class="chip" data-open="${w.sec}" data-to="${w.sheet}">${esc(sections[w.sec].name)}, exercise ${w.sheet + 1}, no. ${esc(w.n)}</button>`).join('')}</div>` : ''}
      ${groups.map((g) => `<div class="card"><h2>${g}</h2>${sections.map((s, i) => (s.group === g ? `<button class="chip ${b.done[i] ? 'done' : ''}" data-open="${i}">${b.done[i] ? '✓ ' : ''}${esc(s.name)}</button>` : '')).join('')}</div>`).join('')}
      <button data-forget>Use a different file</button>`;
    return;
  }
  const i = b.last;
  const nav = `<div class="row"><button data-contents>Contents</button>
    <button data-open="${i - 1}" ${i ? '' : 'disabled'}>Previous</button>
    <button data-open="${i + 1}" ${i < sections.length - 1 ? '' : 'disabled'}>Next</button></div>`;
  view.innerHTML = `${nav}<article class="card page">${formatText(sections[i].text)}</article>
    <button class="go" data-done>${b.done[i] ? 'Marked done ✓' : 'Mark this section done'}</button>${nav}`;
}

function bookClick(d, el) {
  if (d.open !== undefined) {
    bookState().last = +d.open;
    reading = true;
    save();
    render();
    scrollTo(0, 0);
    if (d.to !== undefined) document.querySelector(`[data-sheet="${d.to}"]`)?.scrollIntoView();
  } else if (d.contents !== undefined) {
    reading = false;
    render();
  } else if (d.check !== undefined) checkSheet(+d.check, false);
  else if (d.reveal !== undefined) checkSheet(+d.reveal, true);
  else if (d.done !== undefined) {
    const b = bookState();
    b.done[b.last] ? delete b.done[b.last] : (b.done[b.last] = 1);
    save();
    el.textContent = b.done[b.last] ? 'Marked done ✓' : 'Mark this section done';
  } else if (d.forget !== undefined) {
    sections = null;
    render();
  } else return false;
  return true;
}

async function loadFile(file) {
  const text = await file.text();
  const list = parseBook(text);
  if (!list.length) {
    $('bookmsg').textContent = 'I could not find session headings in that file.';
    return;
  }
  sections = list;
  S.book = null;
  reading = false;
  await bookFile(text);
  save();
  render();
}
async function restoreBook() {
  const text = await bookFile();
  if (!text) return;
  sections = parseBook(text);
  if (tab === 'book') render();
}
