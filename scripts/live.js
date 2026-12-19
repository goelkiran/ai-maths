// Interactive graphs. A unit places one with <!-- live:name -->; build_site.py turns that into <div class="live" data-live="name">.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const k in attrs) k === 'text' ? e.textContent = attrs[k] : e.setAttribute(k, attrs[k]); e.append(...kids); return e; };
  const sv = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) k === 'text' ? e.textContent = attrs[k] : e.setAttribute(k, attrs[k]); return e; };
  const f = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('-', '\u2212');

  // A frame with a title, a drawing, sliders and one sentence that changes with them
  function frame(box, title, w, h, label) {
    const svg = sv('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': label });
    const controls = el('div', { class: 'controls' }), say = el('p', { class: 'now', 'aria-live': 'polite' });
    box.append(el('p', { class: 'live-title', text: title }), svg, controls, say);
    const values = {}; let draw = () => {};
    return {
      svg, values, say: t => { say.textContent = t; }, onchange(fn) { draw = fn; fn(); },
      slider(key, text, min, max, step, start, show = f) {
        const id = 'live-' + Math.random().toString(36).slice(2), out = el('output', { for: id }), input = el('input', { type: 'range', id, min, max, step, value: start });
        const set = () => { values[key] = Number(input.value); out.textContent = show(values[key]); };
        input.addEventListener('input', () => { set(); draw(); }); set();
        controls.append(el('div', { class: 'control' }, el('label', { for: id, text }), input, out));
        return v => { input.value = v; set(); };
      },
      buttons(list) { controls.append(el('div', { class: 'presets' }, ...list.map(([t, fn]) => { const b = el('button', { type: 'button', text: t }); b.onclick = () => { fn(); draw(); }; return b; }))); }
    };
  }
  const softmax = (z, T) => { const m = Math.max(...z), e = z.map(v => Math.exp((v - m) / T)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
  const entropy = p => -p.reduce((a, v) => a + (v > 0 ? v * Math.log(v) : 0), 0);

  // An arrow as one path: shaft and two short lines for the head
  const arrow = (x1, y1, x2, y2) => { const t = Math.atan2(y2 - y1, x2 - x1), n = Math.min(12, Math.hypot(x2 - x1, y2 - y1) / 2), p = a => `${(x2 - n * Math.cos(t + a)).toFixed(1)} ${(y2 - n * Math.sin(t + a)).toFixed(1)}`; return `M${x1} ${y1}L${x2.toFixed(1)} ${y2.toFixed(1)}M${p(0.45)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${p(-0.45)}`; };

  const live = {
    softmax(box) {
      const F = frame(box, 'Try it: turn the temperature', 640, 250, 'Bar chart of three softmax probabilities'), bars = [0, 1, 2].map(i => {
        const r = sv('rect', { x: 70 + i * 120, width: 70, class: 'fill-a' }), t = sv('text', { x: 105 + i * 120, 'text-anchor': 'middle' });
        F.svg.append(r, t, sv('text', { x: 105 + i * 120, y: 240, 'text-anchor': 'middle', text: 'option ' + (i + 1) })); return [r, t];
      });
      F.svg.append(sv('path', { d: 'M50 220H410', class: 'axis' }), sv('rect', { x: 520, y: 40, width: 34, height: 180, class: 'empty' }));
      const gauge = sv('rect', { x: 520, width: 34, class: 'fill-b' }); F.svg.append(gauge, sv('text', { x: 537, y: 30, 'text-anchor': 'middle', text: 'entropy' }), sv('text', { x: 562, y: 46, text: '1.10' }), sv('text', { x: 562, y: 220, text: '0' }));
      const z = [['z1', 'Score 1', 2], ['z2', 'Score 2', 1], ['z3', 'Score 3', 0]];
      const setT = F.slider('T', 'Temperature T', 0.1, 5, 0.05, 1), set = z.map(([k, t, v]) => F.slider(k, t, -3, 5, 0.1, v, x => f(x, 1)));
      F.buttons([['Cold (0.2)', () => setT(0.2)], ['Normal (1)', () => setT(1)], ['Hot (4)', () => setT(4)], ['Add 1 to every score', () => z.forEach(([k], i) => set[i](F.values[k] + 1))], ['Reset', () => { setT(1); z.forEach((q, i) => set[i](q[2])); }]]);
      F.onchange(() => {
        const v = F.values, p = softmax([v.z1, v.z2, v.z3], v.T), H = entropy(p), top = p.indexOf(Math.max(...p));
        p.forEach((x, i) => { bars[i][0].setAttribute('y', 220 - 180 * x); bars[i][0].setAttribute('height', 180 * x); bars[i][1].setAttribute('y', 212 - 180 * x); bars[i][1].textContent = f(x); });
        const g = 180 * H / Math.log(3); gauge.setAttribute('y', 220 - g); gauge.setAttribute('height', g);
        F.say(`Option ${top + 1} gets ${Math.round(100 * p[top])}% of the probability. The entropy is ${f(H)}: ${H < 0.3 ? 'almost no doubt about the choice.' : H > 1 ? 'close to a blind guess among three.' : 'a clear favourite, but not a certainty.'}`);
      });
    },
    surprise(box) {
      const F = frame(box, 'Try it: how much does a wrong belief cost?', 640, 288, 'Curve of the loss against the probability given to the right answer'), X = p => 60 + 520 * p, Y = L => 230 - 200 * Math.min(L, 5) / 5;
      let d = ''; for (let i = 0; i <= 300; i++) { const p = Math.exp(-5 + 5 * i / 300); d += (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(-Math.log(p)).toFixed(1); }
      F.svg.append(sv('path', { d: 'M60 20V230H590', class: 'axis' }), sv('path', { d, class: 'line-a' }));
      [0, 1, 2, 3, 4, 5].forEach(k => F.svg.append(sv('text', { x: 50, y: Y(k) + 5, 'text-anchor': 'end', text: k }))); [0, 0.25, 0.5, 0.75, 1].forEach(k => F.svg.append(sv('text', { x: X(k), y: 251, 'text-anchor': 'middle', text: k })));
      F.svg.append(sv('text', { x: 320, y: 280, 'text-anchor': 'middle', text: 'probability given to the right answer' }), sv('text', { x: 70, y: 18, text: 'loss' }));
      const drop = sv('path', { class: 'dash' }), dot = sv('circle', { r: 7, class: 'fill-b' }); F.svg.append(drop, dot);
      const set = F.slider('p', 'Probability of the right answer', 0.01, 1, 0.01, 0.5);
      F.buttons([['Sure and right (0.95)', () => set(0.95)], ['Coin toss (0.5)', () => set(0.5)], ['Sure and wrong (0.02)', () => set(0.02)]]);
      F.onchange(() => {
        const p = F.values.p, L = -Math.log(p); dot.setAttribute('cx', X(p)); dot.setAttribute('cy', Y(L)); drop.setAttribute('d', `M${X(p)} 230V${Y(L)}H60`);
        F.say(`The model gave the right answer ${Math.round(100 * p)}%. Loss: ${f(L)}. ${p > 0.9 ? 'Hardly any surprise, hardly any loss.' : p < 0.1 ? 'Confident and wrong: this is where learning hurts most.' : 'Halving this probability would add 0.69 to the loss.'}`);
      });
    },
    kl(box) {
      const F = frame(box, 'Try it: a coin that isn\'t what you think', 640, 200, 'Bars comparing unavoidable and extra surprise for a coin'), bar = (y, cls) => { const r = sv('rect', { x: 200, y, height: 26, class: cls }); F.svg.append(r); return r; };
      const a1 = bar(30, 'fill-a'), b1 = bar(30, 'fill-b'), a2 = bar(80, 'fill-a'), b2 = bar(80, 'fill-b'), t1 = sv('text', { y: 48 }), t2 = sv('text', { y: 98 });
      F.svg.append(t1, t2, sv('text', { x: 188, y: 48, 'text-anchor': 'end', text: 'believe q, truth p' }), sv('text', { x: 188, y: 98, 'text-anchor': 'end', text: 'believe p, truth q' }), sv('rect', { x: 200, y: 134, width: 16, height: 16, class: 'fill-a' }), sv('text', { x: 224, y: 148, text: 'unavoidable: the entropy' }), sv('rect', { x: 200, y: 168, width: 16, height: 16, class: 'fill-b' }), sv('text', { x: 224, y: 182, text: 'extra: the KL divergence' }));
      const sp = F.slider('p', 'Truth p: chance of heads', 0.02, 0.98, 0.01, 0.5), sq = F.slider('q', 'Belief q: chance of heads', 0.02, 0.98, 0.01, 0.9);
      F.buttons([['Believe the truth', () => sq(F.values.p)], ['Fair coin, belief 0.9', () => { sp(0.5); sq(0.9); }], ['Swap the two', () => { const { p, q } = F.values; sp(q); sq(p); }]]);
      const kl = (p, q) => p * Math.log(p / q) + (1 - p) * Math.log((1 - p) / (1 - q)), W = 76;
      F.onchange(() => {
        const { p, q } = F.values, put = (a, b, t, x, k) => { const w = W * x, e = W * Math.max(k, 0); a.setAttribute('width', w); b.setAttribute('x', 200 + w); b.setAttribute('width', e); t.setAttribute('x', 208 + w + e); t.textContent = f(x) + ' + ' + f(k); };
        const k1 = kl(p, q), k2 = kl(q, p); put(a1, b1, t1, entropy([p, 1 - p]), k1); put(a2, b2, t2, entropy([q, 1 - q]), k2);
        F.say(k1 < 0.0005 ? 'Belief and truth agree. The extra surprise is 0, and only the unavoidable part is left.' : `Believing ${f(q)} when the truth is ${f(p)} costs ${f(k1)} of extra surprise per toss. The other way round it would cost ${f(k2)}${Math.abs(k1 - k2) < 0.005 ? ', here nearly the same.' : ': not the same, so it isn\'t a distance.'}`);
      });
    },
    lines(box) {
      const F = frame(box, 'Try it: tilt and move the second line', 640, 300, 'The line x + y = 2 and a second line that you can change'), X = x => 200 + 40 * x, Y = y => 210 - 40 * y;
      const end = (g, a) => `M${X(-5)} ${Y(g(-5, a))}L${X(11)} ${Y(g(11, a))}`;
      const l2 = sv('path', { class: 'line-b' }), dot = sv('circle', { r: 8, class: 'ink' });
      F.svg.append(sv('path', { d: `M0 ${Y(0)}H640M${X(0)} 0V300`, class: 'axis' }), sv('path', { d: end(x => 2 - x), class: 'line-a' }), l2, dot);
      const a = F.slider('a', 'Tilt: a in ax + 2y = c', 0, 4, 0.1, 3, x => f(x, 1)), c = F.slider('c', 'Position: c', 0, 10, 0.1, 5, x => f(x, 1));
      F.buttons([['One solution', () => { a(3); c(5); }], ['None', () => { a(2); c(9); }], ['Infinitely many', () => { a(2); c(4); }]]);
      F.onchange(() => {
        const { a, c } = F.values, par = Math.abs(a - 2) < 0.01, x = (c - 4) / (a - 2), y = 2 - x; l2.setAttribute('d', end(x => (c - a * x) / 2));
        dot.style.display = par ? 'none' : ''; if (!par) { dot.setAttribute('cx', X(x)); dot.setAttribute('cy', Y(y)); }
        F.say(par ? (Math.abs(c - 4) < 0.01 ? 'The second equation is the first one doubled. It says nothing new, so every point of the line is a solution.' : 'The lines are parallel. The two equations contradict each other: no solution.') : `They cross once, at x = ${f(x)}, y = ${f(y)}.${Math.abs(x - 3) > 8 ? ' That is far outside the picture: nearly parallel lines make the answer very sensitive.' : ''}`);
      });
    },
    matrix(box) {
      const F = frame(box, 'Try it: move the columns, watch the area', 640, 310, 'The unit square and its image, a parallelogram'), X = x => 290 + 38 * x, Y = y => 205 - 38 * y;
      const shape = sv('path', { class: 'tint' }), c1 = sv('path', { class: 'line-a' }), c2 = sv('path', { class: 'line-b' });
      F.svg.append(sv('path', { d: `M0 ${Y(0)}H640M${X(0)} 0V310`, class: 'axis' }), shape, sv('path', { d: `M${X(0)} ${Y(0)}H${X(1)}V${Y(1)}H${X(0)}Z`, class: 'dash' }), c1, c2);
      const s = [['a', 'Column 1 (blue): right', 3], ['c', 'Column 1 (blue): up', 1], ['b', 'Column 2 (orange): right', 1], ['d', 'Column 2 (orange): up', 2]].map(([k, t, v]) => F.slider(k, t, -2, 3, 0.1, v, x => f(x, 1)));
      const put = (...v) => () => v.forEach((x, i) => s[i](x));
      F.buttons([['Area 5', put(3, 1, 1, 2)], ['Flat', put(2, 1, 2, 1)], ['Quarter turn', put(0, 1, -1, 0)], ['Mirror', put(1, 0, 0, -1)]]);
      F.onchange(() => {
        const { a, b, c, d } = F.values, br = v => v < -0.05 ? `(${f(v, 1)})` : f(v, 1), D = a * d - b * c, flat = Math.abs(D) < 0.005;
        shape.setAttribute('d', `M${X(0)} ${Y(0)}L${X(a)} ${Y(c)}L${X(a + b)} ${Y(c + d)}L${X(b)} ${Y(d)}Z`); c1.setAttribute('d', arrow(X(0), Y(0), X(a), Y(c))); c2.setAttribute('d', arrow(X(0), Y(0), X(b), Y(d)));
        F.say(`Determinant: ${f(a, 1)} · ${br(d)} \u2212 ${br(b)} · ${br(c)} = ${f(D)}. ` + (flat ? 'The square is crushed flat. Different points land on the same place, so there is no way back.' : D < 0 ? `The area is multiplied by ${f(-D)}, and the minus sign says that the square was turned over, like in a mirror.` : `The square of area 1 became a shape of area ${f(D)}.`));
      });
    },
    shadow(box) {
      const F = frame(box, 'Try it: turn u and watch its shadow on v', 640, 215, 'Two arrows and the projection of one on the other'), X = x => 320 + 62 * x, Y = y => 170 - 62 * y;
      const drop = sv('path', { class: 'dash' }), sh = sv('path', { class: 'band' }), v = sv('path', { class: 'line-a' }), u = sv('path', { class: 'line-b' }), tu = sv('text', { text: 'u' }), tv = sv('text', { text: 'v', y: Y(0) + 24 });
      F.svg.append(sv('path', { d: `M10 ${Y(0)}H630`, class: 'axis' }), sh, drop, v, u, tu, tv);
      const sa = F.slider('a', 'Angle between u and v', 0, 180, 1, 50, x => x + '°'), su = F.slider('u', 'Length of u', 0.5, 2.2, 0.1, 2, x => f(x, 1)); F.slider('v', 'Length of v', 0.5, 4, 0.1, 3, x => f(x, 1));
      F.buttons([['Same way', () => sa(0)], ['Right angle', () => sa(90)], ['Opposite', () => sa(180)]]);
      F.onchange(() => {
        const { a, u: lu, v: lv } = F.values, c = Math.cos(a * Math.PI / 180), x = lu * c, y = lu * Math.sin(a * Math.PI / 180);
        u.setAttribute('d', arrow(X(0), Y(0), X(x), Y(y))); v.setAttribute('d', arrow(X(0), Y(0), X(lv), Y(0))); sh.setAttribute('d', `M${X(0)} ${Y(0)}H${X(x)}`); drop.setAttribute('d', `M${X(x)} ${Y(y)}V${Y(0)}`);
        tu.setAttribute('x', X(x) + (x < 0 ? -24 : 10)); tu.setAttribute('y', Y(y) - 6); tv.setAttribute('x', X(lv) - 12);
        F.say(`Dot product ${f(lu * lv * c)}, cosine ${f(c)}, shadow ${f(x)}. ` + (a === 90 ? 'At a right angle there is no shadow: the arrows have nothing in common.' : 'Change the length of v: the dot product changes, the shadow and the cosine don\'t.'));
      });
    },
    eigen(box) {
      const F = frame(box, 'Try it: look for a direction that doesn\'t turn', 640, 330, 'An arrow before and after the matrix [2 1; 1 2]'), X = x => 320 + 90 * x, Y = y => 290 - 90 * y;
      const b = sv('path', { class: 'line-a' }), a = sv('path', { class: 'line-b' });
      F.svg.append(sv('path', { d: `M20 ${Y(0)}H620M${X(0)} 10V325`, class: 'axis' }), a, b, sv('text', { x: 20, y: 30, text: 'blue: x' }), sv('text', { x: 20, y: 58, text: 'orange: Ax' }));
      const s = F.slider('t', 'Direction of x', 0, 180, 1, 10, x => x + '°'); F.buttons([['To 45°', () => s(45)], ['To 135°', () => s(135)], ['To 90°', () => s(90)]]);
      F.onchange(() => {
        const t = F.values.t * Math.PI / 180, x = Math.cos(t), y = Math.sin(t), p = 2 * x + y, q = x + 2 * y, len = Math.hypot(p, q), turn = Math.atan2(x * q - y * p, x * p + y * q) * 180 / Math.PI;
        b.setAttribute('d', arrow(X(0), Y(0), X(x), Y(y))); a.setAttribute('d', arrow(X(0), Y(0), X(p), Y(q)));
        F.say(Math.abs(turn) < 0.05 ? `No turn at all, only a stretch by ${f(len)}. This direction is an eigenvector, and ${f(len)} is its eigenvalue.` : `The matrix turns this arrow by ${f(Math.abs(turn), 0)}° and makes it ${f(len)} times as long. Not an eigenvector.`);
      });
    },
    layers(box) {
      const N = 16, pic = ['................', '.....######.....', '...##......##...', '..#..........#..', '..#..##..##..#..', '.#...##..##...#.', '.#............#.', '.#............#.', '.#..#......#..#.', '.#..#......#..#.', '..#..######..#..', '..#...####...#..', '...##......##...', '.....######.....', '................', '################'].map(r => [...r].map(c => +(c === '#')));
      // eigenvectors of A^T A by Jacobi rotations
      const M = pic[0].map((_, i) => pic[0].map((_, j) => pic.reduce((s, r) => s + r[i] * r[j], 0))), V = M.map((_, i) => M.map((_, j) => +(i === j)));
      for (let sweep = 0; sweep < 12; sweep++) for (let p = 0; p < N; p++) for (let q = p + 1; q < N; q++) if (Math.abs(M[p][q]) > 1e-12) {
        const t = 0.5 * Math.atan2(2 * M[p][q], M[p][p] - M[q][q]), c = Math.cos(t), s = Math.sin(t);
        for (let i = 0; i < N; i++) { const x = M[i][p], y = M[i][q]; M[i][p] = c * x + s * y; M[i][q] = c * y - s * x; }
        for (let i = 0; i < N; i++) { const x = M[p][i], y = M[q][i]; M[p][i] = c * x + s * y; M[q][i] = c * y - s * x; const v = V[i][p], w = V[i][q]; V[i][p] = c * v + s * w; V[i][q] = c * w - s * v; }
      }
      const lam = M.map((r, i) => [Math.max(r[i], 0), i]).sort((a, b) => b[0] - a[0]), total = lam.reduce((s, l) => s + l[0], 0), rank = lam.filter(l => l[0] > 1e-8).length;
      const F = frame(box, 'Try it: rebuild a picture from its layers', 640, 300, 'A picture of 16 by 16 pixels and its low-rank version'), cell = (x0, i, j) => { const r = sv('rect', { x: x0 + 16 * j, y: 8 + 16 * i, width: 16.5, height: 16.5, class: 'fill-a' }); F.svg.append(r); return r; };
      pic.forEach((r, i) => r.forEach((v, j) => cell(30, i, j).setAttribute('fill-opacity', v))); const out = pic.map((r, i) => r.map((_, j) => cell(354, i, j)));
      F.svg.append(sv('rect', { x: 30, y: 8, width: 256, height: 256, class: 'empty' }), sv('rect', { x: 354, y: 8, width: 256, height: 256, class: 'empty' }), sv('text', { x: 158, y: 290, 'text-anchor': 'middle', text: 'original' }), sv('text', { x: 482, y: 290, 'text-anchor': 'middle', text: 'rebuilt' }));
      const s = F.slider('k', 'Layers kept: k', 1, rank, 1, 2, x => x); F.buttons([['1 layer', () => s(1)], ['3 layers', () => s(3)], ['All of them', () => s(rank)]]);
      F.onchange(() => {
        const k = F.values.k, vs = lam.slice(0, k).map(l => V.map(r => r[l[1]])), kept = lam.slice(0, k).reduce((s, l) => s + l[0], 0) / total, n = k * 33;
        pic.forEach((r, i) => { const c = vs.map(v => r.reduce((s, x, j) => s + x * v[j], 0)); r.forEach((_, j) => out[i][j].setAttribute('fill-opacity', Math.min(1, Math.max(0, vs.reduce((s, v, m) => s + c[m] * v[j], 0))).toFixed(3))); });
        F.say(`${k} of ${rank} layers keep ${kept > 0.9995 ? 100 : f(100 * kept, 1)}% of the energy. They need ${n} numbers instead of 256.${n > 256 ? ' That is more than the picture itself: on something this small, low rank only pays for small k.' : ''}`);
      });
    },
    chord(box) {
      const F = frame(box, 'Try it: slide Q towards P', 640, 320, 'The curve y = x squared with a chord and its tangent at x = 1'), X = x => 120 + 160 * x, Y = y => 290 - 42 * y, ln = m => `M${X(-0.6)} ${Y(1 - 1.6 * m)}L${X(3.2)} ${Y(1 + 2.2 * m)}`;
      let d = ''; for (let i = 0; i <= 100; i++) { const x = -0.7 + 0.034 * i; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(x * x).toFixed(1); }
      const chord = sv('path', { class: 'line-b' }), q = sv('circle', { r: 7, class: 'fill-b' });
      F.svg.append(sv('path', { d: `M10 ${Y(0)}H630M${X(0)} 10V315`, class: 'axis' }), sv('path', { d, class: 'line-a' }), sv('path', { d: ln(2), class: 'dash' }), chord, sv('circle', { r: 7, cx: X(1), cy: Y(1), class: 'ink' }), q, sv('text', { x: X(1) + 12, y: Y(1) + 24, text: 'P' }));
      const s = F.slider('h', 'Step h', -1, 1.5, 0.01, 1.5); F.buttons([['h = 1.5', () => s(1.5)], ['0.5', () => s(0.5)], ['0.1', () => s(0.1)], ['0.01', () => s(0.01)], ['0', () => s(0)]]);
      F.onchange(() => {
        const h = F.values.h, zero = Math.abs(h) < 0.001; q.setAttribute('cx', X(1 + h)); q.setAttribute('cy', Y((1 + h) ** 2)); chord.setAttribute('d', ln(2 + h)); chord.style.display = zero ? 'none' : '';
        F.say(zero ? 'h = 0 gives 0/0: one point alone doesn\'t make a line. But from both sides the slope was clearly heading for 2. That is the limit.' : `The chord has the slope ${f(2 + h)}. The tangent (dashed) has the slope 2. The difference is exactly h = ${f(h)}.`);
      });
    },
    bell(box) {
      const F = frame(box, 'Try it: the two numbers that fix a bell curve', 640, 290, 'A Gaussian density with a shaded band around the mean'), X = x => 320 + 38 * x, Y = p => 240 - 260 * p;
      const band = sv('path', { class: 'tint' }), line = sv('path', { class: 'line-a' }), mid = sv('path', { class: 'dash' }); F.svg.append(band, mid, sv('path', { d: 'M10 240H630', class: 'axis' }), line); [-6, -3, 0, 3, 6].forEach(k => F.svg.append(sv('text', { x: X(k), y: 268, 'text-anchor': 'middle', text: f(k, 0) })));
      const m = F.slider('m', 'Mean μ', -4, 4, 0.1, 0, x => f(x, 1)), s = F.slider('s', 'Standard deviation σ', 0.5, 3, 0.1, 1, x => f(x, 1)), k = F.slider('k', 'Band: ± how many σ', 0, 3, 0.1, 1, x => f(x, 1)); F.buttons([['±1σ', () => k(1)], ['±2σ', () => k(2)], ['±3σ', () => k(3)], ['Reset', () => { m(0); s(1); k(1); }]]);
      const path = (a, b, g) => { let d = ''; for (let i = 0; i <= 160; i++) { const x = a + (b - a) * i / 160; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(g(x)).toFixed(1); } return d; };
      F.onchange(() => {
        const { m, s, k } = F.values, g = x => Math.exp(-0.5 * ((x - m) / s) ** 2) / s / Math.sqrt(2 * Math.PI); let area = 0; for (let i = 0; i < 400; i++) area += g(m - k * s + (i + 0.5) * 2 * k * s / 400) * 2 * k * s / 400;
        line.setAttribute('d', path(-8.2, 8.2, g)); band.setAttribute('d', path(m - k * s, m + k * s, g) + `L${X(m + k * s)} 240L${X(m - k * s)} 240Z`); mid.setAttribute('d', `M${X(m)} 240V${Y(g(m))}`);
        F.say(`${f(100 * area, 1)}% of the values lie between ${f(m - k * s, 1)} and ${f(m + k * s, 1)}. Moving μ shifts the curve. A larger σ makes it wider and lower, because the area must stay 1. The percentage depends only on the number of σ.`);
      });
    },
    gradient(box) {
      const F = frame(box, 'Try it: choose a direction to walk', 640, 340, 'Contours of x squared plus 2 y squared, with the gradient and a direction'), X = x => 270 + 62 * x, Y = y => 190 - 62 * y;
      F.svg.append(...[1, 3, 10, 16, 24].map(c => sv('ellipse', { cx: X(0), cy: Y(0), rx: 62 * Math.sqrt(c), ry: 62 * Math.sqrt(c / 2), class: 'thin' })));
      const me = sv('ellipse', { cx: X(0), cy: Y(0), class: 'line-a' }), g = sv('path', { class: 'line-b' }), w = sv('path', { class: 'line-ink' }), dot = sv('circle', { r: 6, class: 'ink' }); F.svg.append(me, g, w, dot, sv('text', { x: 14, y: 26, text: 'orange: gradient' }), sv('text', { x: 14, y: 54, text: 'other arrow: your step' }));
      const x = F.slider('x', 'Your place: x', -2.5, 2.5, 0.1, 2, v => f(v, 1)), y = F.slider('y', 'Your place: y', -1.5, 1.5, 0.1, 1, v => f(v, 1)), t = F.slider('t', 'Direction of your step', 0, 360, 1, 0, v => v + '°');
      const turn = d => () => { const { x, y } = F.values; t(Math.round((Math.atan2(4 * y, 2 * x) * 180 / Math.PI + d + 720) % 360)); }; F.buttons([['Steepest up', turn(0)], ['Steepest down', turn(180)], ['Along the contour', turn(90)]]);
      F.onchange(() => {
        const { x, y, t } = F.values, a = t * Math.PI / 180, gx = 2 * x, gy = 4 * y, G = Math.hypot(gx, gy), c = x * x + 2 * y * y, slope = gx * Math.cos(a) + gy * Math.sin(a), px = X(x), py = Y(y);
        me.setAttribute('rx', 62 * Math.sqrt(c)); me.setAttribute('ry', 62 * Math.sqrt(c / 2)); dot.setAttribute('cx', px); dot.setAttribute('cy', py); g.setAttribute('d', arrow(px, py, px + 16 * gx, py - 16 * gy)); w.setAttribute('d', arrow(px, py, px + 70 * Math.cos(a), py - 70 * Math.sin(a)));
        F.say(G < 0.01 ? 'You are at the lowest point. The gradient is zero: level in every direction.' : `Here the gradient is (${f(gx, 1)}, ${f(gy, 1)}) with length ${f(G)}. In your direction the slope is ${f(slope)}: ${Math.abs(slope) < 0.02 * G ? 'level, you follow the contour.' : slope > 0.999 * G ? 'the steepest way up.' : slope < -0.999 * G ? 'the steepest way down.' : slope > 0 ? 'uphill, but not the steepest way.' : 'downhill, but not the steepest way.'}`);
      });
    },
    taylor(box) {
      const F = frame(box, 'Try it: add one term after another', 640, 320, 'A function and its Taylor polynomial at 0'), X = x => 320 + 46 * x, Y = y => 180 - 34 * y, fact = k => k < 2 ? 1 : k * fact(k - 1);
      const fs = { 'sin x': [Math.sin, k => k % 2 ? (k % 4 === 1 ? 1 : -1) / fact(k) : 0], 'e\u02e3': [Math.exp, k => 1 / fact(k)], 'cos x': [Math.cos, k => k % 2 ? 0 : (k % 4 ? -1 : 1) / fact(k)] }; let name = 'sin x';
      const a = sv('path', { class: 'line-a' }), b = sv('path', { class: 'line-b' }), p = sv('circle', { r: 6, class: 'ink' }), gap = sv('path', { class: 'dash' }); F.svg.append(sv('path', { d: `M10 ${Y(0)}H630M${X(0)} 5V315`, class: 'axis' }), a, b, gap, p);
      const n = F.slider('n', 'Highest power n', 0, 13, 1, 3, x => x); F.slider('x', 'Look at x =', -6, 6, 0.1, 2, x => f(x, 1)); F.buttons([...Object.keys(fs).map(k => [k, () => { name = k; }]), ['One more term', () => n(Math.min(13, F.values.n + 1))]]);
      const path = g => { let d = ''; for (let i = 0; i <= 280; i++) { const x = -7 + i / 20, y = Math.max(-60, Math.min(60, g(x))); d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); } return d; };
      F.onchange(() => {
        const { n, x } = F.values, [g, c] = fs[name], T = t => { let s = 0; for (let k = n; k >= 0; k--) s = s * t + c(k); return s; }, e = Math.abs(T(x) - g(x)); a.setAttribute('d', path(g)); b.setAttribute('d', path(T)); p.setAttribute('cx', X(x)); p.setAttribute('cy', Y(T(x))); gap.setAttribute('d', `M${X(x)} ${Y(T(x))}V${Y(g(x))}`);
        F.say(`${name} at ${f(x, 1)} is ${f(g(x), 4)}. The polynomial (orange) up to power ${n} gives ${f(T(x), 4)}. ${e < 0.00005 ? 'No difference in four decimals.' : `It is off by ${f(e, 4)}.`} ${Math.abs(x) > 3 && e > 0.5 ? 'Far from 0 you need many more terms.' : ''}`);
      });
    },
    descent(box) {
      const F = frame(box, 'Try it: how bold should the steps be?', 640, 320, 'Path of gradient descent on a stretched bowl'), X = x => 300 + 62 * x, Y = y => 160 - 62 * y; F.svg.append(...[0.5, 2, 5, 10, 18].map(c => sv('ellipse', { cx: X(0), cy: Y(0), rx: 62 * Math.sqrt(2 * c), ry: 62 * Math.sqrt(c / 2), class: 'thin' })));
      const line = sv('path', { class: 'line-b' }), dots = sv('path', { class: 'dots' }), end = sv('circle', { r: 7, class: 'ink' }); F.svg.append(line, dots, end);
      const a = F.slider('a', 'Learning rate α', 0.01, 0.56, 0.01, 0.1); F.slider('n', 'Number of steps', 1, 40, 1, 15, x => x); F.buttons([['Timid (0.03)', () => a(0.03)], ['Good (0.4)', () => a(0.4)], ['Edge (0.5)', () => a(0.5)], ['Too bold (0.53)', () => a(0.53)]]);
      F.onchange(() => {
        const { a, n } = F.values, cl = v => Math.max(-500, Math.min(500, v)); let x = 4, y = 1, d = `M${X(x)} ${Y(y)}`, e = ''; for (let i = 0; i < n; i++) { x *= 1 - a; y *= 1 - 4 * a; const px = X(cl(x)).toFixed(1), py = Y(cl(y)).toFixed(1); d += `L${px} ${py}`; e += `M${px} ${py}h0`; }
        line.setAttribute('d', d); dots.setAttribute('d', e); end.setAttribute('cx', X(cl(x))); end.setAttribute('cy', Y(cl(y))); const v = (x * x + 4 * y * y) / 2;
        F.say(`After ${n} steps the height went from 10 to ${v < 0.001 && v > 0 ? 'less than 0.001' : f(v, 3)}. ` + (a > 0.501 ? `In the steep direction every step multiplies the error by ${f(1 - 4 * a)}. That is below \u22121, so it flies apart.` : Math.abs(a - 0.5) < 0.001 ? 'Exactly at the limit 2/λ = 0.5: it jumps from side to side for ever.' : a > 0.25 ? `It jumps across the valley (factor ${f(1 - 4 * a)}), but each jump is smaller.` : `No zigzag. But in the flat direction only ${f(100 * a, 0)}% of the way is covered per step.`));
      });
    },
    momentum(box) {
      const F = frame(box, 'Try it: give the ball a memory', 640, 300, 'Paths with and without momentum in a narrow valley'), X = x => 60 + 56 * x, Y = y => 160 - 80 * y; F.svg.append(...[0.5, 3, 10, 25, 50].map(c => sv('ellipse', { cx: X(0), cy: Y(0), rx: 56 * Math.sqrt(2 * c), ry: 80 * Math.sqrt(c / 10), class: 'thin' })));
      const A = sv('path', { class: 'line-a' }), B = sv('path', { class: 'line-b' }), da = sv('circle', { r: 6, class: 'fill-a' }), db = sv('circle', { r: 6, class: 'fill-b' }); F.svg.append(A, B, da, db, sv('text', { x: 330, y: 30, text: 'blue: no memory' }), sv('text', { x: 330, y: 290, text: 'orange: with momentum' }));
      const a = F.slider('a', 'Learning rate α', 0.005, 0.1, 0.001, 0.05, x => f(x, 3)), b = F.slider('b', 'Memory β', 0, 0.95, 0.01, 0.6); F.slider('n', 'Number of steps', 1, 60, 1, 14, x => x); F.buttons([['No memory', () => b(0)], ['β = 0.6', () => b(0.6)], ['β = 0.9', () => b(0.9)], ['Small steps', () => a(0.01)]]);
      F.onchange(() => {
        const { a, b, n } = F.values, run = (m, path, dot) => { let x = 9, y = 1, u = 0, v = 0, d = `M${X(x)} ${Y(y)}`; for (let i = 0; i < n; i++) { u = m * u - a * x; v = m * v - a * 20 * y; x += u; y += v; d += `L${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; } path.setAttribute('d', d); dot.setAttribute('cx', X(x)); dot.setAttribute('cy', Y(y)); return (x * x + 20 * y * y) / 2; }, g = run(0, A, da), m = run(b, B, db);
        F.say(`Height after ${n} steps: ${f(g)} without memory, ${f(m)} with it (both started at 50.5). ` + (b < 0.005 ? 'With β = 0 the two are the same method.' : `Steady pushes add up to ${f(1 / (1 - b), 1)} times the plain step. ${m < g ? 'Momentum is ahead.' : b > 0.7 ? 'With this much memory the ball rolls past the goal and has to come back.' : 'Here momentum is no help.'}`));
      });
    },
    wall(box) {
      const F = frame(box, 'Try it: move the wall', 640, 300, 'A parabola with its minimum at 2 and a wall'), X = x => 150 + 95 * x, Y = y => 250 - 26 * y; let d = ''; for (let i = 0; i <= 100; i++) { const x = -1.5 + i * 0.07; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y((x - 2) ** 2).toFixed(1); }
      const no = sv('rect', { y: 0, height: 250, class: 'tint' }), wall = sv('path', { class: 'line-ink' }), push = sv('path', { class: 'line-b' }), dot = sv('circle', { r: 9, class: 'fill-b' }); F.svg.append(no, sv('path', { d: 'M10 250H630', class: 'axis' }), sv('path', { d, class: 'line-a' }), wall, push, dot, sv('text', { x: X(2), y: 278, 'text-anchor': 'middle', text: 'goal: 2' }));
      const s = F.slider('c', 'Wall: x must be at most', -1, 4, 0.1, 1, x => f(x, 1)); F.buttons([['Wall at 1', () => s(1)], ['Wall at 2', () => s(2)], ['Wall at 3', () => s(3)]]);
      F.onchange(() => {
        const c = F.values.c, x = Math.min(c, 2), lam = 2 * (2 - x), px = X(x), py = Y((x - 2) ** 2); no.setAttribute('x', X(c)); no.setAttribute('width', Math.max(0, 640 - X(c))); wall.setAttribute('d', `M${X(c)} 0V250`); dot.setAttribute('cx', px); dot.setAttribute('cy', py); push.setAttribute('d', lam > 0.05 ? arrow(px, py, px - 22 * lam, py) : '');
        F.say(lam > 0.001 ? `The ball wants to go to 2, but the wall stops it at ${f(x, 1)}. Cost ${f((x - 2) ** 2)}, price λ = ${f(lam, 1)}: the push of the wall. Move the wall 0.1 to the right and the cost falls by about ${f(0.1 * lam)}.` : `The ball reaches its goal and doesn't press against the wall. The rule costs nothing: λ = 0.`);
      });
    },
    pca(box) {
      const F = frame(box, 'Try it: turn the line', 640, 340, 'Four points and their shadows on a line through the centre'), X = x => 320 + 38 * x, Y = y => 170 - 38 * y, P = [[-3, -1], [-1, -3], [1, 3], [3, 1]]; const line = sv('path', { class: 'axis' }), drops = sv('path', { class: 'dash' }); F.svg.append(line, drops); const sh = P.map(() => sv('circle', { r: 7, class: 'fill-b' })); F.svg.append(...P.map(p => sv('circle', { r: 7, cx: X(p[0]), cy: Y(p[1]), class: 'ink' })), ...sh);
      const s = F.slider('t', 'Angle of the line', 0, 180, 1, 10, x => x + '°'); F.buttons([['Best line (45°)', () => s(45)], ['Worst line (135°)', () => s(135)], ['Flat (0°)', () => s(0)]]);
      F.onchange(() => {
        const t = F.values.t * Math.PI / 180, c = Math.cos(t), q = Math.sin(t), z = P.map(p => p[0] * c + p[1] * q), v = z.reduce((a, x) => a + x * x, 0) / 4; line.setAttribute('d', `M${X(-8 * c)} ${Y(-8 * q)}L${X(8 * c)} ${Y(8 * q)}`); drops.setAttribute('d', P.map((p, i) => `M${X(p[0])} ${Y(p[1])}L${X(z[i] * c)} ${Y(z[i] * q)}`).join('')); sh.forEach((e, i) => { e.setAttribute('cx', X(z[i] * c)); e.setAttribute('cy', Y(z[i] * q)); });
        F.say(`Variance kept: ${f(v)}. Average squared error: ${f(10 - v)}. Together always 10. ${v > 7.999 ? 'This is the first principal component, and 8 is the largest eigenvalue.' : v < 2.001 ? 'This is the worst line: only the smallest eigenvalue, 2, is left.' : 'More spread always means less error.'}`);
      });
    },
    margin(box) {
      const P = [[1, 1], [1.6, 2.4], [2.4, 0.8], [0.8, 3.2], [2.8, 1.9], [4.1, 3.2], [5, 3.6], [4.6, 4.6], [6, 2.6], [6.4, 4.2], [5.2, 2.4], [3.2, 2.9]], L = [-1, -1, -1, -1, -1, 1, 1, 1, 1, 1, 1, 1], n = P.length, dot = (a, b) => a[0] * b[0] + a[1] * b[1];
      const solve = C => { // pairs of multipliers, one after another
        const a = P.map(() => 0); let w = [0, 0];
        for (let r = 0; r < 4000; r++) { let move = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const dx = [P[i][0] - P[j][0], P[i][1] - P[j][1]], k = dot(dx, dx), g = (L[i] - dot(w, P[i])) - (L[j] - dot(w, P[j])); let t = g / k, lo = -Infinity, hi = Infinity; // a_i += L_i t, a_j -= L_j t
          const lim = (v, s) => { const p = (0 - v) / s, q = (C - v) / s; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); }; lim(a[i], L[i]); lim(a[j], -L[j]); t = Math.max(lo, Math.min(hi, t)); a[i] += L[i] * t; a[j] -= L[j] * t; w = [w[0] + t * dx[0], w[1] + t * dx[1]]; move += Math.abs(t); } if (move < 1e-9 * Math.min(1, C)) break; }
        const e = 1e-6 * C, free = a.map((v, i) => [v, i]).filter(([v]) => v > e && v < C - e).map(([, i]) => L[i] - dot(w, P[i])); let b;
        if (free.length) b = free.reduce((s, x) => s + x) / free.length; else { let lo = -Infinity, hi = Infinity; a.forEach((v, i) => { const x = L[i] - dot(w, P[i]); (v <= e) === (L[i] > 0) ? lo = Math.max(lo, x) : hi = Math.min(hi, x); }); b = (lo + hi) / 2; }
        return { a, w, b };
      };
      const F = frame(box, 'Try it: how expensive should a mistake be?', 640, 340, 'Two classes of points with the widest street between them'), X = x => 60 + 74 * x, Y = y => 325 - 62 * y; const road = sv('path', { class: 'tint' }), mid = sv('path', { class: 'line-a' }); F.svg.append(road, mid); const ring = P.map(p => sv('circle', { r: 13, cx: X(p[0]), cy: Y(p[1]), class: 'empty' })); F.svg.append(...ring, ...P.map((p, i) => L[i] > 0 ? sv('circle', { r: 7, cx: X(p[0]), cy: Y(p[1]), class: 'fill-b' }) : sv('rect', { x: X(p[0]) - 7, y: Y(p[1]) - 7, width: 14, height: 14, class: 'ink' })));
      const s = F.slider('c', 'Price of a mistake: C', -2, 2, 0.1, 0, x => { const C = 10 ** x; return C < 0.1 ? f(C, 3) : C < 10 ? f(C) : f(C, 0); }); F.buttons([['Cheap (0.01)', () => s(-2)], ['Medium (1)', () => s(0)], ['Expensive (100)', () => s(2)]]);
      F.onchange(() => {
        const C = 10 ** F.values.c, { a, w, b } = solve(C), W = Math.hypot(...w), at = (c, y) => [X((c - b - w[1] * y) / w[0]), Y(y)], A = at(-1, -1), B = at(-1, 6), D = at(1, 6), E = at(1, -1), g = at(0, -1), h = at(0, 6); road.setAttribute('d', `M${A}L${B}L${D}L${E}Z`); mid.setAttribute('d', `M${g}L${h}`);
        const sc = P.map((p, i) => L[i] * (dot(w, p) + b)), sup = a.filter(v => v > 1e-5 * C).length; ring.forEach((r, i) => { r.style.display = a[i] > 1e-5 * C ? '' : 'none'; }); const inside = sc.filter(v => v < 0.999).length, wrong = sc.filter(v => v < 0).length; F.last = { a, w, b, C, sc };
        box.model = F.last; F.say(`The street is ${f(2 / W)} wide. ${inside ? `${inside} point${inside > 1 ? 's stand' : ' stands'} on the road, ${wrong} of them on the wrong side.` : 'No point stands on the road.'} ${sup} support vectors (rings). ${C < 0.1 ? 'Mistakes are cheap, so the street is wide and calm.' : C > 10 ? 'Mistakes are expensive, so the street squeezes between the closest points.' : 'A compromise between width and mistakes.'}`);
      });
    },
    attention(box) {
      const F = frame(box, 'Try it: why divide by √d?', 640, 270, 'Attention weights with and without the division by the root of d'), words = ['the', 'cat', 'sat'], base = [1, 0.5, 1.5], bars = []; [0, 320].forEach((x0, g) => { F.svg.append(sv('path', { d: `M${x0 + 25} 215H${x0 + 295}`, class: 'axis' }), sv('text', { x: x0 + 160, y: 22, 'text-anchor': 'middle', text: g ? 'divided by √d' : 'not divided' })); words.forEach((t, i) => { const r = sv('rect', { x: x0 + 45 + 85 * i, width: 60, class: g ? 'fill-a' : 'fill-b' }), v = sv('text', { x: x0 + 75 + 85 * i, 'text-anchor': 'middle' }); F.svg.append(r, v, sv('text', { x: x0 + 75 + 85 * i, y: 242, 'text-anchor': 'middle', text: t })); bars.push([r, v]); }); });
      const s = F.slider('e', 'Length of the vectors: d', 0, 10, 1, 2, x => 2 ** x); F.buttons([['Example (4)', () => s(2)], ['GPT-2 head (64)', () => s(6)], ['Large (1024)', () => s(10)]]);
      F.onchange(() => {
        const d = 2 ** F.values.e, z = base.map(b => b * Math.sqrt(d)), raw = softmax(z, 1), good = softmax(z, Math.sqrt(d)); [...raw, ...good].forEach((p, i) => { bars[i][0].setAttribute('y', 215 - 160 * p); bars[i][0].setAttribute('height', 160 * p); bars[i][1].setAttribute('y', 207 - 160 * p); bars[i][1].textContent = f(p); });
        F.say(`Typical scores grow like √d, here ${f(Math.sqrt(d), 1)}. Without the division, "sat" gets ${f(100 * raw[2], raw[2] > 0.99 ? 1 : 0)}% of the attention${raw[2] > 0.95 ? ': the softmax has frozen, and hardly any gradient is left to learn from.' : '.'} With it, the weights stay the same for every size of model.`);
      });
    }
  };
  document.querySelectorAll('.live').forEach(b => live[b.dataset.live]?.(b));
  window.__live = { softmax, entropy };
})();
