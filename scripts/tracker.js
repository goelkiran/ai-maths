// Logic for docs/tracker.html. build_site.py fills in the two lists.
const UNITS = /*UNITS*/[];
const QS = /*QUESTIONS*/[];
const KEY = 'ai-maths-tracker';
const DAYS = [1, 3, 7, 21, 60];           // review days after finishing a unit
const GAPS = [1, 2, 4, 14, 39];           // days to wait since the previous event
const KEPT_FROM = 3;                      // a pass at the day-21 review (index 3) or later counts as kept

// ---------- dates: local calendar days as 'YYYY-MM-DD' ----------
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const add = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const diff = (a, b) => Math.round((day(b) - day(a)) / 864e5);
let today = () => iso(new Date());
const show = s => day(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// ---------- state ----------
const blank = () => ({ v: 1, ans: {}, graded: false, tests: [], log: {}, backup: null });
let state = blank(), canSave = true;
try { const s = JSON.parse(localStorage.getItem(KEY)); if (valid(s)) state = s; } catch (e) { canSave = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); canSave = true; } catch (e) { canSave = false; } }
function valid(s) {
  const date = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
  return !!s && s.v === 1 && s.ans && typeof s.ans === 'object' && Array.isArray(s.tests) && s.log && typeof s.log === 'object'
    && s.tests.every(t => date(t.d) && t.by && typeof t.by === 'object')
    && Object.entries(s.log).every(([u, l]) => UNITS.some(x => x.id === u) && Array.isArray(l) && l.every((e, i) => date(e.d) && (i ? ['pass', 'miss'].includes(e.t) : e.t === 'done')));
}

// Replays a unit's log. at = index of the next review, due = its date (null when all five are passed)
function status(id) {
  const log = state.log[id] || [];
  if (!log.length) return { log, started: false };
  let at = 0, kept = false, due = add(log[0].d, GAPS[0]), reviews = 0, missed = '';
  for (const e of log.slice(1)) {
    reviews++;
    if (e.t === 'pass') { if (at >= KEPT_FROM) kept = true; at++; missed = ''; }
    else { kept = false; at = Math.max(0, at - 1); missed = e.note || ''; }
    due = at < GAPS.length ? add(e.d, GAPS[at]) : null;
  }
  return { log, started: true, at, kept, due, reviews, missed, finished: log[0].d, last: log[log.length - 1].d };
}
// Even-numbered problems are kept back for reviews. When they run out, the odd ones are redone, hardest first.
function problemFor(u, n) {
  const ev = [], od = [];
  for (let i = 1; i <= u.problems; i++) (i % 2 ? od : ev).push(i);
  const all = ev.concat(od.reverse());
  return all[n % all.length];
}
const result = () => state.tests.length ? state.tests[state.tests.length - 1] : null;

// ---------- helpers ----------
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const tex = el => renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
const unit = id => UNITS.find(u => u.id === id);
const link = (u, hash, text) => `<a href="${u.file}.html${hash}" target="_blank">${text}</a>`;
const name = u => `${u.label}: ${esc(u.name)}`;
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const hrs = h => String(h).replace('.5', '½') + ' h';

// ---------- diagnostic ----------
function parse(s) {
  s = String(s).trim().replace(/[\u2212\u2013]/g, '-').replace(/%$/, '').replace(/\s/g, '').replace(/^(-?\d+),(\d+)$/, '$1.$2');
  const f = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (f) return Number(f[2]) ? f[1] / f[2] : NaN;
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN;
}
const answered = i => state.ans[i] !== undefined && state.ans[i] !== '';
function correct(i) {
  if (!answered(i) || state.ans[i] === 'x') return false;
  return QS[i].o ? state.ans[i] === QS[i].a : Math.abs(parse(state.ans[i]) - QS[i].a) < 0.002;
}
const ROUTE = [
  ['Study', 'Do the whole unit.'],
  ['Refresh', 'Read the section behind the question you missed, then do the odd-numbered problems.'],
  ['Confirm', 'Skip the reading. Do the blank-page test and one challenge problem. If both go well, mark the unit finished.']];

