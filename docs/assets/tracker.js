// Logic for docs/tracker.html. build_site.py fills in the two lists.
const UNITS = [{"id": "U01", "name": "Linear systems and elimination", "label": "Unit 1", "file": "units/U01_Linear_Systems", "hours": 2.0, "blank": "Without looking, write: the three moves and why they are safe; the rank table; the \"never two\" proof; the five-step recipe.", "problems": 10}, {"id": "U02", "name": "Matrices, determinants and inverses", "label": "Unit 2", "file": "units/U02_Matrices_Determinants", "hours": 2.5, "blank": "Without looking, write: the three row-move effects; why two equal rows give 0; why $A\\mathop{\\mathrm{adj}}A=(\\det A)I$; the five statements that mean \"invertible\".", "problems": 10}, {"id": "U03", "name": "Vector spaces, basis and rank", "label": "Unit 3", "file": "units/U03_Vector_Spaces_Rank", "hours": 2.5, "blank": "Without looking, write: the subspace test; the definition of independence and why it means \"no free variables\"; why coordinates are unique; the table of three spaces; rank–nullity and why it is true.", "problems": 10}, {"id": "U04", "name": "Norms, inner products and orthogonality", "label": "Unit 4", "file": "units/U04_Norms_Orthogonality", "hours": 2.5, "blank": "Without looking, write: the three norm rules and three inner-product rules; the proof of Cauchy–Schwarz; where the projection formula comes from; why $A$ and $A^TA$ have the same null space; the Gram–Schmidt steps.", "problems": 10}, {"id": "U05", "name": "Eigenvalues, diagonalisation and Cholesky", "label": "Unit 5", "file": "units/U05_Eigenvalues", "hours": 3.0, "blank": "Without looking, write: why $\\det(A-\\lambda I)=0$; the trace and determinant rules; why $A^k=PD^kP^{-1}$; why a symmetric matrix has perpendicular eigenvectors; one matrix that is invertible but not diagonalisable, and one the other way round.", "problems": 11}, {"id": "U06", "name": "Singular value decomposition", "label": "Unit 6", "file": "units/U06_SVD", "hours": 2.5, "blank": "Without looking, write: the statement with shapes; why $A\\mathbf{v}_i$ and $A\\mathbf{v}_j$ are perpendicular; the six-step recipe; the rank-$k$ error formulas; why $\\Vert A\\Vert _2=\\sigma_1$.", "problems": 9}, {"id": "U07", "name": "Limits, continuity and derivatives", "label": "Unit 7", "file": "units/U07_Limits_Derivatives", "hours": 2.0, "blank": "Without looking, write: the three continuity checks; the definition of the derivative; the eight standard derivatives; why the product rule is true; the derivation of $\\sigma'$.", "problems": 11}, {"id": "P01", "name": "Random variables, mean, variance and covariance", "label": "Unit P1", "file": "units/P01_Probability_Basics", "hours": 2.5, "blank": "Without looking, write: the conditions for a pmf and a pdf; why an integral reverses a derivative; the proof that $\\mathop{\\mathrm{Var}}(X)=E[X^2]-\\mu^2$; what happens to mean and variance under $aX+b$; an example with covariance 0 but not independent; Bayes' rule.", "problems": 10}, {"id": "U08", "name": "Gradients, the chain rule and backpropagation", "label": "Unit 8", "file": "units/U08_Gradients_Backprop", "hours": 3.0, "blank": "Without looking, write: the shape of a Jacobian; why the gradient is the steepest direction; the six identities; the derivation of $\\mathbf{x}^T(B+B^T)$; the backward rule and why going backwards is cheap.", "problems": 10}, {"id": "P02", "name": "Softmax, entropy, cross-entropy and KL divergence", "label": "Unit P2", "file": "units/P02_Softmax_Entropy_KL", "hours": 2.5, "blank": "Without looking, write: the softmax and what the temperature does; why surprise must be a logarithm; entropy, cross-entropy and how KL connects them; the proof that KL is never negative; the gradient of the loss; the trick against overflow.", "problems": 11}, {"id": "U09", "name": "Taylor series, the Hessian, maxima and minima", "label": "Unit 9", "file": "units/U09_Taylor_Hessian", "hours": 3.0, "blank": "Without looking, write: where $k!$ comes from; Taylor's theorem with its error term; the second-order formula with $H$ and why it follows from one variable; the table of four cases; a function where the second derivative test fails.", "problems": 10}, {"id": "U10", "name": "Gradient descent and convexity", "label": "Unit 10", "file": "units/U10_Gradient_Descent_Convexity", "hours": 3.0, "blank": "Without looking, write: the table of $1-\\alpha\\lambda$; why $\\lambda_{\\max}$ sets the limit; the derivation of the best step; the three convexity tests; why a stationary point of a convex function is a global minimum.", "problems": 10}, {"id": "U11", "name": "SGD, momentum, AdaGrad, RMSProp and Adam", "label": "Unit 11", "file": "units/U11_Optimisers", "hours": 2.0, "blank": "Without looking, write: the table of which method repairs what; all five updates; the unrolled momentum sum; why AdaGrad slows down; where Adam's correction comes from.", "problems": 11}, {"id": "U12", "name": "Constraints, Lagrange multipliers, duality and KKT", "label": "Unit 12", "file": "units/U12_Constrained_Optimisation", "hours": 3.5, "blank": "Without looking, write: why the gradients must be parallel; the four KKT conditions in words; the proof of weak duality; the conditions for strong duality; the dual of a linear program, including the $-\\infty$ case.", "problems": 10}, {"id": "U13", "name": "Principal component analysis (PCA)", "label": "Unit 13", "file": "units/U13_PCA", "hours": 3.0, "blank": "Without looking, write: why $V=\\mathbf{b}^TS\\mathbf{b}$; the Lagrange argument that gives $S\\mathbf{b}=\\lambda\\mathbf{b}$; why the most variance and the least error are the same goal; the five steps in practice; the trick for $N&lt;D$.", "problems": 10}, {"id": "U14", "name": "Support vector machines and kernels", "label": "Unit 14", "file": "units/U14_SVM_Kernels", "hours": 4.0, "blank": "Without looking, write: why the margin is $2/\\Vert \\mathbf{w}\\Vert $; the primal; the Lagrangian and the two conditions it gives; the dual; why only support vectors matter; where $\\alpha_i\\le C$ comes from; the feature map of $(1+\\mathbf{x}^T\\mathbf{z})^2$.", "problems": 11}, {"id": "U15", "name": "The maths of a transformer", "label": "Unit 15", "file": "units/U15_Transformer_Maths", "hours": 4.0, "blank": "Without looking, write: the path of a word from embedding to loss, with shapes; the attention formula and the reason for each of its parts; why the mask uses $-\\infty$; why residuals keep gradients alive; why RoPE depends only on distance; the count of $12d^2$.", "problems": 10}];
const QS = [{"u": "U01", "q": "For which $k$ does this system have infinitely many solutions? $\\;x+2y=5,\\;\\;3x+ky=15$", "why": "The second equation must be 3 times the first: $3x+6y=15$.", "a": 6}, {"u": "U01", "q": "$A$ is a $3\\times5$ matrix with rank 3. How many solutions does $A\\mathbf{x}=\\mathbf{b}$ have?", "why": "Rank 3 with 3 rows means there is never a contradiction. There are $5-3=2$ free variables.", "o": ["None for some $\\mathbf{b}$, exactly one for others", "Exactly one, for every $\\mathbf{b}$", "Infinitely many, for every $\\mathbf{b}$", "None for some $\\mathbf{b}$, infinitely many for others"], "a": 2}, {"u": "U02", "q": "$A$ is $3\\times3$ with $\\det A=2$. Find $\\det(3A^{-1})$.", "why": "$\\det(cB)=c^3\\det B$ for a $3\\times3$ matrix, and $\\det A^{-1}=\\tfrac12$. So $27\\cdot\\tfrac12=13.5$.", "a": 13.5}, {"u": "U02", "q": "$A$ and $B$ are invertible $n\\times n$ matrices. Which is always true?", "why": "Undo the last step first: $(AB)(B^{-1}A^{-1})=AA^{-1}=I$. The other three fail for most matrices.", "o": ["$(A+B)^{-1}=A^{-1}+B^{-1}$", "$\\det(A+B)=\\det A+\\det B$", "$AB=BA$", "$(AB)^{-1}=B^{-1}A^{-1}$"], "a": 3}, {"u": "U03", "q": "What is the dimension of the null space of $\\begin{bmatrix}1&amp;2&amp;3&amp;4\\\\2&amp;4&amp;6&amp;8\\\\1&amp;0&amp;1&amp;0\\end{bmatrix}$?", "why": "Row 2 is twice row 1, so the rank is 2. There are 4 columns, and $4-2=2$.", "a": 2}, {"u": "U03", "q": "Which set is a subspace of $\\mathbb{R}^3$?", "why": "The second misses $\\mathbf{0}$. The third fails when you multiply by $-1$. The fourth fails for $(1,1,0)+(0,0,1)$.", "o": ["all $(x,y,z)$ with $x+y+z=1$", "all $(x,y,z)$ with $x+y+z=0$", "all $(x,y,z)$ with $xyz=0$", "all $(x,y,z)$ with $x\\ge0$"], "a": 1}, {"u": "U04", "q": "Project $\\mathbf{b}=(4,2)$ onto the line through $\\mathbf{a}=(1,1)$. What is the first coordinate of the projection?", "why": "$\\dfrac{\\mathbf{a}^T\\mathbf{b}}{\\mathbf{a}^T\\mathbf{a}}\\mathbf{a}=\\tfrac62(1,1)=(3,3)$.", "a": 3}, {"u": "U04", "q": "$Q$ is a square matrix with orthonormal columns. Which statement can be <b>false</b>?", "why": "$\\det Q$ can also be $-1$: a reflection has orthonormal columns too.", "o": ["$QQ^T=I$", "$\\|Q\\mathbf{x}\\|=\\|\\mathbf{x}\\|$ for every $\\mathbf{x}$", "$\\det Q=1$", "$Q^{-1}=Q^T$"], "a": 2}, {"u": "U05", "q": "What is the larger eigenvalue of $\\begin{bmatrix}4&amp;1\\\\2&amp;3\\end{bmatrix}$?", "why": "$\\lambda^2-7\\lambda+10=0$ gives $\\lambda=5$ and $2$. Check: the sum is the trace, 7.", "a": 5}, {"u": "U05", "q": "A symmetric matrix has eigenvalues $3$, $0$ and $-1$. What can you say?", "why": "Both signs occur, so it is indefinite. The eigenvalue 0 makes the determinant 0. Symmetric matrices always have orthogonal eigenvectors.", "o": ["It is indefinite and invertible", "It is indefinite and not invertible", "It is positive semidefinite and not invertible", "It may not have three orthogonal eigenvectors"], "a": 1}, {"u": "U06", "q": "What is the largest singular value of $\\begin{bmatrix}3&amp;0\\\\0&amp;-4\\end{bmatrix}$?", "why": "Singular values are never negative. They are the square roots of the eigenvalues of $A^TA$, which are 9 and 16.", "a": 4}, {"u": "U06", "q": "$A$ has singular values 5, 3 and 1. What is the smallest possible $\\|A-B\\|_F$ if $B$ has rank 1?", "why": "Keep $\\sigma_1$ and lose the rest: $\\sqrt{3^2+1^2}$. The answer 3 is for the spectral norm.", "o": ["$4$", "$\\sqrt{35}$", "$\\sqrt{10}$", "$3$"], "a": 2}, {"u": "U07", "q": "$f(x)=\\ln(1+x^2)$. Find $f^{\\prime}(1)$.", "why": "$f^{\\prime}(x)=\\dfrac{2x}{1+x^2}$, so $f^{\\prime}(1)=\\tfrac22=1$.", "a": 1}, {"u": "U07", "q": "What is true of $f(x)=|x|$ at $x=0$?", "why": "There is no jump, but the slope is $-1$ from the left and $+1$ from the right.", "o": ["Differentiable, but not continuous", "Neither continuous nor differentiable", "Both continuous and differentiable", "Continuous, but not differentiable"], "a": 3}, {"u": "P01", "q": "$\\mathop{\\mathrm{Var}}(X)=2$. Find $\\mathop{\\mathrm{Var}}(3X-2)$.", "why": "$\\mathop{\\mathrm{Var}}(aX+b)=a^2\\mathop{\\mathrm{Var}}(X)=9\\cdot2$. The shift changes nothing.", "a": 18}, {"u": "P01", "q": "$\\mathop{\\mathrm{Cov}}(X,Y)=0$. What follows?", "why": "Covariance only sees straight lines. Example: $X\\in\\{-1,0,1\\}$ with equal chances, and $Y=X^2$.", "o": ["$\\mathop{\\mathrm{Var}}(X+Y)=0$", "There is no linear relationship, but they may still depend on each other", "$E[XY]=0$", "$X$ and $Y$ are independent"], "a": 1}, {"u": "U08", "q": "$z=x^2y$ with $x=2t$ and $y=t+1$. Find $\\dfrac{dz}{dt}$ at $t=1$.", "why": "$\\dfrac{dz}{dt}=2xy\\cdot2+x^2\\cdot1$. At $t=1$, $x=2$ and $y=2$: $16+4=20$.", "a": 20}, {"u": "U08", "q": "$A$ is square but not symmetric. What is the gradient of $\\mathbf{x}^TA\\mathbf{x}$, written as a row?", "why": "$\\mathbf{x}$ appears twice, and each place gives one term. It becomes $2\\mathbf{x}^TA$ only when $A$ is symmetric.", "o": ["$2\\mathbf{x}^TA$", "$\\mathbf{x}^TA$", "$\\mathbf{x}^T(A+A^T)$", "$2\\mathbf{x}^TA^TA$"], "a": 2}, {"u": "P02", "q": "A model gives the right word the probability 1. What is its cross-entropy loss for this word?", "why": "$-\\ln1=0$: no surprise, no loss. A probability of 0.5 would cost $0.69$.", "a": 0}, {"u": "P02", "q": "You raise the temperature $T$ of a softmax from 1 to 2. What happens?", "why": "The scores are divided by $T$, so their differences shrink. That does change the result. Adding a constant to all scores would not.", "o": ["The highest probability becomes larger", "The probabilities no longer add up to 1", "Nothing, because only differences of scores count", "The probabilities become more equal"], "a": 3}, {"u": "U09", "q": "Use the second-order Taylor polynomial of $\\cos x$ at 0 to estimate $\\cos(0.2)$.", "why": "$\\cos x\\approx1-\\tfrac{x^2}2=1-0.02=0.98$.", "a": 0.98}, {"u": "U09", "q": "At a critical point the Hessian is $\\begin{bmatrix}2&amp;3\\\\3&amp;2\\end{bmatrix}$. What kind of point is it?", "why": "The determinant is $4-9=-5&lt;0$, so the eigenvalues ($5$ and $-1$) have opposite signs. A positive diagonal isn't enough.", "o": ["The test says nothing", "A saddle point", "A local minimum", "A local maximum"], "a": 1}, {"u": "U10", "q": "Minimise $f(x)=3x^2$ by gradient descent from $x_0=5$ with step size $0.1$. Find $x_1$.", "why": "$f^{\\prime}(5)=30$, so $x_1=5-0.1\\cdot30=2$.", "a": 2}, {"u": "U10", "q": "$f(\\mathbf{x})=\\tfrac12\\mathbf{x}^TQ\\mathbf{x}$, where $Q$ is symmetric with eigenvalues 1 and 10. For which fixed step sizes does gradient descent converge from every start?", "why": "Each direction is multiplied by $1-\\alpha\\lambda$. $|1-10\\alpha|&lt;1$ gives $\\alpha&lt;\\tfrac2{10}$.", "o": ["$0&lt;\\alpha&lt;2$", "$0&lt;\\alpha&lt;0.1$", "$0&lt;\\alpha&lt;1$", "$0&lt;\\alpha&lt;0.2$"], "a": 3}, {"u": "U11", "q": "Momentum: $v\\leftarrow0.9v+g$, then $w\\leftarrow w-0.1v$. Start with $v=0$ and $w=0$. The gradient is $g=1$ in both steps. Find $w$ after two steps.", "why": "$v=1$, $w=-0.1$. Then $v=1.9$, $w=-0.1-0.19=-0.29$.", "a": -0.29}, {"u": "U11", "q": "Which method divides by a <b>fading</b> average of squared gradients, and uses no momentum?", "why": "AdaGrad adds up all squared gradients and never forgets. Adam is RMSProp plus momentum plus a bias correction.", "o": ["SGD with momentum", "Adam", "RMSProp", "AdaGrad"], "a": 2}, {"u": "U12", "q": "Minimise $x^2+y^2$ subject to $x+2y=5$. What is the minimum value?", "why": "The gradients are parallel: $(x,y)=c(1,2)$. Then $5c=5$, the point is $(1,2)$ and the value is $1+4=5$.", "a": 5}, {"u": "U12", "q": "At a KKT point, the constraint $g(\\mathbf{x})\\le0$ holds with $g(\\mathbf{x})=-3$. What is its multiplier $\\lambda$?", "why": "Complementary slackness: $\\lambda g=0$. A rule that isn't tight costs nothing.", "o": ["$\\lambda&gt;0$", "It can't be determined", "$\\lambda=0$", "$\\lambda=3$"], "a": 2}, {"u": "U13", "q": "Two standardised features have correlation 0.6. What percentage of the variance does the first principal component keep?", "why": "The eigenvalues are $1\\pm0.6$, and $\\tfrac{1.6}2=80\\%$.", "a": 80}, {"u": "U13", "q": "PCA keeps $M$ of $D$ components. What is the average squared rebuilding error?", "why": "Variance kept plus error equals the trace, which is fixed. What you drop is what you lose.", "o": ["The sum of the $M$ largest eigenvalues of $S$", "The trace of $S$", "The smallest eigenvalue of $S$", "The sum of the $D-M$ smallest eigenvalues of $S$"], "a": 3}, {"u": "U14", "q": "A hard-margin SVM has $\\mathbf{w}=(3,4)$, scaled so that the closest points have $|\\mathbf{w}^T\\mathbf{x}+b|=1$. What is the full width of the margin?", "why": "$\\dfrac2{\\|\\mathbf{w}\\|}=\\tfrac25$.", "a": 0.4}, {"u": "U14", "q": "In a hard-margin SVM, one training point has $\\alpha_i=0$. You delete it and train again. What happens?", "why": "$\\mathbf{w}=\\sum\\alpha_iy_i\\mathbf{x}_i$, so the point contributed nothing. The other KKT conditions still hold.", "o": ["The boundary stays the same", "The margin becomes wider", "The margin becomes narrower", "$b$ changes, but $\\mathbf{w}$ doesn't"], "a": 0}, {"u": "U15", "q": "In attention, the entries of $\\mathbf{q}$ and $\\mathbf{k}$ are independent with mean 0 and variance 1. They have length $d_k=100$. What is the standard deviation of $\\mathbf{q}^T\\mathbf{k}$?", "why": "The variance of the sum is $d_k=100$, so the standard deviation is 10. Dividing by $\\sqrt{d_k}$ brings it back to 1.", "a": 10}, {"u": "U15", "q": "Why does a language model set the scores of later words to $-\\infty$ before the softmax?", "why": "$e^{-\\infty}=0$. A score of 0 would not work, because $e^0=1$ is a real weight.", "o": ["So that their weights become exactly 0 and the rest still add up to 1", "So that the words keep their order", "To make the scores easier to add up", "To keep the variance of the scores at 1"], "a": 0}];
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
