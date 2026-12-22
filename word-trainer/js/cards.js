/* Word cards */
const card = (
  w,
) => `<div class="card"><h2>${esc(w.w)} <button data-say="${esc(w.w)}" aria-label="Hear ${esc(w.w)}">&#128266;</button></h2>
<div class="m">${esc(w.p)}</div><p>${esc(w.m)}</p><p>${sent(w)}</p>
<div class="m">${(w.r || []).map((r) => (ROOTS[r] ? `<b>${r}</b> = ${ROOTS[r][0]}` : esc(r))).join(' &middot; ')}</div>
<details><summary>My sentence</summary><textarea rows="2" data-own="${esc(w.w)}" placeholder="Use the word about something in your own life">${esc(S.own[w.w])}</textarea></details></div>`;