function drawTest() {
  const g = state.graded, n = QS.filter((_, i) => answered(i)).length;
  let h = '';
  if (g) {
    const r = result(), tot = Object.values(r.by).reduce((a, b) => a + b, 0);
    const need = UNITS.filter(u => r.by[u.id] === 0), half = UNITS.filter(u => r.by[u.id] === 1), ok = UNITS.filter(u => r.by[u.id] === 2);
    h += `<h2>Your result: ${tot} out of ${QS.length}</h2><p>${plural(need.length, 'unit')} to study, ${half.length} to refresh, ${ok.length} to confirm.</p>
      <p class="mut">Two questions per unit show where to start. They don't prove that you know a unit, so confirm before you skip.</p>
      <div class="scroll"><table><thead><tr><th>Unit</th><th>Score</th><th>What to do</th></tr></thead><tbody>` +
      UNITS.map(u => `<tr><td>${link(u, '', name(u))}</td><td>${r.by[u.id]}/2</td><td><strong>${ROUTE[r.by[u.id]][0]}.</strong> ${ROUTE[r.by[u.id]][1]}</td></tr>`).join('') +
      `</tbody></table></div><div class="row"><button class="main" id="go">Go to Today</button><button id="again">Take the test again</button></div><h2>The answers</h2>`;
  } else {
    h += `<h2>Diagnostic test</h2><p>${QS.length} short questions, two for each unit. Allow about 50 minutes, with paper, and without notes or a calculator.</p>
      <p><strong>If you don't know, choose “I'm not sure” or leave it blank.</strong> A lucky guess would make you skip something you need. Your answers are saved as you go, so you can stop and come back.</p>
      <p class="mut" id="count">${n} of ${QS.length} answered</p>`;
  }
  h += QS.map((q, i) => {
    const u = unit(q.u), a = state.ans[i]; let b;
    if (q.o) b = q.o.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}" ${a === k ? 'checked' : ''} ${g ? 'disabled' : ''}><span>${o}</span></label>`).join('') +
      `<label class="opt"><input type="radio" name="q${i}" value="x" ${a === 'x' ? 'checked' : ''} ${g ? 'disabled' : ''}><span class="mut">I'm not sure</span></label>`;
    else b = `<div class="row"><label for="n${i}">Answer</label><input class="num" type="text" inputmode="text" autocomplete="off" id="n${i}" data-n="${i}" value="${esc(a === undefined ? '' : a)}" ${g ? 'disabled' : ''}><span class="mut small" id="e${i}"></span></div>`;
    if (g) {
      const ok = correct(i);
      b += `<div class="why"><span class="${ok ? 'right' : 'wrong'}">${ok ? 'Right.' : answered(i) && a !== 'x' ? 'Not right.' : 'Not answered.'}</span> ${ok ? '' : 'The answer is ' + (q.o ? q.o[q.a] : String(q.a).replace('-', '−')) + '. '}${q.why} <span class="small">${link(u, '', u.label)}</span></div>`;
    }
    return `<fieldset><legend><strong>${i + 1}.</strong> ${q.q}</legend>${b}</fieldset>`;
  }).join('');
  if (!g) h += `<div class="row"><button class="main" id="grade">Finish and see the result</button><span class="mut">Blank answers count as “not sure”.</span></div>`;
  app.innerHTML = h; tex(app);
  if (g) {
    $('#go').onclick = () => go('today');
    $('#again').onclick = () => { state.ans = {}; state.graded = false; save(); draw(); scrollTo(0, 0); };
  } else {
    const upd = () => { save(); $('#count').textContent = QS.filter((_, i) => answered(i)).length + ' of ' + QS.length + ' answered'; };
    app.querySelectorAll('input[type=radio]').forEach(r => r.onchange = () => { state.ans[r.name.slice(1)] = r.value === 'x' ? 'x' : Number(r.value); upd(); });
    app.querySelectorAll('input[data-n]').forEach(t => t.oninput = () => {
      const i = t.dataset.n; state.ans[i] = t.value.trim();
      $('#e' + i).textContent = t.value.trim() && isNaN(parse(t.value)) ? 'Type a number, such as −0.5 or 27/2' : ''; upd();
    });
    $('#grade').onclick = () => {
      const by = {}; UNITS.forEach(u => by[u.id] = 0); QS.forEach((q, i) => { if (correct(i)) by[q.u]++; });
      state.tests.push({ d: today(), by }); state.graded = true; save(); draw(); scrollTo(0, 0);
    };
  }
}

