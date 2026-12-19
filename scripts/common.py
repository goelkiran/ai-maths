"""Helpers shared by the check scripts."""
import contextlib, io, os, re
from fractions import Fraction
import numpy as np
UNITS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'units')
class Checks:
    def __init__(s): s.n = 0
    def __call__(s, name, cond):
        assert cond, 'FAILED: ' + name
        s.n += 1
    def done(s, unit): print(unit, s.n, 'checks passed')
def ok(a, b, tol=1e-9): return bool(np.allclose(np.asarray(a, float), np.asarray(b, float), atol=tol, rtol=0 if tol > 1e-9 else 1e-9))
def rref(M):
    """Reduced row echelon form with exact fractions."""
    M = [[Fraction(x).limit_denominator(10**6) for x in np.asarray(r).tolist()] for r in M]; r = 0
    for c in range(len(M[0])):
        p = next((i for i in range(r, len(M)) if M[i][c] != 0), None)
        if p is None: continue
        M[r], M[p] = M[p], M[r]; M[r] = [x / M[r][c] for x in M[r]]
        for i in range(len(M)):
            if i != r: f = M[i][c]; M[i] = [a - f * b for a, b in zip(M[i], M[r])]
        r += 1
        if r == len(M): break
    return M
def page_code(unit, k=0):
    """Runs the k-th Python block printed in a unit and returns what it prints."""
    b = io.StringIO(); src = re.findall(r'```python\n(.*?)```', open(os.path.join(UNITS, unit + '.md'), encoding='utf8').read(), re.S)[k]
    with contextlib.redirect_stdout(b): exec(src, {})
    return b.getvalue()
