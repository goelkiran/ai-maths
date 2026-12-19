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
    }
  };
  document.querySelectorAll('.live').forEach(b => live[b.dataset.live]?.(b));
  window.__live = { softmax, entropy };
})();