// ---------- today ----------
function drawToday() {
  const t = today(), st = UNITS.map(u => ({ u, s: status(u.id) }));
  const due = st.filter(x => x.s.started && x.s.due && x.s.due <= t).sort((a, b) => a.s.due < b.s.due ? -1 : a.s.due > b.s.due ? 1 : 0);
  const coming = st.filter(x => x.s.started && x.s.due && x.s.due > t).sort((a, b) => a.s.due < b.s.due ? -1 : 1);
  const done = st.filter(x => x.s.started), kept = st.filter(x => x.s.kept), left = st.filter(x => !x.s.started);
  const r = result(); let h = '';
  if (!canSave) h += `<p class="warn"><strong>This browser isn't saving your progress.</strong> Open the page in Edge or Chrome, outside a private window.</p>`;
  const sinceBackup = state.backup ? diff(state.backup, t) : null, events = done.reduce((a, x) => a + x.s.log.length, 0);
  if (events >= 3 && (sinceBackup === null || sinceBackup >= 14)) h += `<p class="warn"><strong>Time for a backup.</strong> Your record lives only in this browser. Use “Save a backup” at the bottom of this page.</p>`;
  h += `<p class="sum"><strong>${plural(due.length, 'review')} due</strong>, ${done.length} of ${UNITS.length} units finished, ${kept.length} kept</p>`;

  h += `<h2>Reviews</h2>`;
  if (due.length > 3) h += `<p>Do the first three today. The rest can wait until tomorrow.</p>`;
  if (!due.length) h += `<p>Nothing is due today.${coming.length ? ` Next: ${name(coming[0].u)}, on ${show(coming[0].s.due)}.` : ''}${done.length ? '' : ' Reviews appear here the day after you finish a unit.'}</p>`;
  due.forEach(({ u, s }) => {
    const p = problemFor(u, s.reviews), late = diff(s.due, t);
    h += `<div class="item" data-u="${u.id}"><h3>${name(u)}</h3><p class="mut">Day-${DAYS[s.at]} review${late ? ', ' + plural(late, 'day') + ' late' : ''}</p>` +
      (s.missed ? `<p>Last time you missed: <strong>${esc(s.missed)}</strong></p>` : '') +
      `<p><strong>1. On a blank page:</strong> ${u.blank.replace(/^Without looking, write: /, '')} Then compare with the ${link(u, '#7-formula-card', 'formula card')}.</p>
       <p><strong>2. Solve problem ${p}</strong> from the ${link(u, '#8-practice', 'practice list')}. Then check the ${link(u, '', 'solution').replace('.html"', `_Solutions.html#problem-${p}"`)}.</p>
       <div class="row"><label>Date <input type="date" class="when" value="${t}" min="${s.last}" max="${t}"></label><button class="main" data-do="pass">Both right</button><button data-do="miss">I missed something</button></div>
       <form class="row" hidden><input class="note" type="text" maxlength="200" placeholder="Which step exactly?" aria-label="Which step did you miss?" required><button>Save</button></form></div>`;
  });
  const pool = done.filter(x => !due.includes(x));
  if (due.length && pool.length) {
    const n = t.split('-').reduce((a, b) => a * 31 + Number(b), 7), x = pool[n % pool.length].u, odd = [];
    for (let i = 1; i <= x.problems; i += 2) odd.push(i);
    const p = odd[(n >> 3) % odd.length];
    h += `<div class="item"><h3>One mixed problem</h3><p>${name(x)}, ${link(x, '#8-practice', 'problem ' + p)}. Mixing in an older topic trains you to recognise which method a problem needs.</p></div>`;
  }

  h += `<h2>Next unit to learn</h2>`;
  if (!r) h += `<p>Take the <a href="#test">diagnostic test</a> first (about 50 minutes). It shows which units you can skip through quickly.</p>`;
  if (left.length) {
    const u = left[0].u, sc = r ? r.by[u.id] : null;
    if (due.length > 2) h += `<p>Finish today's reviews before you start something new.</p>`;
    h += `<div class="item" data-u="${u.id}"><h3>${link(u, '', name(u))}</h3><p class="mut">${sc === 2 ? 'Under 1 h to confirm' : 'About ' + hrs(u.hours) + ' for the whole unit'}${sc === null ? '' : `, diagnostic ${sc}/2`}</p>
      <p>${sc === null ? '' : `<strong>${ROUTE[sc][0]}.</strong> ${ROUTE[sc][1]} `}Leave the even-numbered problems for your reviews.</p>
      <div class="row"><label>Date <input type="date" class="when" value="${t}" max="${t}"></label><button class="${due.length > 2 ? '' : 'main'}" data-do="done">I finished this unit</button></div></div>`;
  } else h += `<p>You have finished all ${UNITS.length} units. Keep the reviews going.</p>`;

  h += `<h2>All units</h2><div class="scroll"><table><thead><tr><th>Unit</th><th>Test</th><th>Finished</th><th>Next review</th><th>Status</th><th></th></tr></thead><tbody>` +
    st.map(({ u, s }) => `<tr data-u="${u.id}"><td>${link(u, '', name(u))}</td><td>${r ? r.by[u.id] + '/2' : '–'}</td><td>${s.started ? show(s.finished) : '–'}</td>
      <td>${!s.started ? '–' : s.due ? `${show(s.due)} (day ${DAYS[s.at]})` : 'all done'}</td><td>${!s.started ? 'not started' : s.kept ? '<span class="right">kept</span>' : 'in review'}</td>
      <td>${s.started ? '<button data-do="undo">Undo last</button>' : '<button data-do="done">Finished</button>'}</td></tr>`).join('') + `</tbody></table></div>`;
  const misses = st.flatMap(({ u, s }) => s.log.filter(e => e.t === 'miss').map(e => ({ u, e }))).sort((a, b) => a.e.d < b.e.d ? 1 : -1);
  if (misses.length) h += `<h2>Steps you missed</h2><ul>` + misses.map(({ u, e }) => `<li>${show(e.d)}, ${u.label}: ${esc(e.note)}</li>`).join('') + `</ul>`;

  h += `<h2>How it works</h2><ul><li>After you finish a unit, it comes back after 1, 3, 7, 21 and 60 days.</li>
    <li>If you miss something, the unit goes back one step, and you see the note next time.</li>
    <li>If you review late, the next date counts from the day you did it.</li>
    <li>A unit is <strong>kept</strong> once you pass the day-21 review, with the derivation and a problem done by hand. A later miss takes that away again.</li></ul>
    <h2>Backup</h2><p>Last backup: ${state.backup ? show(state.backup) : 'never'}. The file goes to your Downloads folder. Move it somewhere safe.</p>
    <div class="row"><button id="out">Save a backup</button><label class="file">Load a backup<input type="file" id="in" accept=".json,application/json"></label><span id="msg" class="mut"></span></div>`;
  app.innerHTML = h; tex(app);

  app.querySelectorAll('[data-do]').forEach(b => b.onclick = () => {
    const box = b.closest('[data-u]'), id = box.dataset.u, act = b.dataset.do, w = box.querySelector('.when');
    const when = w && w.value && w.value <= t && (!w.min || w.value >= w.min) ? w.value : t;
    if (act === 'miss') { const f = box.querySelector('form'); f.hidden = false; f.querySelector('input').focus(); return; }
    if (act === 'undo') { const l = state.log[id]; if (!confirm(`Undo the last entry for ${unit(id).label}?`)) return; l.pop(); if (!l.length) delete state.log[id]; }
    if (act === 'done') state.log[id] = [{ d: when, t: 'done' }];
    if (act === 'pass') state.log[id].push({ d: when, t: 'pass' });
    save(); draw();
  });
  app.querySelectorAll('form').forEach(f => f.onsubmit = e => {
    e.preventDefault(); const note = f.querySelector('input').value.trim(); if (!note) return;
    const box = f.closest('[data-u]'), w = box.querySelector('.when');
    state.log[box.dataset.u].push({ d: w.value && w.value <= t && w.value >= w.min ? w.value : t, t: 'miss', note }); save(); draw();
  });
  $('#out').onclick = () => {
    state.backup = t; save();
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' }));
    a.download = `maths-tracker-${t}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); draw();
  };
  $('#in').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; let s = null;
    try { s = JSON.parse(await f.text()); } catch (x) { }
    if (!valid(s)) { $('#msg').textContent = 'That file isn\'t a tracker backup. Nothing was changed.'; return; }
    if (confirm('Replace everything on this page with the backup?')) { state = s; save(); draw(); }
  };
}

// ---------- views ----------
function draw() {
  const test = location.hash === '#test';
  $('#tab-today').toggleAttribute('aria-current', false); $('#tab-test').toggleAttribute('aria-current', false);
  $(test ? '#tab-test' : '#tab-today').setAttribute('aria-current', 'page');
  test ? drawTest() : drawToday();
}
function go(v) { const h = '#' + v; if (location.hash === h) draw(); else location.hash = h; scrollTo(0, 0); }
$('#tab-today').onclick = () => go('today'); $('#tab-test').onclick = () => go('test');
addEventListener('hashchange', () => { draw(); scrollTo(0, 0); });
draw();
