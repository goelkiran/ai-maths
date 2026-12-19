"""Recomputes the numbers in Unit 12. Run: python check_U12.py"""
import numpy as np
from math import *
from common import Checks, page_code, ok
t = Checks(); r = np.random.default_rng(12)
S = [(x,y) for x in np.linspace(-5,10,301) for y in np.linspace(-9,9,361) if 3*x+y >= 10-1e-9 and x+y <= 6+1e-9]; t('tower', ok(min(x*x+y*y for x, y in S),10)); D = lambda a, b: 10*a-6*b-((3*a-b)**2+(a-b)**2)/4
t('dual', ok(D(2,0),10) and max(D(a,b) for a in np.linspace(0,5,51) for b in np.linspace(0,5,51)) <= 10+1e-9 and ok(10-9.9**2/10,.2,2e-3)); t('both', 2*2-3*-2+-10 == 0 and 2*4+2-10 == 0)
t('figure', ok([160+35*3,230-35*1],[265,195]) and ok(35*sqrt(10),110.7,.03) and ok([160+35*2,230-35*4],[230,90]) and ok(3*(203.2-160)/35+(230-9.5)/35,10,.02) and ok((422.5-160)/35+(230-282.5)/35,6))
def sm(z): e = np.exp(z-np.max(z)); return e/e.sum()
z, T = np.array([2.,1,-1]), .7; J = lambda p: p@z-T*(p*np.log(p)).sum(); p = sm(z/T); t('softmax', all(J(p) >= J(q) for q in r.dirichlet(np.ones(3),500)))
t('P1', max((4*x+3*y,x,y) for x in range(11) for y in range(11) if 2*x+y <= 10 and x+y <= 7) == (24,3,4)); g = np.array([1,-2,.5]); d = r.normal(size=(2000,3)); d /= np.linalg.norm(d,axis=1)[:,None]; t('P4', (d@g).max() <= np.linalg.norm(g))
I = np.array([4,2,1]); R = np.array([1,2,4]); t('P5', I.sum() == 7 and (I*R == 4).all() and (I*I*R).sum() == 28 and ok(2*4/7*7,8)); t('P6', ok(max(-k*k+2*k for k in np.linspace(0,3,301)),1))
A = np.array([[-1,-1],[-1,-2],[-1,0]]); b = np.array([-4,-5,0]); c = np.array([2,3]); l = np.array([1,1,0]); x = np.array([3,1]); t('P7', ok(c+A.T@l,0) and (A@x <= b).all() and c@x == 9 == -l@b)
for e in (0,.2,.5): t('P7c', ok(c+A.T@[1-2*e,1+e,e],0) and ok(4*(1-2*e)+5*(1+e),9-3*e))
t('P8', ok(sqrt(2)+2/sqrt(2),2*sqrt(2)) and 1+4 == 5); n = np.array([1,2,5]); U = lambda p: np.log(1+p/n).sum(); t('P9', all(U(np.array([2,1,0])) >= U(3*q) for q in r.dirichlet(np.ones(3),3000)))
a = np.array([3,1]); Q = r.dirichlet(np.ones(3),5000)[:,:2]*r.choice([-1,1],(5000,2)); t('P10', ok(np.array([3,4])/5,[.6,.8]) and ((Q-a)**2).sum(1).min() >= 5-1e-9 and (3+1,3-1) == (4,2))
out = page_code('U12_Constrained_Optimisation'); k = [v for v in out.strip().split('\n') if v.endswith('KKT')]; t('code', k == ['(True, False) [3.0, 1.0] [2.0] KKT']); t.done('U12')
