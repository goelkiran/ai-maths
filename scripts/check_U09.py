"""Recomputes the numbers in Unit 9. Run: python check_U09.py"""
import numpy as np
from math import *
from common import Checks, page_code, ok
t = Checks(); ev = np.linalg.eigvalsh
t('worked', ok(ev([[0,-3],[-3,0]]),[-3,3]) and ok(ev([[6,-3],[-3,6]]),[3,9]) and round(1.331+1-3.3,3) == -.969); t('picture', ok([exp(.5),1.5,1.625],[1.649,1.5,1.625],5e-4)); t('xgb', round(1.5/1.75,2) == .86 and .5**20 < 1e-6)
t('P1', 20*2-5*4 == 20); f = lambda x: x**4-8*x*x+5; t('P2', [f(-2),f(0),f(2)] == [-11,5,-11] and 12*4-16 == 32); t('P3', ok(1+.05-.01/8,1.04875) and round(sqrt(1.1),6) == 1.048809 and 5.8e-5 < sqrt(1.1)-1.04875 < 6.25e-5)
for deg, est, ex in ((10,.51,.51),(30,4.6,4.7)): a = radians(deg); t('P4', round(100*a*a/6,2 if deg == 10 else 1) == est and round(100*(a/sin(a)-1),2 if deg == 10 else 1) == ex)
g = lambda x,y,z: x*x+2*y*y+z*z-2*x*y+4*x-6*z; t('P5', g(-4,-2,3) == -17 and [2*-4+4+4,4*-2+8,0] == [0,0,0] and (ev([[2,-2,0],[-2,4,0],[0,0,2]]) > 0).all())
L = lambda w: log(1+exp(-w)); s = lambda x: 1/(1+exp(-x)); t('P7', round(log(2)-.25+.03125,4) == .4744 and round(L(.5),5) == .47408 and ok(.5/.25,2) and round(1/s(2),2) == 1.14)
t('P8', 2**10 == 1024 and 3**10 == 59049 and round(102400/59049,1) == 1.7 and 12-4 == 8); r = np.random.default_rng(9); Q = r.normal(size=(4,4)); Q += Q.T; x, y = r.normal(size=(2,4)); F = lambda v: .5*v@Q@v; t('P10', ok(F(x)-(F(y)+y@Q@(x-y)),F(x-y)))
out = page_code('U09_Taylor_Hessian'); t('code', 'saddle' in out and 'minimum' in out and '-0.969' in out); t.done('U09')
