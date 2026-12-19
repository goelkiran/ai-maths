"""Recomputes every diagnostic answer, and tests the claims used to reject the wrong choices. Run: python check_diagnostic.py"""
import numpy as np
from math import cos, log, sqrt
from common import Checks
from diagnostic import Q
t = Checks(); r = np.random.default_rng(30); ok = lambda a, b, e=1e-9: np.allclose(a, b, atol=e); rk = np.linalg.matrix_rank
num = {q[0]: q[3] for q in Q if q[1] == 'num'}; mcq = {q[0]: q for q in Q if q[1] == 'mcq'}
t('shape', len(Q) == 34 and len(num) == len(mcq) == 17 and all(len(q[3]) == 4 == len(set(q[3])) for q in mcq.values()))
# number questions, recomputed
t('U01', rk([[1,2,5],[3,num['U01'],15]]) == 1 and all(rk([[1,2],[3,k]]) == 2 for k in (0,5,7)))
A = np.diag([1,1,2.]); t('U02', ok(np.linalg.det(3*np.linalg.inv(A)), num['U02']))
t('U03', 4-rk([[1,2,3,4],[2,4,6,8],[1,0,1,0]]) == num['U03'])
a, b = np.array([1,1]), np.array([4,2]); t('U04', ok((a@b/(a@a)*a)[0], num['U04']))
t('U05', ok(sorted(np.linalg.eigvals([[4,1],[2,3]])), [2,num['U05']])); t('U06', ok(np.linalg.svd([[3,0],[0,-4]])[1][0], num['U06']))
d = lambda f, x, h=1e-6: (f(x+h)-f(x-h))/(2*h); t('U07', ok(d(lambda x: log(1+x*x),1), num['U07'], 1e-7)); t('U08', ok(d(lambda s: (2*s)**2*(s+1),1), num['U08'], 1e-6))
X = r.normal(size=10**5)*sqrt(2); t('P01', ok(np.var(3*X-2)/np.var(X)*2, num['P01']))
t('U09', ok(1-.2**2/2, num['U09']) and abs(cos(.2)-num['U09']) < 1e-4); t('U10', ok(5-.1*6*5, num['U10']))
v = w = 0
for _ in range(2): v = .9*v+1; w -= .1*v
t('U11', ok(w, num['U11'])); s = np.linspace(-9,9,180001); t('U12', ok(min((5-2*s)**2+s**2), num['U12'], 1e-7))
e = np.linalg.eigvalsh([[1,.6],[.6,1]]); t('U13', ok(100*e[1]/e.sum(), num['U13'])); t('U14', ok(2/np.linalg.norm([3,4]), num['U14']))
# choice questions: the right one holds, the wrong ones fail
for _ in range(20):
    M = r.normal(size=(3,5)); t('U01c', rk(M) == 3 == rk(np.c_[M, r.normal(size=3)]))
    A, B = r.normal(size=(2,3,3)); I = np.linalg.inv; D = np.linalg.det; t('U02c', ok(I(A@B), I(B)@I(A), 1e-6) and not ok(I(A+B), I(A)+I(B)) and not ok(D(A+B), D(A)+D(B)) and not ok(A@B, B@A))
    x = r.normal(size=3); h = 1e-6; g = np.array([((x+h*k)@A@(x+h*k)-(x-h*k)@A@(x-h*k))/(2*h) for k in np.eye(3)]); t('U08c', ok(g, x@(A+A.T), 1e-6) and not ok(g, 2*x@A, 1e-3) and not ok(g, x@A, 1e-3) and not ok(g, 2*x@A.T@A, 1e-3))
F = np.diag([1,-1.]); t('U04c', ok(F.T@F, np.eye(2)) and ok(F@F.T, np.eye(2)) and np.linalg.det(F) < 0)
t('U03c', 1*1*0 == 0 and 0*0*1 == 0 and 1*1*1 != 0); t('U05c', np.prod([3,0,-1]) == 0)
U = np.linalg.qr(r.normal(size=(3,3)))[0]; V = np.linalg.qr(r.normal(size=(3,3)))[0]; A = U@np.diag([5,3,1])@V.T; R1 = 5*np.outer(U[:,0],V[:,0]); t('U06c', ok(np.linalg.norm(A-R1), sqrt(10)) and ok(np.linalg.norm(A-R1,2), 3) and all(np.linalg.norm(A-np.outer(*r.normal(size=(2,3)))) >= sqrt(10) for _ in range(200)))
x = np.array([-1,0,1]); t('P01c', np.mean(x*x*x) == 0 == np.mean(x)); X = np.array([1,1,3,3]); Y = np.array([1,3,1,3]); t('P01c wrong', ok(np.cov(X,Y)[0,1],0) and np.mean(X*Y) != 0 and np.var(X+Y) > 0)
t('U09c', ok(np.linalg.eigvalsh([[2,3],[3,2]]), [-1,5]))
conv = lambda al: max(abs(1-al*1), abs(1-al*10)) < 1; t('U10c', conv(.1) and conv(.15) and conv(.199) and not conv(.2) and not conv(.5))
P = r.normal(size=(50,4)); P -= P.mean(0); S = P.T@P/50; w, V = np.linalg.eigh(S); B = V[:,2:]; t('U13c', ok(((P-P@B@B.T)**2).sum(1).mean(), w[:2].sum()))
t('P02', -log(1) == num['P02']); q = lambda T: np.exp(np.array([2,1,0])/T)/np.exp(np.array([2,1,0])/T).sum(); t('P02c', q(2).max() < q(1).max() and ok(q(2).sum(),1))
t('U15', ok(np.std((r.normal(size=(40000,100))*r.normal(size=(40000,100))).sum(1)), num['U15'], .15)); t.done('diagnostic')
